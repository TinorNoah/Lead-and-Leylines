+++
path = "resourcepacks/enchant-icons-countxd.pw.toml"
kind = "resource-pack"
status = "verified"
evidence = ["data", "pack-override"]
checked = 2026-12-30
gaps = []
+++

# Enchant Icons

Enchant Icons (`enchant icons 1.21 v1.3.zip`, `client` side) is a resource pack that prepends small bitmap icons to enchantment names via font glyphs and language overrides (`0` TSV rows, `83` lang keys).

## In this pack

- **Build:** `enchant icons 1.21 v1.3.zip` (`sha1:f6f810c40d178b636b36a24bce40e91be9afe8ce`, CurseForge `861241` / file `5424546`, `side = "client"`, `pack/resourcepacks/enchant-icons-countxd.pw.toml`).
- **Pack metadata (`pack.mcmeta`):** `pack_format = 34`, description showing Private Use Area icon glyphs (`\uefe1`–`\uefe6`, `\ueef2`–`\ueef4`).
- **Pack enablement:** Force-enabled in `pack/config/global_packs.toml:44` (`"resourcepacks/enchant icons 1.21 v1.3.zip"`) via [Global Packs](globalpacks.md).

## Technical behaviour

- **Archive contents:** `141` files total — `139` assets under `assets/minecraft/{font,lang,textures}` (`83` lang keys mapping enchantment titles to glyph-prefixed strings), plus `pack.mcmeta` and `pack.png`.

## Integrations

- Loaded globally by [Global Packs](globalpacks.md); affects vanilla enchantment name displays across tooltips and GUIs.

## Evidence

- `pack/resourcepacks/enchant-icons-countxd.pw.toml` (`enchant icons 1.21 v1.3.zip`, sha1 `f6f810c40d178b636b36a24bce40e91be9afe8ce`, CurseForge `861241` / `5424546`, `side = "client"`).
- `pack.mcmeta` and archive scan of `enchant icons 1.21 v1.3.zip` (`141` files total, `139` assets).
- `pack/config/global_packs.toml:44`.
