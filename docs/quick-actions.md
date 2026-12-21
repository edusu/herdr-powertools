# Quick Actions

Press **Alt+Q** or click the terminal icon in the status bar to open the saved commands for your projects. The header identifies the checkout and machine. Select an action and press Enter or click **Run**. A foreground action opens a named terminal tab in the space and folder where you opened the picker. The output stays there after it finishes.

![Saved project commands in Quick Actions, with the recent workspaces menu and the Back and Forward arrows](images/workspace-tools.webp)

## A DDEV example

1. Open a terminal in a DDEV project and press **Alt+Q**.
2. Click **New action**. Enter **DDEV project details** for the name and `ddev describe` for the script.
3. Choose **New tab**. To limit the action to this project, enter its repository folder name in **Only in**. Save it, then select **Run**.

In the empty list, **Add 2 examples** saves two built-in presets locally: `git status --short --branch` and `ddev describe`. Choose **Run** to execute one.

Use the same pattern for an existing project test, lint or build command. A project whose tests run in DDEV can save the exact command it uses. **Favorite** puts a frequently used action first.

## Commands and context

- **Script** accepts inline text or a script file on this computer. On another machine, Herdr copies the expanded script there for that run. Auto uses the script file's extension, or `sh` on Unix and PowerShell on Windows for inline text.
- **Only in** accepts repository folder names, folder paths and wildcard patterns. The run checks this filter again on the target machine.
- A variable such as `{folder}`, `{repo}` or `{branch}` becomes one quoted value in the script's language. Write `cd {repo}` so a path containing spaces remains one argument. `{ask:Label=default}` prompts for a value before running.
- **Background** starts a separate core terminal and shows its output and stop control in the picker. The default timeout is 30 minutes. Use a foreground tab for commands that read input.
- In the edit form, **Key** gives the action's command for a custom global binding. The status bar item receives those commands.
- **Write with an agent** is optional. It starts the selected agent locally to create or change the script file. Review the result in the form before running it.

The gear in the picker opens **Power Tools Settings → Quick Actions** when that mod is installed. Choose a folder for agent-written scripts or enter a background job timeout in minutes and click **Apply**. The default is 30 minutes. Running jobs keep their original deadline.

## Settings

These are in the `settings` block of the installed `mods/quick-actions/mod.json`, described in `mod.schema.json` beside it, so Better Config shows them. A value out of range is clamped and an invalid one uses the default.

| Key | Type | Default | What it does |
| --- | --- | --- | --- |
| `font_size` | number, 9 to 20 | 12 | The dialog's body text size in px. Headings and small text keep their proportion to it. |
| `scale` | number, 0.75 to 1.5 | 1 | Multiplies the dialog's text, icons, paddings, row heights and its 640 px height limit. The 820 px width is `overlay.width` in the same file. |
| `background_timeout_min` | integer, 1 to 1440 | 30 | Minutes before a background job is stopped. A timeout set in Power Tools Settings wins over this one. |
| `new_action_where` | `tab` or `background` | `tab` | Where a new action runs until its form changes it. |
| `output_lines` | integer, 50 to 5000 | 600 | How many of the last lines of a background job's output the picker shows. |

Presets are private to this Herdr home in `data/quick-actions.json`. Expanded scripts and run output live under `data/quick-actions/`. Existing foreground presets from upstream use a new tab in this setup. Reopen the picker if its original terminal closes, moves or changes directory.

Adapted from [PowerMods Quick Actions](https://github.com/dougcunha/herdr-mods/tree/93c58b5a7d0b3ab7564c45e9ecad68cc1e10cc7c/quick-actions-app).
