import { createStore, createEvent } from 'effector';

// Событие смены страницы
export const pageChanged = createEvent<number>();

// Текущая страница (синхронизируется с URL search params)
export const $currentPage = createStore<number>(1)
  .on(pageChanged, (_, page) => page);
