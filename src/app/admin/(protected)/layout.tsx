import { AdminSidebar } from '@/components/layout/admin-sidebar';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-[calc(100vh-65px)]">
      <AdminSidebar />
      <main className="flex-1 p-4 md:p-8 lg:p-12 bg-background">
        {children}
      </main>
    </div>
  );
}
