import type { BbPluginApi } from "@get-bb/plugin-sdk";

// Frontend-only plugin. On install, select this plugin's Rail as the sidebar
// navigation. A later choice in Settings > Appearance > Navigation sticks.
export default function newThreadSplit(_bb: BbPluginApi) {}
