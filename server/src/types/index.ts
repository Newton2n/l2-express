export const USER_ROLE = {
  admin :"admin",
  moderator : "moderator",
  user :"user"
} as const

export type ROLES = "user"|"admin"|"moderator"