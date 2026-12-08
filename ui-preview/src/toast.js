import { reactive } from 'vue'

export const toasts = reactive([])

let seq = 1

export function toast(message) {
  const id = seq++
  toasts.splice(0, toasts.length, { id, message })
  window.setTimeout(() => {
    const index = toasts.findIndex((item) => item.id === id)
    if (index >= 0) toasts.splice(index, 1)
  }, 2200)
}

export function dismissToast(id) {
  const index = toasts.findIndex((item) => item.id === id)
  if (index >= 0) toasts.splice(index, 1)
}
