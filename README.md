# bb-plugin-new-thread-split

A copy of bb's built-in Rail navigation (`plugins/navigation` at `desktop-v0.50.1`) with one added command: **New thread in split**. Its default shortcut is Cmd+T on macOS. The command opens the new thread screen in a split pane, the same as Cmd+click on the Rail's + button.

bb's own `thread.new` command has no split option, and the sidebar navigation actions work only inside the sidebar. So the Rail records its actions (`app/splitCommand.ts`) and the command calls `activate("__bb__/new-thread", { target: "split" })`.

## Install

`dist/` is committed, so a git install needs no build step:

```sh
bb plugin install https://github.com/kr3t3n/bb-plugin-new-thread-split
bb settings ui set sidebar.navigationProvider new-thread-split/rail
bb settings keyboard set plugin:new-thread-split/new-thread-in-split Mod+t --platform mac
```

The last command is needed only when Cmd+T already has another binding, because bb leaves a conflicting plugin default unbound.

To build from source, run `npm install` and `bb plugin build .`, then `bb plugin install .`.

## Keep it current

The Rail files in `app/` are a fork. After a bb upgrade, compare them with `plugins/navigation/app/` at the new desktop tag, and set the `@bb` registry ref in `components.json` to the same tag.

## License

MIT. The Rail files and the vendored components come from bb, which is MIT-licensed. See `LICENSE`.
