import path from "node:path"
import { KeLeCode_CHANNEL } from "./version"

export function databasePath(data: string) {
  const filename =
    process.env.KeLeCode_DB ??
    (["latest", "dev", "beta", "next", "prod"].includes(KeLeCode_CHANNEL) ||
    process.env.KeLeCode_DISABLE_CHANNEL_DB === "1" ||
    process.env.KeLeCode_DISABLE_CHANNEL_DB === "true"
      ? "KeLeCode.db"
      : `KeLeCode-${KeLeCode_CHANNEL.replace(/[^a-zA-Z0-9._-]/g, "-")}.db`)
  return filename === ":memory:" ? filename : path.resolve(data, filename)
}
