import { createContext, useContext, useState, type ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "member";
  avatar?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAdmin: boolean;
  login: (email: string, password: string) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  isAdmin: false,
  login: () => {},
  logout: () => {},
  updateProfile: () => {},
});

const defaultUser: User = {
  id: "1",
  name: "محمد أحمد",
  email: "mohamed@masterly.ai",
  role: "admin",
  createdAt: "2024-01-15",
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("masterly-user");
    return stored ? JSON.parse(stored) : defaultUser;
  });

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const login = (_email: string, _password: string) => {
    localStorage.setItem("masterly-user", JSON.stringify(defaultUser));
    setUser(defaultUser);
  };

  const logout = () => {
    localStorage.removeItem("masterly-user");
    setUser(null);
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem("masterly-user", JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, isAdmin: user?.role === "admin", login, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
