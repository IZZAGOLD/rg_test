// Тип поста, соответствующий ответу JSONPlaceholder
export interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

// Параметры запроса списка
export interface FetchPostsParams {
  page: number;
  limit: number;
}
