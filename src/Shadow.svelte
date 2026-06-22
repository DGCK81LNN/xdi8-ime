<script lang="ts">
  import XdIcon from "./icons/xd.svelte"
  import KeyboardIcon from "./icons/keyboard.svelte"

  export interface Props {
    visible?: boolean
    inputRect?: DOMRect
  }
  let { visible = false, inputRect = new DOMRect(0, 0, 0, 0) }: Props = $props()

  const left = $derived(Math.max(0, inputRect.left))
  const top = $derived(
    inputRect.top < 20 ?
      Math.min(window.innerHeight - 20, inputRect.bottom)
    : Math.max(0, inputRect.top - 20),
  )
</script>

{#if visible}
  <div
    class="xdi8ime-toolbar"
    hidden={!visible}
    style:left={`${left}px`}
    style:top={`${top}px`}
  >
    <button>
      <XdIcon />
    </button>
    <button>
      <KeyboardIcon />
    </button>
  </div>
{/if}

{#if true}
  <style>
    :host {
      display: block;
    }
    .xdi8ime-toolbar {
      position: fixed;
      display: flex;
      height: 18px;
      line-height: 18px;
      -webkit-user-select: none;
      user-select: none;
      color: black;
      border: 1px solid #777;
      border-radius: 4px;
      background-color: #eee;
      opacity: 0.7;
    }
    .xdi8ime-toolbar > button {
      display: flex;
      padding: 1px;
      font-size: 1em;
      color: inherit;
      background-color: transparent;
      border: none;
      border-radius: 3px;
      -webkit-user-select: none;
      user-select: none;
      width: 18px;
    }
    .xdi8ime-toolbar > button:hover {
      background-color: rgba(0, 0, 0, 0.1);
    }
    .xdi8ime-toolbar > button:active {
      background-color: rgba(0, 0, 0, 0.2);
    }
    .xdi8ime-toolbar > button > svg {
      width: 100%;
      height: 100%;
    }
  </style>
{/if}
