import { SearchForm } from './components/SearchForm';
import { UserCard } from './components/UserCard';
import { useUserStore } from './store/useUserStore';
import styles from './App.module.css'; 

export default function App() {
  const { isLoading, error, user } = useUserStore();

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1>GitHub User Search</h1>
      </header>
      
      <main aria-busy={isLoading}>
        <SearchForm />

        {isLoading && <p className={styles.loadingText} aria-live="polite">Fetching data...</p>}
        {error && <p className={styles.errorText} role="alert">❌ {error}. Please try another username.</p>}
        
        {!isLoading && !error && !user && (
          <p className={styles.emptyState}>Enter a GitHub username to start searching.</p>
        )}
        
        {!isLoading && !error && user && <UserCard />}
      </main>
    </div>
  );
}