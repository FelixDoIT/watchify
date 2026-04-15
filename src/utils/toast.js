export const TOAST_EVENT = 'watchify-toast'

export const showToast = (message, type = 'info') => {
  window.dispatchEvent(
    new CustomEvent(TOAST_EVENT, {
      detail: { message, type },
    })
  )
}
