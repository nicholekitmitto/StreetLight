import { CognitoUser } from "amazon-cognito-identity-js";
import React, { ReactNode, createContext, useContext, useState } from "react";
import * as SecureStore from "expo-secure-store";

type AuthContextType = {
    user: CognitoUser | null;
    session: any;
    login: (session: any) => void;
    logout: () => void;
  };

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState<CognitoUser | null>(null);

//   const login = (sessionData: any) => setSession(sessionData);
    const login = async (sessionData: any) => {
        // setUser(user);
        setSession(sessionData);

        // Persist session securely (optional)
        await SecureStore.setItemAsync(
        "session",
        JSON.stringify({
            idToken: sessionData.getIdToken().getJwtToken(),
            // accessToken: sessionData.getAccessToken().getJwtToken(),
            // refreshToken: sessionData.getRefreshToken().getToken(),
        })
        );
    };
//   const logout = () => setSession(null);
    const logout = async () => {
        try {
        // 🧠 Invalidate the Cognito session if possible
            user?.signOut();
            setUser(null);
            setSession(null);
            await SecureStore.deleteItemAsync("session");
        } catch (err) {
            console.error("Logout error:", err);
        }
  };

  return (
    <AuthContext.Provider value={{ user, session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) {
      throw new Error("useAuth must be used within an AuthProvider");
    }
    return ctx;
  };