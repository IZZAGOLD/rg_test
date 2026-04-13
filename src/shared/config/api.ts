// Базовый URL JSONPlaceholder API
export const API_URL = 'https://jsonplaceholder.typicode.com';

// Количество постов на одной странице
export const POSTS_PER_PAGE = 10;

// Общее количество постов (фиксировано у JSONPlaceholder)
export const TOTAL_POSTS = 100;

// Общее количество страниц
export const TOTAL_PAGES = Math.ceil(TOTAL_POSTS / POSTS_PER_PAGE);
