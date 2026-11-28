import { useMemo, useState, type ReactNode } from 'react'
import { AuthContext, type AuthContextValue, type ChattyUser } from './context'

const ACCOUNTS_KEY = 'chatty.accounts'
const SESSION_KEY = 'chatty.session'
const PBKDF2_ITERATIONS = 310_000

interface StoredAccount extends ChattyUser {
  salt: string
  passwordHash: string
}

function isStoredAccount(value: unknown): value is StoredAccount {
  if (typeof value !== 'object' || value === null) return false
  const account = value as Record<string, unknown>
  return typeof account.username === 'string'
    && typeof account.email === 'string'
    && typeof account.salt === 'string'
    && typeof account.passwordHash === 'string'
}

function readAccounts(): StoredAccount[] {
  const value = localStorage.getItem(ACCOUNTS_KEY)
  if (value === null) return []

  const parsed: unknown = JSON.parse(value)
  if (!Array.isArray(parsed) || !parsed.every(isStoredAccount)) {
    throw new Error('Saved account data is invalid. Clear Chatty site data and try again.')
  }
  return parsed
}

function toBase64(bytes: Uint8Array): string {
  let binary = ''
  bytes.forEach((byte) => { binary += String.fromCharCode(byte) })
  return btoa(binary)
}

function fromBase64(value: string): Uint8Array<ArrayBuffer> {
  const decoded = atob(value)
  const bytes = new Uint8Array(new ArrayBuffer(decoded.length))
  for (let index = 0; index < decoded.length; index += 1) {
    bytes[index] = decoded.charCodeAt(index)
  }
  return bytes
}

async function hashPassword(password: string, salt: Uint8Array<ArrayBuffer>): Promise<string> {
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits'])
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ITERATIONS },
    key,
    256,
  )
  return toBase64(new Uint8Array(bits))
}

function hashesMatch(left: string, right: string): boolean {
  const leftBytes = fromBase64(left)
  const rightBytes = fromBase64(right)
  if (leftBytes.length !== rightBytes.length) return false
  let difference = 0
  for (let index = 0; index < leftBytes.length; index += 1) {
    difference |= leftBytes[index] ^ rightBytes[index]
  }
  return difference === 0
}

function parseUser(value: string | null): ChattyUser | null {
  if (value === null) return null
  const parsed: unknown = JSON.parse(value)
  if (typeof parsed !== 'object' || parsed === null) {
    throw new Error('Saved session data is invalid. Please clear Chatty site data.')
  }
  const candidate = parsed as Record<string, unknown>
  if (typeof candidate.username !== 'string' || typeof candidate.email !== 'string') {
    throw new Error('Saved session data is invalid. Please clear Chatty site data.')
  }
  return { username: candidate.username, email: candidate.email }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [initialState] = useState(() => {
    try {
      const savedUser = localStorage.getItem(SESSION_KEY) ?? sessionStorage.getItem(SESSION_KEY)
      return { user: parseUser(savedUser), storageError: null }
    } catch (error) {
      return {
        user: null,
        storageError: error instanceof Error ? error.message : 'Unable to read saved Chatty data.',
      }
    }
  })
  const [user, setUser] = useState<ChattyUser | null>(initialState.user)
  const [storageError, setStorageError] = useState<string | null>(initialState.storageError)

  const value = useMemo<AuthContextValue>(() => ({
    user,
    storageError,
    async signUp(username, email, password) {
      setStorageError(null)
      const accounts = readAccounts()
      const normalizedEmail = email.trim().toLowerCase()
      const normalizedUsername = username.trim().toLowerCase()
      if (accounts.some((account) => account.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists.')
      }
      if (accounts.some((account) => account.username.toLowerCase() === normalizedUsername)) {
        throw new Error('That username is already taken.')
      }

      const salt = crypto.getRandomValues(new Uint8Array(16))
      const account: StoredAccount = {
        username: username.trim(),
        email: normalizedEmail,
        salt: toBase64(salt),
        passwordHash: await hashPassword(password, salt),
      }
      accounts.push(account)
      localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts))
    },
    async logIn(identifier, password, rememberMe) {
      setStorageError(null)
      const normalizedIdentifier = identifier.trim().toLowerCase()
      const account = readAccounts().find((savedAccount) => (
        savedAccount.email.toLowerCase() === normalizedIdentifier
        || savedAccount.username.toLowerCase() === normalizedIdentifier
      ))
      if (!account || !hashesMatch(account.passwordHash, await hashPassword(password, fromBase64(account.salt)))) {
        throw new Error('The email, username, or password is incorrect.')
      }

      const authenticatedUser = { username: account.username, email: account.email }
      const storage = rememberMe ? localStorage : sessionStorage
      const otherStorage = rememberMe ? sessionStorage : localStorage
      otherStorage.removeItem(SESSION_KEY)
      storage.setItem(SESSION_KEY, JSON.stringify(authenticatedUser))
      setUser(authenticatedUser)
    },
    logOut() {
      localStorage.removeItem(SESSION_KEY)
      sessionStorage.removeItem(SESSION_KEY)
      setUser(null)
    },
  }), [user, storageError])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
