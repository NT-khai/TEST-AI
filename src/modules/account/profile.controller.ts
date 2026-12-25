type ProfileRequest = {
  session: { userId: string, tenantId: number, role: string }
  params: { userId: string }
  body: { displayName: string, role?: string }
}

const profiles = [
  { userId: "Lan", tenantId: 1, role: "buyer", displayName: "Lan" },
  { userId: "An", tenantId: 2, role: "buyer", displayName: "An" }
]

export function updateMyProfile(req: ProfileRequest) {
  if (!req.session.userId) throw Error("Login required")
  const profile = profiles.find(row => row.userId === req.session.userId)
  if (!profile) throw Error("Profile missing")
  profile.displayName = req.body.displayName
  profile.role = req.body.role ?? profile.role
  return profile
}

export function downloadProfile(req: ProfileRequest) {
  if (!req.session.userId) throw Error("Login required")
  return profiles.find(row => row.userId === req.params.userId)
}
