import {encode, forms, type State} from './design'
import type {studio} from './scene'

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T
const formats: Record<string, [number, number] | []> = {
  view: [], phone: [1440, 3200], desktop: [3840, 2160], square: [2048, 2048]
}

export function connectOutput(view: ReturnType<typeof studio>, state: State) {
  const sharing = el<HTMLDialogElement>('sharing')
  const exporting = el<HTMLDialogElement>('exporting')
  const url = el<HTMLInputElement>('url')
  const feedback = el('feedback')
  const native = el<HTMLButtonElement>('native')
  const format = el<HTMLSelectElement>('format')
  const save = el<HTMLAnchorElement>('save')
  const preview = el<HTMLImageElement>('print')
  const progress = el('progress')

  function open(dialog: HTMLDialogElement) {
    view.suspend(true)
    dialog.showModal()
  }
  sharing.onclose = () => view.suspend(false)
  el('share').onclick = () => {
    const link = new URL(location.pathname, location.origin)
    link.hash = encode(view.snapshot())
    url.value = link.href
    feedback.textContent = ''
    native.hidden = !navigator.share
    open(sharing)
  }
  url.onclick = () => url.select()
  el('copy').onclick = async () => {
    try {
      await navigator.clipboard.writeText(url.value)
      feedback.textContent = 'Link copied'
    } catch {
      url.focus()
      url.select()
      feedback.textContent = 'Copy the selected link from the field above.'
    }
  }
  native.onclick = async () => {
    try {
      await navigator.share({title: 'Forma', text: 'Remix my ' + forms[state.form] + ' sculpture in Forma', url: url.value})
    } catch (e) {
      if (!(e instanceof DOMException && e.name === 'AbortError')) feedback.textContent = 'Use Copy link to share this design.'
    }
  }

  let generation = 0
  let blobURL = ''
  function release() {
    if (blobURL) URL.revokeObjectURL(blobURL)
    blobURL = ''
    preview.removeAttribute('src')
    save.removeAttribute('href')
    save.setAttribute('aria-disabled', 'true')
  }
  async function prepare() {
    const current = ++generation
    release()
    progress.textContent = 'Preparing PNG…'
    try {
      const image = await view.capture(...formats[format.value])
      if (current !== generation) return
      blobURL = URL.createObjectURL(image)
      preview.src = save.href = blobURL
      save.download = ['Forma', forms[state.form], format.value].join('-') + '.png'
      save.removeAttribute('aria-disabled')
      progress.textContent = ''
    } catch {
      if (current === generation) progress.textContent = 'Could not render. Try a smaller size.'
    }
  }
  el('export').onclick = () => {
    open(exporting)
    void prepare()
  }
  format.onchange = prepare
  exporting.onclose = () => {
    generation++
    release()
    view.suspend(false)
  }
}
