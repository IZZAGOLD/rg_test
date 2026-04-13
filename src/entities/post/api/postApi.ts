import { apiGet } from '@/shared/api/base';
import type { Post, FetchPostsParams } from '../types/post.types';

// Получение списка постов с пагинацией
export function fetchPosts({ page, limit }: FetchPostsParams): Promise<Post[]> {
  return apiGet<Post[]>(`/posts?_limit=${limit}&_page=${page}`);
}

// Получение одного поста по ID
export function fetchPostById(id: number): Promise<Post> {
  return apiGet<Post>(`/posts/${id}`);
}
