import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { fetchPostsFx } from '@/entities/post';
import { pageChanged } from '@/features/pagination';
import { POSTS_PER_PAGE } from '@/shared/config/api';
import { PostsList } from '@/widgets/posts-list';

// Страница списка постов — синхронизирует URL с effector-сторами
export function PostsListPage() {
  const [searchParams] = useSearchParams();
  const page = Number(searchParams.get('page')) || 1;

  useEffect(() => {
    // Синхронизируем стор пагинации с URL
    pageChanged(page);
    // Загружаем посты (эффект сам проверяет кэш)
    fetchPostsFx({ page, limit: POSTS_PER_PAGE });
  }, [page]);

  return (
    <div>
      <h1>Посты</h1>
      <PostsList />
    </div>
  );
}
