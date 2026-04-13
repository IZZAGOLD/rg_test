import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { fetchPostByIdFx } from '@/entities/post';
import { PostDetail } from '@/widgets/post-detail';

// Страница детального просмотра поста
export function PostDetailPage() {
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    if (id) {
      fetchPostByIdFx(Number(id));
    }
  }, [id]);

  return <PostDetail />;
}
