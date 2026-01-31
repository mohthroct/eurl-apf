import { AdminSidebar } from '@/components/admin/AdminSidebar';

type Props = {
  children: React.ReactNode;
};

export default function AdminLayout({ children }: Props) {
  return (
    <div className="flex min-h-screen">
      <AdminSidebar />
      <main className="flex-1 bg-gray-50 p-6 md:p-8">{children}</main>
    </div>
  );
}
