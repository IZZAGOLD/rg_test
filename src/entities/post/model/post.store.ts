import { createStore, createEffect, sample } from 'effector';
import type { Post, FetchPostsParams } from '../types/post.types';
import { fetchPosts, fetchPostById } from '../api/postApi';
import { SimpleCache } from '@/shared/lib/cache';

// Кэш постов: ключ — номер страницы, TTL — 5 минут
const postsCache = new SimpleCache<Post[]>(300_000);

// Эффект загрузки списка постов (с учётом кэша)
export const fetchPostsFx = createEffect<FetchPostsParams, Post[]>(
  async (params) => {
    const cacheKey = String(params.page);
    const cached = postsCache.get(cacheKey);

    if (cached) {
      return cached;
    }

    const posts = await fetchPosts(params);
    postsCache.set(cacheKey, posts);
    return posts;
  }
);

// Эффект загрузки одного поста
export const fetchPostByIdFx = createEffect<number, Post>(
  (id) => fetchPostById(id)
);

// Стор с текущим списком постов
export const $posts = createStore<Post[]>([]);

// Стор для одного поста (детальная страница)
export const $currentPost = createStore<Post | null>(null);

// Стор состояния загрузки
export const $isLoading = createStore<boolean>(false);

// Стор ошибки
export const $error = createStore<string | null>(null);

// Подписки: обновление сторов при завершении эффектов
sample({
  clock: fetchPostsFx.doneData,
  target: $posts,
});

sample({
  clock: fetchPostByIdFx.doneData,
  target: $currentPost,
});

// Состояние загрузки — объединяем оба эффекта
$isLoading
  .on(fetchPostsFx.pending, (_, pending) => pending)
  .on(fetchPostByIdFx.pending, (_, pending) => pending);

// Обработка ошибок
$error
  .on(fetchPostsFx.failData, (_, error) => error.message)
  .on(fetchPostByIdFx.failData, (_, error) => error.message)
  .reset(fetchPostsFx)
  .reset(fetchPostByIdFx);
