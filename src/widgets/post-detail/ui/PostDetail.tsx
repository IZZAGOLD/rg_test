import { useUnit } from 'effector-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { $currentPost, $isLoading, $error } from '@/entities/post';
import { Loader } from '@/shared/ui/Loader/Loader';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage';
import styles from './PostDetail.module.css';

// Виджет детальной карточки поста
export function PostDetail() {
  const [post, isLoading, error] = useUnit([$currentPost, $isLoading, $error]);
  const navigate = useNavigate();
  const location = useLocation();

  const fromPage = (location.state as { fromPage?: number } | null)?.fromPage;

  const handleBack = () => {
    if (fromPage) {
      navigate(`/posts?page=${fromPage}`);
    } else {
      navigate('/posts');
    }
  };

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;
  if (!post) return null;

  return (
    <article className={styles.detail}>
      <button className={styles.backButton} onClick={handleBack}>
        &larr; Назад
      </button>
      <h1 className={styles.title}>{post.title}</h1>
      <div className={styles.meta}>
        <span>Пост #{post.id}</span>
        <span>Пользователь #{post.userId}</span>
      </div>
      <p className={styles.body}>{post.body}</p>
    </article>
  );
}
