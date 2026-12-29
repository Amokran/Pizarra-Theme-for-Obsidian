# Pizarra

Pizarra is a light and dark [Obsidian](https://obsidian.md/) theme for notes that mix prose and code. Dark mode pairs slate blue backgrounds with warm accents. Light mode uses soft grays and sets code on a paper-colored background.

![Pizarra preview with the same C example on dark slate and light paper](screenshot.png)

## Features

- Each of the six heading levels has its own color, shared across reading and editing views.
- Nested numbered lists show their hierarchy, such as `1.1.`, `1.2.` and `1.2.1.`, without changing the Markdown.
- Default highlights use a green background in both views. Explicit highlight colors stay distinct.
- Fenced code blocks use italic comments, semibold keywords and separate colors for strings, numbers and declarations.
- A reading column up to 1100 px wide gives tables and longer lines of code more room.

## Screenshots

Both columns show the same note in Obsidian 1.16.2 on Windows. Select a screenshot to see it at full size.

| Dark mode | Light mode |
| --- | --- |
| [![Quotes, nested lists and highlighted text on slate](images/dark-mode.png)](images/dark-mode.png) | [![Quotes, nested lists and highlighted text on light gray](images/light-mode.png)](images/light-mode.png) |
| [![C code, a callout and a table in dark mode](images/dark-code.png)](images/dark-code.png) | [![C code on a paper-colored background, a callout and a table in light mode](images/light-code.png)](images/light-code.png) |

The code example comes from the [fast inverse square root function in Quake III Arena](https://github.com/id-Software/Quake-III-Arena/blob/master/code/game/q_math.c#L546-L581).

## Compatibility

Pizarra 1.2.0 requires **Obsidian 1.1.9 or later**. We checked the theme visually on Windows with Obsidian 1.16.2. The minimum version is based on a review of the 1.1.9 app files. Visual testing on 1.1.9 and mobile is still pending.

If nested numbering is missing in the desktop editor, check the installer version under **Settings → General**. An [installer update](https://obsidian.md/help/updates) may be needed even if the app is up to date.

## Manual installation

1. Download [manifest.json](manifest.json) and [theme.css](theme.css) from the same revision of this repository, or use both files from a single [GitHub release](https://github.com/Amokran/Pizarra-Theme-for-Obsidian/releases).
2. Inside your vault, create the folder `.obsidian/themes/Pizarra/`. If your vault uses a custom configuration folder, substitute it for `.obsidian`.
3. Place both files directly inside `Pizarra`.
4. In Obsidian, open **Settings → Appearance → Themes** and select **Pizarra**. If it is missing, reload Obsidian and check the folder name.

No community plugins are required.

**Upgrading a manual installation?** If the old folder is named `Pizarra-Theme-for-Obsidian`, rename it to `Pizarra` before replacing the two files. Then select Pizarra again in Obsidian.

## Customization

In **Settings → Appearance**, choose light or dark mode and set your preferred fonts, font size and accent color. Pizarra leaves the font choice to you.

In **Settings → Editor**, turn on **Readable line length** to use the 1100 px limit. Turn it off to let the note fill the available width.

## Numbered lists

Use ordinary Markdown numbering at each level. Pizarra adds the parent numbers on screen. The editor supports up to six levels and counts the lines Obsidian has rendered. If a parent is off screen in a long list, the prefix may be incomplete. Use Reading view to check the full hierarchy.

## Code highlighting

Put the language name directly after the opening backticks. For example, use `rust` without a trailing colon.

````markdown
```rust
fn greet(name: &str) {
    // Print a short greeting
    println!("Hello, {}!", name);
}
```
````

Obsidian uses different syntax highlighters in reading and editing views. Which names receive a declaration color depends on the language and the view.

## Feedback

[Open an issue](https://github.com/Amokran/Pizarra-Theme-for-Obsidian/issues) with your Obsidian version, operating system, color scheme and view. For highlighting issues, include a small Markdown example with the code fences.

## Changelog

See the [changelog](CHANGELOG.md) for recent changes.

## License

Pizarra is available under the [MIT License](LICENSE).
