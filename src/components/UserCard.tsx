import { useUserStore } from '../store/useUserStore';
import styles from '../App.module.css';

export function UserCard() {
  const { user } = useUserStore();

  if (!user) return null;

  return (
    <div className={styles.userCard}>
      <img src={user.avatar_url} alt={`${user.login} avatar`} className={styles.avatar} loading="lazy" />
      <div className={styles.userInfo}>
        <h2>{user.login}</h2>
        <p>{user.bio || 'This user has no bio.'}</p>
        <a 
          href={user.html_url} 
          target="_blank" 
          rel="noopener noreferrer"
          className={styles.profileLink}
        >
          View GitHub Profile
        </a>
      </div>
    </div>
  );
}