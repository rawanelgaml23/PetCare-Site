import { useSyncExternalStore } from 'react'

function getPath() {
  const raw = window.location.hash.slice(1).split('?')[0] || '/'
  const path = raw.startsWith('/') ? raw : `/${raw}`
  return path.length > 1 ? path.replace(/\/+$/, '') : path
}

function subscribe(callback) {
  window.addEventListener('hashchange', callback)
  return () => window.removeEventListener('hashchange', callback)
}

/** Returns the current route path, e.g. "/food/dog". */
export function useHashRoute() {
  return useSyncExternalStore(subscribe, getPath, () => '/')
}
