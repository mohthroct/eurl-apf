import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gray-50 p-4">
      <div className="text-center">
        <h1 className="mb-2 text-9xl font-bold text-[#1B3A5F]">404</h1>
        <p className="mb-8 text-xl text-gray-600">Page not found</p>
        <Button asChild className="bg-[#E86A2C] hover:bg-[#d55a1f]">
          <Link href="/">
            <Home className="me-2 h-4 w-4" />
            Back to Home
          </Link>
        </Button>
      </div>
    </div>
  );
}
