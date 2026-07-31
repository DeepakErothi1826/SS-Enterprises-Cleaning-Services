import { Suspense, lazy } from 'react';
import { Outlet } from 'react-router-dom';

const Navbar = lazy(() => import('./Navbar'));
const Footer = lazy(() => import('./Footer'));
const Background3D = lazy(() => import('../Background3D'));

export default function Layout() {
  return (
    <div className="relative min-h-screen flex flex-col">
      <Suspense fallback={null}>
        <Background3D />
      </Suspense>
      <Suspense fallback={<HeaderSkeleton />}>
        <Navbar />
      </Suspense>
      <main className="flex-grow" id="main-content">
        <Suspense fallback={<PageSkeleton />}>
          <Outlet />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  );
}

function HeaderSkeleton() {
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm">
      <div className="container mx-auto px-4 h-16 md:h-20 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse" />
          <div className="space-y-1">
            <div className="h-4 w-24 bg-gray-200 rounded animate-pulse" />
            <div className="h-2 w-16 bg-gray-200 rounded animate-pulse" />
          </div>
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-28 bg-gray-200 rounded-full animate-pulse hidden sm:block" />
          <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse lg:hidden" />
        </div>
      </div>
    </header>
  );
}

function PageSkeleton() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center">
      <div className="space-y-4 w-full max-w-md px-4">
        <div className="h-8 bg-gray-200 rounded animate-pulse mx-auto w-3/4" />
        <div className="h-4 bg-gray-200 rounded animate-pulse mx-auto w-1/2" />
        <div className="h-64 bg-gray-200 rounded-2xl animate-pulse mt-8" />
      </div>
    </div>
  );
}
