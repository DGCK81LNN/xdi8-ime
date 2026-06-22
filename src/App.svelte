<script lang="ts">
  import { mount, unmount } from "svelte"
  import type { Attachment } from "svelte/attachments"
  import Shadow, { type Props as ShadowProps } from "./Shadow.svelte"

  //interface Props {
  //  label?: string
  //}
  //let { label = "42" }: Props = $props()

  function isTextInput(el: HTMLElement) {
    if (el.isContentEditable) return true
    if (el.nodeName === "TEXTAREA") return true
    if (el.nodeName === "INPUT") {
      if (["text", "search"].includes((el as HTMLInputElement).type))
        return true
    }
    return false
  }
  function canBeReadOnly(
    el: HTMLElement,
  ): el is HTMLTextAreaElement | HTMLInputElement {
    return ["TEXTAREA", "INPUT"].includes(el.nodeName)
  }
  function isReadOnly(el: HTMLElement) {
    if (canBeReadOnly(el)) return el.readOnly
    return false
  }

  let focusedInput: HTMLElement | null = $state(null)
  const resizeObserver = new ResizeObserver(update)
  const mutationObserver = new MutationObserver(update)

  function onFocus(event: FocusEvent) {
    focusedInput = event.target as HTMLElement
    if (!isTextInput) {
      focusedInput = null
      return
    }
    resizeObserver.observe(focusedInput, { box: "border-box" })
    if (canBeReadOnly(focusedInput))
      mutationObserver.observe(focusedInput, { attributeFilter: ["readonly"] })
    update()
  }

  function onBlur(event: FocusEvent) {
    if (focusedInput !== event.target) return
    focusedInput = null
    resizeObserver.disconnect()
    mutationObserver.disconnect()
    update()
  }

  function onScroll(event: Event) {
    if (focusedInput && (event.target as Node).contains(focusedInput)) {
      update()
    }
  }

  let toolbar: {}
  const shadowProps: ShadowProps = $state({})

  function update() {
    const isInputting = !!focusedInput && !isReadOnly(focusedInput)
    shadowProps.visible = isInputting
    if (!focusedInput) return
    shadowProps.inputRect = focusedInput.getBoundingClientRect()
  }

  const attachShadow: Attachment = host => {
    const root = host.attachShadow({ mode: "open" })
    toolbar = mount(Shadow, { target: root, props: shadowProps })
    return () => unmount(toolbar)
  }
</script>

<svelte:document
  onfocuscapture={onFocus}
  onblurcapture={onBlur}
  onscrollcapture={onScroll}
/>
<svelte:window onresize={update} />

<xdi8-ime
  {@attach attachShadow}
  onmousedown={(ev: MouseEvent) => ev.preventDefault()}
></xdi8-ime>
