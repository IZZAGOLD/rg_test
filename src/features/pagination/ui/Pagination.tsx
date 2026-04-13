import { useUnit } from 'effector-react';
import { useSearchParams } from 'react-router-dom';
import { $currentPage, pageChanged } from '../model/pagination';
import { TOTAL_PAGES } from '@/shared/config/api';
import styles from './Pagination.module.css';

// Генерация массива номеров страниц с эллипсисом
function getPageNumbers(current: number, total: number): (number | '...')[] {
  // Если страниц <= 7, показываем все
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const pages: (number | '...')[] = [1];

  if (current > 3) {
    pages.push('...');
  }

  // Диапазон вокруг текущей страницы
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  for (let i = start; i <= end; i++) {
    pages.push(i);
  }

  if (current < total - 2) {
    pages.push('...');
  }

  pages.push(total);
  return pages;
}

export function Pagination() {
  const currentPage = useUnit($currentPage);
  const [, setSearchParams] = useSearchParams();

  const handlePageChange = (page: number) => {
    // Обновляем URL и стор одновременно
    setSearchParams({ page: String(page) });
    pageChanged(page);
  };

  const pages = getPageNumbers(currentPage, TOTAL_PAGES);

  return (
    <nav className={styles.pagination}>
      <button
        className={styles.button}
        disabled={currentPage === 1}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        Назад
      </button>

      {pages.map((page, index) =>
        page === '...' ? (
          <span key={`ellipsis-${index}`} className={styles.ellipsis}>
            ...
          </span>
        ) : (
          <button
            key={page}
            className={`${styles.button} ${page === currentPage ? styles.active : ''}`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        )
      )}

      <button
        className={styles.button}
        disabled={currentPage === TOTAL_PAGES}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        Вперёд
      </button>
    </nav>
  );
}
