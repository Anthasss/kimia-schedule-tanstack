import { createFileRoute } from '@tanstack/react-router';
import { LecturersPage } from '../pages/LecturersPage';

export const Route = createFileRoute('/lecturers')({
  component: LecturersPage,
});
