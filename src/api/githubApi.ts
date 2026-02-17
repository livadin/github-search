export interface GitHubUser {
  login: string;
  avatar_url: string;
  bio: string | null;
  html_url: string;
}

const BASE_URL = 'https://api.github.com/users';

export const fetchGitHubUser = async (
  username: string, 
  signal?: AbortSignal
): Promise<GitHubUser> => {
  const response = await fetch(`${BASE_URL}/${username}`, { signal });
  
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('User not found');
    }
    throw new Error(`Failed to fetch user: ${response.statusText}`);
  }

  return (await response.json()) as GitHubUser; 
};