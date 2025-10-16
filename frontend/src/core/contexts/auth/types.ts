export type User = {
  id: string;
  name?: string;
  email?: string;
  roles?: string[];
};

export type AuthContextValue = {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login?: (email: string, password: string) => Promise<void> | null;
  logout?: () => Promise<void> | null;
};
