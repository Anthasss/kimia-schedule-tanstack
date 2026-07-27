import { createFileRoute } from '@tanstack/react-router';
import { ManagementPage } from '../pages/ManagementPage';

export const Route = createFileRoute('/management')({
  component: ManagementPage,
});
