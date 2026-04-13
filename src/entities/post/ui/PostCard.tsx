import { useNavigate } from 'react-router-dom';
import type { Post } from '../types/post.types';
import styles from './PostCard.module.css';

interface PostCardProps {
  post: Post;
  currentPage: number;
}

// Карточка поста в списке: заголовок + обрезанный текст
export function PostCard({ post, currentPage }: PostCardProps) {
  const navigate = useNavigate();

  const handleClick = () => {
    // Передаём текущую страницу через state для возврата назад
    navigate(`/posts/${post.id}`, { state: { fromPage: currentPage } });
  };

  // Обрезаем текст до ~100 символов
  const truncatedBody =
    post.body.length > 100 ? post.body.slice(0, 100) + '...' : post.body;

  return (
    <article className={styles.card} onClick={handleClick}>
      <h3 className={styles.title}>{post.title}</h3>
      <p className={styles.body}>{truncatedBody}</p>
    </article>
  );
}
