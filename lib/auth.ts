/**
 * LaunchKit Next-Auth / Auth.js Integration Boilerplate
 * 
 * =========================================================================
 * 🛠️ NEXT-AUTH MIGRATION GUIDE
 * =========================================================================
 * To transition from this mock configuration to a live production authentication system:
 * 
 * 1. INSTALL PACKAGES:
 *    Run the following command in your terminal:
 *    `npm install next-auth`
 * 
 * 2. CONFIGURING ENVIRONMENT VARIABLES:
 *    In your `.env.local` file, add the following variables:
 *    - `NEXTAUTH_SECRET`: Generate a secure key using: `openssl rand -base64 32`
 *    - `NEXTAUTH_URL`: Set to your application root (e.g., `http://localhost:3000` in dev, or your production domain)
 *    - `GITHUB_ID` / `GITHUB_SECRET` & `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`: Fill in OAuth credentials from developer consoles.
 * 
 * 3. UPDATE HANDLERS:
 *    - Create an API route wrapper under `app/api/auth/[...nextauth]/route.ts`.
 *    - Import your providers and initialize NextAuth.
 *    - Replace the mock `signIn`, `signOut`, and `getServerSession` functions below with Next-Auth's official hooks (e.g., `import { signIn, signOut } from "next-auth/react"`).
 */

/**
 * Defines the structured attributes of an authenticated user session context.
 */
export interface AuthUser {
  /** Unique user identifier matching database primary key */
  id: string;
  /** Human-readable display name */
  name: string;
  /** Verified email address */
  email: string;
  /** Optional profile picture URL */
  image?: string;
  /** Access authorization classification */
  role: "user" | "admin";
}

/**
 * Interface wrapping active session details.
 */
export interface Session {
  /** Authenticated user profile information */
  user: AuthUser;
  /** ISO Date string specifying session token expiration deadline */
  expires: string;
}

/**
 * Simulated active session for client layout mockups and testing.
 * Provides a default fallback user to let developers visualize logged-in UI states instantly.
 */
export const mockSession: Session = {
  user: {
    id: "usr_demo_01",
    name: "Demo User",
    email: "user@yourdomain.com",
    role: "user",
  },
  expires: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString(),
};

/**
 * Mock client sign-in handler.
 * Simulates a delay to test loading animations in UI buttons.
 * 
 * @param provider OAuth provider string (e.g. "github", "google") or "credentials"
 * @param credentials Form login object containing email/password
 * @returns Object indicating success status or error messages
 */
export async function signIn(
  provider?: string, 
  credentials?: Record<string, string>
): Promise<{ success: boolean; error?: string }> {
  console.log(`[Auth] Attempting Sign In with provider: ${provider || "Credentials"}`);
  
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 1000); // 1s simulation lag
  });
}

/**
 * Mock client sign-out handler.
 * Triggers cleanups of frontend state and resets session state wrapper.
 * 
 * @returns Object indicating success status
 */
export async function signOut(): Promise<{ success: boolean }> {
  console.log("[Auth] Signing out user session...");
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 800); // 800ms simulation lag
  });
}

/**
 * Server session provider mockup.
 * Retrieve this in Next.js Server Components, API Routes, or Server Actions.
 * 
 * @returns Resolves with mock session if user is logged in, or null if logged out
 */
export async function getServerSession(): Promise<Session | null> {
  // Returns mock user session on server context
  return mockSession;
}
