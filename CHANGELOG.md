# Changelog

## Unreleased

## 1.2.0 (2026-12-26)

### Added

- Added a reusable GitHub Actions workflow for manual validation and automatic releases from version tags.
- Added hierarchical numbering for nested ordered lists in Reading view and up to six levels in the editor. The Markdown stays unchanged.
- Added a split light and dark catalog preview and four [full-size screenshots](README.md#screenshots).
- Added syntax colors for fenced code blocks in both modes, with italic comments, semibold keywords and a terracotta accent for declarations where the highlighter identifies them.
- Added manual installation instructions, a [maintenance guide](MAINTAINERS.md) and a standalone Node.js command for checking and updating versions.

### Changed

- Raised the minimum Obsidian version from 1.1.2 to 1.1.9 for hierarchical list numbering in the desktop editor.
- Shortened the theme name and local installation folder from `Pizarra-Theme-for-Obsidian` to `Pizarra`. For an existing manual installation, rename the folder to `Pizarra` and select the theme again.
- Increased the maximum reading and editing width to 1100 px when **Readable line length** is enabled.
- Improved contrast for H1 and H5 in dark mode and H3 in light mode.
- Updated window buttons, tab bar colors and active tab corners in both modes.
- Reorganized the stylesheet into general settings, dark and light palettes, and shared code block styles.

### Fixed

- Matched the six heading colors and default text highlights across reading and editing views. Preserved explicit highlight colors and search matches.
- Corrected the version mismatch in the 1.1.4 metadata and restored the compatibility history from earlier manifests.

## 1.1.4 (2026-03-10)

- Adjusted highlight colors in both modes and the level-five heading color in dark mode.

## 1.1.3 (2026-03-09)

- Improved highlight readability in dark mode.

## 1.1.2 (2025-08-22)

- Added tab ribbon colors in both modes.
