import type { ReactNode } from 'react';
import { Header } from './Header';
import { Footer } from './Footer';

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app" id="top">
      <Header />
      <main className="app__main">{children}</main>
      <Footer />
    </div>
  );
}
