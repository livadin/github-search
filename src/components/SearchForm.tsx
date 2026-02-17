import { useState, type FormEvent } from 'react';
import { useUserStore } from '../store/useUserStore';
import styles from '../App.module.css';

export function SearchForm() {
  const [inputValue, setInputValue] = useState('');
  const { isLoading, searchUser } = useUserStore();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const trimmedValue = inputValue.trim();
    if (trimmedValue) {
      searchUser(trimmedValue);
    }
  };

  return (
    <form onSubmit={handleSearch} className={styles.searchForm}>
      <input 
        type="search" 
        aria-label="GitHub username" 
        placeholder="Enter exact GitHub username..." 
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        className={styles.searchInput}
        required
      />
      <button type="submit" disabled={isLoading} className={styles.searchBtn}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  );
}