import { create } from 'zustand';
import { fetchGitHubUser, type GitHubUser } from '../api/githubApi';

interface UserState {
  user: GitHubUser | null;
  isLoading: boolean;
  error: string | null;
  abortController: AbortController | null;
  searchUser: (username: string) => Promise<void>;
  resetStore: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,
  abortController: null,

  searchUser: async (username: string) => {
    const currentState = get();
    
    if (currentState.user?.login.toLowerCase() === username.toLowerCase()) {
      return;
    }

    const currentController = currentState.abortController;
    if (currentController) {
      currentController.abort();
    }

    const newController = new AbortController();
    
    set({ 
      isLoading: true, 
      error: null, 
      user: null, 
      abortController: newController 
    });
    
    try {
      const userData = await fetchGitHubUser(username, newController.signal);
      set({ user: userData, isLoading: false, abortController: null });
    } catch (err: unknown) {
      if (err instanceof Error && err.name === 'AbortError') return;
      
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      set({ error: errorMessage, isLoading: false, abortController: null });
    }
  },

  resetStore: () => set({ user: null, error: null, isLoading: false, abortController: null })
}));