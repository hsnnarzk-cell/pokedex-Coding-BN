import { useEffect, useState } from "react"

export const TEAM_LIMIT = 6
export const teamLimit = TEAM_LIMIT
const storageKey = "pokedex-team-v1"

function loadInitialTeam(validIds) {
  try {
    const raw = window.localStorage.getItem(storageKey)
    if (!raw) return { teamIds: [], captainId: null }

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== "object") {
      return { teamIds: [], captainId: null }
    }

    const rawIds = Array.isArray(parsed.teamIds) ? parsed.teamIds : []
    const seen = new Set()
    const cleanIds = []

    for (const id of rawIds) {
      if (typeof id !== "number" || !Number.isInteger(id)) continue
      if (validIds && validIds.size > 0 && !validIds.has(id)) continue
      if (seen.has(id)) continue
      seen.add(id)
      cleanIds.push(id)
      if (cleanIds.length >= TEAM_LIMIT) break
    }

    const rawCaptain = parsed.captainId
    const cleanCaptain =
      typeof rawCaptain === "number" && cleanIds.includes(rawCaptain)
        ? rawCaptain
        : cleanIds[0] ?? null

    return { teamIds: cleanIds, captainId: cleanCaptain }
  } catch {
    return { teamIds: [], captainId: null }
  }
}

export default function useTeam(validIds) {
  const [teamState, setTeamState] = useState(() => loadInitialTeam(validIds))
  const [pendingId, setPendingId] = useState(null)

  const { teamIds, captainId } = teamState

  useEffect(() => {
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ teamIds, captainId })
      )
    } catch {
      // ignore storage quota errors
    }
  }, [teamIds, captainId])

  useEffect(() => {
    if (!validIds || validIds.size === 0) return

    setTeamState(current => {
      const filteredIds = current.teamIds.filter(id => validIds.has(id))
      const filteredCaptain =
        current.captainId !== null && filteredIds.includes(current.captainId)
          ? current.captainId
          : filteredIds[0] ?? null

      if (
        filteredIds.length === current.teamIds.length &&
        filteredCaptain === current.captainId
      ) {
        return current
      }

      return { teamIds: filteredIds, captainId: filteredCaptain }
    })
  }, [validIds])

  function toggleMember(id) {
    if (teamIds.includes(id)) {
      const nextTeam = teamIds.filter(memberId => memberId !== id)
      const nextCaptain = captainId === id ? nextTeam[0] ?? null : captainId
      setTeamState({ teamIds: nextTeam, captainId: nextCaptain })
      if (pendingId === id) setPendingId(null)
      return
    }

    if (teamIds.length < TEAM_LIMIT) {
      const nextTeam = [...teamIds, id]
      const nextCaptain = captainId === null ? id : captainId
      setTeamState({ teamIds: nextTeam, captainId: nextCaptain })
      setPendingId(null)
      return
    }

    setPendingId(id)
  }

  function removeMember(id) {
    if (pendingId !== null) return
    const nextTeam = teamIds.filter(memberId => memberId !== id)
    const nextCaptain = captainId === id ? nextTeam[0] ?? null : captainId
    setTeamState({ teamIds: nextTeam, captainId: nextCaptain })
  }

  function makeCaptain(id) {
    if (pendingId !== null) return
    if (!teamIds.includes(id)) return
    setTeamState(current => ({ ...current, captainId: id }))
  }

  function clearTeam() {
    if (pendingId !== null) return
    setTeamState({ teamIds: [], captainId: null })
  }

  function cancelReplacement() {
    setPendingId(null)
  }

  function replaceMember(targetId) {
    if (pendingId === null) return
    if (!teamIds.includes(targetId)) return

    const nextTeam = teamIds.flatMap(id => {
      if (id === targetId) return [pendingId]
      if (id === pendingId) return []
      return [id]
    })

    const nextCaptain = captainId === targetId ? pendingId : captainId
    setTeamState({ teamIds: nextTeam, captainId: nextCaptain })
    setPendingId(null)
  }

  return {
    teamIds,
    captainId,
    pendingId,
    toggleMember,
    removeMember,
    makeCaptain,
    clearTeam,
    cancelReplacement,
    replaceMember,
  }
}
