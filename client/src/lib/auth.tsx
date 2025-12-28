import { createContext, useContext, useState, useEffect } from "react";
import { login as apiLogin, registerUser } from "./api";

// ================= TOKEN STORAGE =================
const TOKEN_KEY = "token";

export function getToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(TOKEN_KEY);
}

// ================= AUTH CONTEXT =================
interface AuthContextType {
  user: any;
  login: (email: string, password: string) => Promise<{ token: string }>; // <-- type correct
  register: (data: { username: string; email: string; password: string }) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}


const AuthContext = createContext<AuthContextType>(null as any);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = getToken();
    if (!token) {
      setIsLoading(false);
      return;
    }

    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      setUser({
        id: payload.uid,
        email: payload.sub,
        role: payload.role,
      });
    } catch {
      clearToken();
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
  const data = await apiLogin({ email, password }); // appelle api.ts

  if (data?.token) {
    setToken(data.token);

    const payload = JSON.parse(atob(data.token.split(".")[1]));
    setUser({
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    });

    return data; // <-- très important !
  } else {
    throw new Error("Login failed: no token received");
  }
};


  const register = async (data: { username: string; email: string; password: string }) => {
    await registerUser(data);
  };

  const logout = () => {
    clearToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
