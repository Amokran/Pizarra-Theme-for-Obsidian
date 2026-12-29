# Maintaining Pizarra

Run the commands below from the theme repository. End users only need the two files listed in the [installation instructions](README.md#manual-installation).

## Editing the theme

Edit `theme.css` directly. There is no build step. Keep the numbered sections in this order.

1. **General settings** contains the reading width, control geometry, list bullets, hierarchical numbering, icons and menus.
2. **Dark theme** defines the dark palette, headings, syntax colors, highlights and window controls.
3. **Light theme** follows the same order with its own palette and window controls.
4. **Shared code blocks** applies token styles in reading view and the CodeMirror editor.

Use tabs for indentation and English comments. Keep the two title bars and their button styles independent. Scope syntax colors to `pre code` in reading view and `.HyperMD-codeblock` in the editor. A generic `.token.function` rule would also recolor calls.

## Visual checks

Use a test vault with community plugins and CSS snippets disabled. Repeat each check in light and dark modes.

- Compare the same note in Reading view and Live Preview. Check H1 through H6, the inline title, a quote, links, emphasis and highlights.
- Check that nested items display as `1.1.`, `1.2.` and `2.1.` after the parent changes. Test six levels in the editor, scroll past a parent and check that bullets and checkboxes still work.
- Check inline code beside a fenced block. Test comments, keywords, strings, numbers, declarations and calls. In Rust, compare `fn greet`, `let name` and `greet(name)`. The editor can mark both function and variable definitions as declarations.
- Check narrow and wide panes with **Readable line length** on and off. Inspect the tab bar and window buttons with the window focused and unfocused.

## Updating screenshots

Capture the same note, scroll position, window dimensions, font size and zoom in both modes. Hide personal files and notifications. Check the file explorer, tab names and status bar before publishing.

| Asset | Content | Current size |
| --- | --- | --- |
| [Catalog preview](screenshot.png) | Dark on the left, light on the right, with the two-color Pizarra wordmark | 512 × 288 px |
| [Dark overview](images/dark-mode.png) and [light overview](images/light-mode.png) | Headings, quotes, numbered lists and highlights | 1913 × 1031 px |
| [Dark code](images/dark-code.png) and [light code](images/light-code.png) | C example, callout and table | 1913 × 1031 px |

Keep the filenames stable and check the [README gallery](README.md#screenshots) after replacing an image.

## Compatibility for Pizarra 1.2.0

The declared minimum is **Obsidian 1.1.9**. The editor uses `:has()` to detect numbered lines. The [1.1.9 desktop installer](https://obsidian.md/changelog/2022-12-23-desktop-v1.1.9/) shipped with Electron 21, which includes [Chromium 106](https://www.electronjs.org/blog/electron-21-0). Older installers can remain in use after an app update.

- **Static review:** The 1.1.9 app files contain the 37 native CSS variables used by Pizarra and the list markers used by the editor selectors.
- **Visual review:** Obsidian 1.16.2 on Windows. The minimum desktop version and mobile still need visual testing.

## Versioning

The theme version in `manifest.json` and `package.json` must match. The manifest's `minAppVersion` is the minimum supported Obsidian version. Each entry in `versions.json` maps a theme version to its minimum Obsidian version.

With Node.js installed, run `node version-bump.mjs --check` to validate the metadata without writing files. This checks consistency only. Test compatibility in Obsidian before changing the minimum.

### Standalone Node.js workflow

Choose one command per release. No dependencies are required.

| Command | Change |
| --- | --- |
| `node version-bump.mjs patch` | Bug fix |
| `node version-bump.mjs minor` | Backward-compatible feature |
| `node version-bump.mjs major` | Breaking change |

The script updates both version fields and appends a compatibility entry. It preserves the current minimum unless you supply a new one, for example `node version-bump.mjs minor 1.5.0`. It leaves Git untouched.

Move the relevant [Unreleased entries](CHANGELOG.md#unreleased) under a dated version heading and leave a new Unreleased section. Run the check again, review the diff, commit the release files and tag that commit with the exact manifest version, without a leading `v`.

### Alternative npm workflow

Use this route only when keeping the current minimum Obsidian version. Prepare and commit the dated changelog and other pending changes first. From a clean working tree, run `npm version patch`, `npm version minor` or `npm version major` once. The npm hooks check the metadata, synchronize the manifest and compatibility history, and stage those files. By default npm creates the commit and tag. The project `.npmrc` sets an empty tag prefix.

Do not run both workflows for the same release.

## GitHub Actions releases

The [release workflow](.github/workflows/release.yml) runs on GitHub's Ubuntu runner with Node.js and the GitHub CLI. It reads the theme name and version from `manifest.json`. GitHub provides the token for the release step. The workflow requests `contents: write` and does not require a personal token.

| Trigger | Result |
| --- | --- |
| **Actions → Release Obsidian theme → Run workflow** | Validates the selected revision without publishing. Available once the workflow is on the default branch. |
| Push a new numeric tag such as `1.2.0` | Validates the tagged revision and automatically publishes a GitHub release with `manifest.json` and `theme.css`. |
| Push a branch or a tag such as `v1.2.0` | No release workflow runs. |

The numeric tag must exactly match the manifest version. The workflow never increments the version or creates a tag. Treat pushing the tag as the publication step.

If `CHANGELOG.md` exists, use one heading such as `## 1.2.0 (2026-12-26)` with notes beneath it. Use the actual release date. Only that section is included in the release notes. The manual check warns about `(pending release)` and the publishing run rejects it.

If a run fails, check the Actions log and the repository's Releases page before retrying. An interrupted asset upload can leave a draft. Confirm the tag still points to the intended commit. For corrections to an already published version, prepare a new version.

### Reusing the workflow

Copy `.github/workflows/release.yml` to the same location in another theme repository. No substitutions are needed. Keep `manifest.json` and `theme.css` at the root. When present, `package.json` must match the theme version and `versions.json` must map that version to the declared minimum. Without a changelog, the workflow uses a short compatibility note. The workflow runs independently of the local version script.

## Publishing checklist

- Run `node version-bump.mjs --check` and verify that the tag matches the manifest version.
- Check the declared minimum with a matching desktop installer, especially nested lists in Live Preview. Record the app and installer versions separately.
- Replace the pending release label in the changelog with the actual release date and review the README compatibility notes.
- Confirm that the default branch contains the updated manifest, README, license and catalog screenshot.
- Push the release commit to the default branch first. Run the manual validation, review its log and confirm the tag points to that commit.
- Push only the intended release tag. Check that the workflow published the release with both individual files attached. Submission to the Obsidian directory is separate.
- Test installation from the release assets in a clean vault. Follow the [Obsidian submission guide](https://docs.obsidian.md/Themes/App%20themes/Submit%20your%20theme) for the initial directory listing.
- If the theme is tracked as a submodule, update the parent vault's reference after the theme commit is available on the remote.
