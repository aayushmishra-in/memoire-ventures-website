import { useMemo } from 'react'

export function useSearchParams() {
  const search = window.location.search
  return useMemo(() => new URLSearchParams(search), [search])
}
