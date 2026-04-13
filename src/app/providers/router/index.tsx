import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { PostsListPage } from '@/pages/posts-list';
import { PostDetailPage } from '@/pages/post-detail';

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/posts" replace />} />
        <Route path="/posts" element={<PostsListPage />} />
        <Route path="/posts/:id" element={<PostDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}
