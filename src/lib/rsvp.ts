import { config } from "@/config"

export type RsvpData = {
  nome: string
  presenza: "si" | "no"
  bambini: number
  allergie: string
  messaggio: string
  website: string
}

export const isDemoMode = !config.rsvpUrl

export async function sendRsvp(data: RsvpData) {
  if (isDemoMode) {
    await new Promise((r) => setTimeout(r, 900))
    return
  }

  const body = new URLSearchParams({
    nome: data.nome.trim(),
    presenza: data.presenza,
    bambini: String(data.presenza === "si" ? data.bambini : 0),
    allergie: data.presenza === "si" ? data.allergie.trim() : "",
    messaggio: data.messaggio.trim(),
    website: data.website,
  })

  // Apps Script web apps don't send CORS headers, so the response is opaque: a resolved
  // fetch means the request reached Google, a rejected one means it never left the phone.
  await fetch(config.rsvpUrl, { method: "POST", mode: "no-cors", body })
}
