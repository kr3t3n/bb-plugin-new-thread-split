import { useEffect } from "react";
import {
  experimental_useSidebarNavigation,
  type ExperimentalSidebarNavigationActions,
  type PluginCommandRegistration,
} from "@get-bb/plugin-sdk/app";

// bb's id for the New thread item in the sidebar navigation.
export const NEW_THREAD_ITEM_ID = "__bb__/new-thread";

// The navigation actions work only inside the sidebar, and a command runs
// outside React. The Rail stays mounted while the sidebar is collapsed, so
// it records its actions here and the command reads them.
let currentActions: ExperimentalSidebarNavigationActions | null = null;

export function useRecordNavigationActions(): void {
  const { actions } = experimental_useSidebarNavigation();
  useEffect(() => {
    currentActions = actions;
    return () => {
      if (currentActions === actions) currentActions = null;
    };
  }, [actions]);
}

// Same behaviour as Cmd+click on the Rail's New thread button: open the new
// thread screen in a split pane. bb falls back to a browser tab where a split
// is not possible (compact viewport, splits off).
export const newThreadInSplitCommand: PluginCommandRegistration = {
  id: "new-thread-in-split",
  title: "New thread in split",
  defaultShortcut: { key: "t", mod: true },
  isAvailable: () => currentActions !== null,
  run() {
    currentActions?.activate(NEW_THREAD_ITEM_ID, { target: "split" });
  },
};
