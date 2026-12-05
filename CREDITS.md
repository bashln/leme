# Credits

Everything that came from another repository keeps its original licence and is
listed here. Repository rule: imported code, asset or font keeps its licence and
gets a line in this table.

## Base

| What | Origin | Licence |
|---|---|---|
| Application source | [Monocode](https://github.com/hardbeat920/monocode), snapshot `09d04436` | MIT |
| History and authorship | preserved in Git; early commits belong to upstream | — |

`LICENSE` keeps the original copyright notice and adds Leme's. [NOTICE](./NOTICE)
records third-party marks. [UPSTREAM.md](./UPSTREAM.md) records the imported
snapshot.

## Code vendored in `vendor/`

| Crate | Origin | Licence |
|---|---|---|
| `gpui-pre`, `gpui-pre-apple`, `gpui-pre-linux`, `gpui-pre-macos`, `gpui-pre-windows` | Zed Industries, snapshot `93d7456` | Apache-2.0 (`vendor/*/LICENSE-APACHE`, text in `docs/native/LICENSE-GPUI-APACHE`) |
| `portable-pty` 0.9.0 | wezterm (`pty/`), commit `f892172` | MIT (`vendor/portable-pty/LICENSE.md` and `UPSTREAM.md`) |

## Assets and libraries

| What | Origin | Licence |
|---|---|---|
| Mermaid rendering | `mermaid-rs-renderer` 0.3.1 | MIT (`docs/native/LICENSE-MERMAID-MIT`) |
| Interface icons | [Hugeicons](https://hugeicons.com) free set (`@hugeicons/react`) | see the installed package licence |
| Transcript file-type artwork | generated from `@hugeicons/core-free-icons` and `react-material-icon-theme` | licences of those packages |
| Fonts and editor | dependencies listed in `package.json` | licences of those packages |

## How to check

JavaScript and Rust dependencies carry their licence in `node_modules` and in the
crate registry. Everything under `vendor/` has a `LICENSE` next to the code. This
file covers what was copied into the repository rather than installed by a
package manager.
