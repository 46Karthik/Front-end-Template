export interface User {
  email: string;
  name: string;
  role: string;
  avatar?: string;
}

export const STORAGE_KEY = "UserData";



export const decodeJWT = (token: string) => {
  try {
    const payload = token.split(".")[1];
    const decodedPayload = atob(payload);

    return JSON.parse(decodedPayload);
  } catch (error) {
    console.error("Invalid JWT Token", error);
    return null;
  }
};
/**
 * Get logged in user from localStorage
 */
export const getLoggedInUser = (): any | null => {
  try {
    if (typeof window === "undefined") return null;

    const data = localStorage.getItem(STORAGE_KEY);

    if (!data) return null;

    const { access }: { access: string } = JSON.parse(data);

    const payload: any = JSON.parse(
      atob(access.split(".")[1])
    );
    console.log(payload)

    return payload
  } catch (error) {
    console.error("Failed to decode token:", error);
    return null;
  }
};
/**
 * Check if user is authenticated
 */
export function isAuthenticated(): boolean {
  if (typeof window === "undefined") return false;

  const userData = localStorage.getItem(STORAGE_KEY);

  return !!userData;
}

/**
 * Logout user
 */
export function logoutMock() {
  if (typeof window === "undefined") return;

  localStorage.removeItem(STORAGE_KEY);
}