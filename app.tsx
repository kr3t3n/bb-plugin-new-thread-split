import { definePluginApp } from "@get-bb/plugin-sdk/app";
import { Rail, RailNewThreadButton } from "./app/Rail.js";
import { newThreadInSplitCommand } from "./app/splitCommand.js";

// A copy of bb's built-in Rail (plugins/navigation at desktop-v0.50.1) plus
// one command: Cmd+T opens a new thread in a split pane, like Cmd+click on +.
export default definePluginApp((app) => {
  app.slots.experimental_sidebarNavigation({
    id: "rail",
    title: "Rail (Cmd+T split)",
    description: "bb's Rail, with Cmd+T for a new thread in a split pane",
    placement: "rail",
    component: Rail,
    headerComponent: RailNewThreadButton,
  });
  app.commands.register(newThreadInSplitCommand);
});
