"""Run with python3 scripts/test_first_watch.py after changing the Keeper route."""
import json
import re
from graphlib import TopologicalSorter
from pathlib import Path

PACK = Path(__file__).resolve().parents[1] / "pack"
BOOK = PACK / "config/ftbquests/quests"
DATA = PACK / "global_packs/required_data/lead-leylines-fractured-realities/data"
ID = r'"([0-9A-F]{16})"'


def test_first_watch():
    # Quest objects occupy two tabs in the pack's FTB export. Links share the
    # same ID space, but only entries in the quests array can be prerequisites.
    graph = {}
    seen = set()
    optional = set()
    links = set()
    for path in (BOOK / "chapters").glob("*.snbt"):
        text = path.read_text()
        for key in re.findall(r"\bid: " + ID, text):
            assert key not in seen, (path, key)
            seen.add(key)
        links.update(re.findall("linked_quest: " + ID, text))
        for quest in text.split("\n\tquests: [", 1)[1].split("\n\t\t{")[1:]:
            key = re.search(r"\n\t\t\tid: " + ID, quest)[1]
            deps = re.search(r"dependencies: \[([^]]*)\]", quest)
            graph[key] = set(re.findall(ID, deps[1])) if deps else set()
            if "optional: true" in quest:
                optional.add(key)

    titles = set(re.findall(r"quest\.([0-9A-F]{16})\.title:", (BOOK / "lang/en_us.snbt").read_text()))
    assert graph.keys() == titles, graph.keys() ^ titles
    assert links <= graph.keys(), links - graph.keys()
    ancestors = {}
    for key in TopologicalSorter(graph).static_order():
        assert key in graph, f"Missing prerequisite {key}"
        ancestors[key] = graph[key].union(*(ancestors[dep] for dep in graph[key]))

    gold = "2000000000001016"
    assert {"200000000000100D", "2500000000000050", "2500000000000080"} <= ancestors[gold]
    assert not ancestors[gold] & optional
    bell, spanner, tide = "2500000000000010", "2500000000000040", "2500000000000090"
    assert {bell, spanner, tide} <= optional
    assert {bell, "200000000000100D"} <= ancestors[spanner]
    assert {spanner, gold} <= ancestors[tide]
    surveys = {key for key in graph if key.startswith("2600")}
    assert len(surveys) == 9 and surveys <= optional
    for key in graph.keys() - surveys:
        assert not ancestors[key] & surveys, key

    chapter = (BOOK / "chapters/act1_fallen_metropolis.snbt").read_text()
    for glyph in ("bell", "spanner", "tide"):
        name = "watch_" + glyph
        assert f'advancement: "lead_leylines:{name}"' in chapter
        adv = DATA / f"lead_leylines/advancement/{name}.json"
        assert json.loads(adv.read_text())["criteria"]["trigger"]["trigger"] == "minecraft:impossible"
        assert (PACK / f"kubejs/assets/kubejs/textures/block/{name}.png").is_file()


def test_finales():
    for gateway, core in [
        ("convergence_breach", "leyline_anchor_core"),
        ("gauntlet_of_rupture", "dormant_sovereigns_crown"),
        ("zero_point_purge", "reality_recompiler_core"),
    ]:
        recipe = json.loads((DATA / f"lead_leylines/recipe/{gateway}_pearl.json").read_text())
        assert recipe["gateway"] == f"lead_leylines:{gateway}"
        slots = [recipe["key"][c]["item"] for row in recipe["pattern"] for c in row if c != " "]
        assert slots.count(f"kubejs:{core}") == 1, gateway


if __name__ == "__main__":
    test_first_watch()
    test_finales()
