import { Outlet } from 'react-router';
import { AppShell } from '@/components/layout/AppShell';

/** Layout route: wraps every page in the shared shell. */
export default function ShellRoute() {
  return (
    <AppShell>
      <Outlet />
    </AppShell>
  );
}
