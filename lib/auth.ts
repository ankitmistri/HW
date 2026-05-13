// Static authentication with hardcoded credentials
// For production, replace with proper authentication

export interface User {
  id: string
  email: string
  full_name: string
  role: 'admin' | 'agent'
}

// Hardcoded credentials - CHANGE IN PRODUCTION
const STATIC_USERS: { [email: string]: { password: string; user: User } } = {
  'admin@example.com': {
    password: 'admin123',
    user: {
      id: '00000000-0000-0000-0000-000000000001',
      email: 'admin@example.com',
      full_name: 'Admin User',
      role: 'admin',
    },
  },
  'agent1@example.com': {
    password: 'agent123',
    user: {
      id: '00000000-0000-0000-0000-000000000002',
      email: 'agent1@example.com',
      full_name: 'Agent One',
      role: 'agent',
    },
  },
  'agent2@example.com': {
    password: 'agent123',
    user: {
      id: '00000000-0000-0000-0000-000000000003',
      email: 'agent2@example.com',
      full_name: 'Agent Two',
      role: 'agent',
    },
  },
}

export async function authenticateUser(
  email: string,
  password: string
): Promise<{ success: boolean; user?: User; error?: string }> {
  const userEntry = STATIC_USERS[email.toLowerCase()]

  if (!userEntry) {
    return { success: false, error: 'Invalid credentials' }
  }

  if (userEntry.password !== password) {
    return { success: false, error: 'Invalid credentials' }
  }

  return { success: true, user: userEntry.user }
}

export function getStaticUsers(): User[] {
  return Object.values(STATIC_USERS).map((entry) => entry.user)
}

export function getUserById(id: string): User | undefined {
  return Object.values(STATIC_USERS).find((entry) => entry.user.id === id)?.user
}
