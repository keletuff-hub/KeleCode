import { Option, Schema } from "effect"

declare const KeLeCode_VERSION: string
declare const KeLeCode_CHANNEL: string
declare const KeLeCode_ARTIFACT: string
declare const KeLeCode_RELEASE_HIGHLIGHTS: string

const version = typeof KeLeCode_VERSION === "string" ? KeLeCode_VERSION : "local"
const channel = typeof KeLeCode_CHANNEL === "string" ? KeLeCode_CHANNEL : "local"
const artifact = typeof KeLeCode_ARTIFACT === "string" ? KeLeCode_ARTIFACT : "cli"
// Stable release builds embed the release notes' Highlights; every other build has none.
const highlights =
  typeof KeLeCode_RELEASE_HIGHLIGHTS === "string"
    ? Option.getOrElse(
        Schema.decodeUnknownOption(
          Schema.fromJsonString(Schema.Array(Schema.Struct({ title: Schema.String, body: Schema.String }))),
        )(KeLeCode_RELEASE_HIGHLIGHTS),
        () => [],
      )
    : []

export {
  version as KeLeCode_VERSION,
  channel as KeLeCode_CHANNEL,
  artifact as KeLeCode_ARTIFACT,
  highlights as KeLeCode_HIGHLIGHTS,
}
export const KeLeCode_LOCAL = channel === "local"
