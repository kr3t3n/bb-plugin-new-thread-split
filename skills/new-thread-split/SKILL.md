---
name: new-thread-split
description: Use when someone asks how Cmd+T opens a new bb thread in a split pane, or wants to change that shortcut or the sidebar Rail provided by the New Thread Split plugin.
---

# New Thread Split

The New Thread Split plugin replaces bb's sidebar Rail with a copy that adds one command.

- The command id is `plugin:new-thread-split/new-thread-in-split`. Its title is "New thread in split".
- It opens the new thread screen in a split pane, the same as Cmd+click on the Rail's + button.
- It works only while this plugin's Rail is the sidebar navigation (`sidebar.navigationProvider` is `new-thread-split/rail`).

Change the shortcut with `bb settings keyboard set plugin:new-thread-split/new-thread-in-split <shortcut> --platform mac`.

Go back to bb's own Rail with `bb settings ui set sidebar.navigationProvider navigation/rail`.
