import { ensurePluginRuntime, provides } from "@KeLeCode/plugin/runtime"
import { Plugin, PluginContextProvider, usePlugin } from "@KeLeCode/plugin/tui"
import { ensureRuntimePluginSupport } from "@opentui/solid/runtime-plugin-support/configure"

ensurePluginRuntime()
ensureRuntimePluginSupport({
  additional: {
    "@KeLeCode/plugin/tui": { Plugin, PluginContextProvider, usePlugin },
  },
  preserve: provides,
})
