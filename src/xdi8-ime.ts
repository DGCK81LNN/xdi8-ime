import { mount, unmount } from "svelte"
import App from "./App.svelte"

declare global {
  interface Window {
    __xdi8IME?: Xdi8IME
  }
}

class Xdi8IME {
  #app!: {}
  constructor(
    target: Document | Element | ShadowRoot = document.documentElement,
  ) {
    if (target.ownerDocument!.defaultView?.__xdi8IME) {
      console.warn("Xdi8IME already exists in this document")
      return target.ownerDocument!.defaultView!.__xdi8IME!
    }
    this.#app = mount(App, { target })
  }

  #disposed = false
  dispose() {
    if (this.#disposed) return
    this.#disposed = true
    unmount(this.#app)
  }
  // @ts-ignore - requires lib 'esnext'
  [Symbol.dispose]() {
    return this.dispose()
  }
  get disposed() {
    return this.#disposed
  }
}
export default Xdi8IME
