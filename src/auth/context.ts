import { createContext } from 'react'

export interface ChattyUser {
  username: string
  email: string
}

export interface AuthContextValue {
  user: ChattyUser | null
  storageError: string | null
  signUp: (username: string, email: string, password: string) => Promise<void>
  logIn: (identifier: string, password: string, rememberMe: boolean) => Promise<void>
  logOut: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)
