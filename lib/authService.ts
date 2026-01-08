import { account } from "@/lib/appwrite";
import { ID } from "appwrite";

export interface AuthCredentials {
  email: string;
  password: string;
  name?: string;
}

/**
 * Create a new user account with Appwrite
 */
export async function createAccount(credentials: AuthCredentials): Promise<void> {
  try {
    await account.create(ID.unique(), credentials.email, credentials.password, credentials.name);
  } catch (error) {
    console.error("Create account error:", error);
    throw error;
  }
}

/**
 * Login user with email and password
 */
export async function login(email: string, password: string): Promise<void> {
  try {
    await account.createEmailPasswordSession(email, password);
  } catch (error) {
    console.error("Login error:", error);
    throw error;
  }
}

/**
 * Logout current user
 */
export async function logout(): Promise<void> {
  try {
    await account.deleteSession("current");
  } catch (error) {
    console.error("Logout error:", error);
    throw error;
  }
}

/**
 * Get current user session
 */
export async function getCurrentUser() {
  try {
    return await account.get();
  } catch (error) {
    console.error("Get current user error:", error);
    return null;
  }
}
