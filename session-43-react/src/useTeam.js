import { useEffect, useState } from "react"

export const TEAM_LIMIT = 3
const STORAGE_KEY = "pokedex-team-v1"

function loadInitialTeam(validIds) {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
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
        : null

    return { teamIds: cleanIds, captainId: cleanCaptain }
  } catch {
    return { teamIds: [], captainId: null }
  }
}

export default function useTeam(validIds) {
  const initial = loadInitialTeam(validIds)
  const [teamIds, setTeamIds] = useState(initial.teamIds)
  const [captainId, setCaptainId] = useState(initial.captainId)
  const [pendingId, setPendingId] = useState(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ teamIds, captainId })
      )
    } catch {
      // Ignore storage quota/access errors
    }
  }, [teamIds, captainId])

  function toggleMember(id) {
    if (pendingId !== null) return

    setTeamIds(current => {
      if (current.includes(id)) {
        const next = current.filter(memberId => memberId !== id)
        if (captainId === id) {
          setCaptainId(next[0] ?? null)
        }
        return next
      }

      if (current.length < TEAM_LIMIT) {
        const next = [...current, id]
        if (captainId === null) {
          setCaptainId(id)
        }
        return next
      }

      setPendingId(id)
      return current
    })
  }

  function removeMember(id) {
    if (pendingId !== null) return
    setTeamIds(current => {
      const next = current.filter(memberId => memberId !== id)
      if (captainId === id) {
        setCaptainId(next[0] ?? null)
      }
      return next
    })
  }

  function makeCaptain(id) {
    if (pendingId !== null) return
    if (teamIds.includes(id)) {
      setCaptainId(id)
    }
  }

  function clearTeam() {
    if (pendingId !== null) return
    setTeamIds([])
    setCaptainId(null)
  }

  function cancelReplacement() {
    setPendingId(null)
  }

  function replaceMember(targetId) {
    if (pendingId === null) return
    setTeamIds(current => current.map(id => (id === targetId ? pendingId : id)))
    if (captainId === targetId) {
      setCaptainId(pendingId)
    }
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
