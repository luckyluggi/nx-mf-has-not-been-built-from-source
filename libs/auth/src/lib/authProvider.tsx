import { createContext, useContext } from "react";

export interface User {
  id: string;
  email: string;
  name: string;
}
export interface AuthContextValue {
  user: User | null;
}

export const AuthContext = createContext<AuthContextValue>({
  user: null
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
      throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  return (
    <AuthContext.Provider value={{ user: {
      id: '1',
      email: 'jane.doe@example.com',
      name: 'Jane Doe',
    } }}>
      {children}
    </AuthContext.Provider>
  );
}
export default AuthProvider;



