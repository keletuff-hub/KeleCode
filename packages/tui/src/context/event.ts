import type { KeLeCodeEvent } from "@KeLeCode/client"
import { useClient } from "./client"

type EventMetadata = {
  directory: string | undefined
}
type KeLeCodeEventMap = { [Type in KeLeCodeEvent["type"]]: Extract<KeLeCodeEvent, { type: Type }> }

export function useEvent() {
  const client = useClient()

  function subscribe(handler: (event: KeLeCodeEvent, metadata: EventMetadata) => void) {
    return client.event.listen(({ details }) => {
      if (details.type === "server.connected") return
      handler(details, { directory: details.location?.directory })
    })
  }

  function on<T extends KeLeCodeEvent["type"]>(
    type: T,
    handler: (event: KeLeCodeEventMap[T], metadata: EventMetadata) => void,
  ) {
    return client.event.on(type, (event) => {
      handler(event, { directory: event.location?.directory })
    })
  }

  return {
    subscribe,
    on,
  }
}
