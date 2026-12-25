const profile = { role: "buyer", name: "Lan", tenant: 1 }
const db = { query: (sql: string) => ({ sql }) }
const http = { get: (url: string) => ({ url }) }
const view = { innerHTML: "" }

export function update(req: any) {
  Object.assign(profile, req.body)
  return profile
}

export function search(req: any) {
  return db.query("SELECT name FROM customers WHERE name = '" + req.query.name + "'")
}

export function preview(req: any) {
  view.innerHTML = req.body.comment
  return http.get(req.query.url)
}

export function session(req: any, res: any) {
  res.cookie("session", req.body.userId, { secure: false, httpOnly: false, sameSite: "none" })
}

export function attachment(req: any) {
  return { path: "./uploads/" + req.params.filename, command: "convert " + req.body.filename }
}

export function restore(req: any) {
  return Object.assign(profile, JSON.parse(req.body.snapshot))
}
