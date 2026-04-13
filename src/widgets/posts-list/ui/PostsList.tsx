import { useUnit } from 'effector-react';
import { $posts, $isLoading, $error, PostCard } from '@/entities/post';
import { Pagination, $currentPage } from '@/features/pagination';
import { Loader } from '@/shared/ui/Loader/Loader';
import { ErrorMessage } from '@/shared/ui/ErrorMessage/ErrorMessage';
import styles from './PostsList.module.css';

// Виджет списка постов с пагинацией
export function PostsList() {
  const [posts, isLoading, error, currentPage] = useUnit([
    $posts,
    $isLoading,
    $error,
    $currentPage,
  ]);

  if (isLoading) return <Loader />;
  if (error) return <ErrorMessage message={error} />;

  return (
    <div>
      <div className={styles.grid}>
        {posts.map((post) => (
          <PostCard key={post.id} post={post} currentPage={currentPage} />
        ))}
      </div>
      <Pagination />
    </div>
  );
}
