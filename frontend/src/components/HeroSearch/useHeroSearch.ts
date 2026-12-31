import { useState, type FormEvent } from 'react'

export type HeroSearchValues = {
  destination: string
  entryAt: string
  exitAt: string
}

type UseHeroSearchOptions = {
  onSearch?: (values: HeroSearchValues) => void
}

export function useHeroSearch({ onSearch }: UseHeroSearchOptions = {}) {
  const [destination, setDestination] = useState('')
  const [entryAt, setEntryAt] = useState('')
  const [exitAt, setExitAt] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    onSearch?.({ destination, entryAt, exitAt })
  }

  return {
    destination,
    setDestination,
    entryAt,
    setEntryAt,
    exitAt,
    setExitAt,
    handleSubmit,
  }
}
