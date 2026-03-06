import { useMemo } from 'react'

export const useAchievements = (flags: Record<string, boolean>) =>
  useMemo(
    () =>
      Object.entries(flags)
        .filter(([, earned]) => earned)
        .map(([label]) => label),
    [flags],
  )
