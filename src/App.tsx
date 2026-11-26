import { useEffect, useState } from 'react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { loadMenu, type PublicMenu } from './data/menu';

export default function App() {
  const [menu, setMenu] = useState<PublicMenu>();
  const [error, setError] = useState(false);
  const [photoRevision, setPhotoRevision] = useState<string>();

  useEffect(() => {
    let disposed = false;
    let request: AbortController | undefined;
    async function refresh() {
      if (request || document.hidden) return;
      const active = new AbortController();
      request = active;
      const timeout = window.setTimeout(() => active.abort(), 10_000);
      try {
        const next = await loadMenu(active.signal);
        if (!disposed) {
          setMenu(current => current?.revision === next.revision ? current : next);
          setError(false);
        }
      } catch {
        if (!disposed) setError(true);
      } finally {
        window.clearTimeout(timeout);
        request = undefined;
      }
    }

    void refresh();
    const timer = window.setInterval(refresh, 30_000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      disposed = true;
      request?.abort();
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const revision = menu?.revision;
  useEffect(() => {
    if (!revision) return;
    let imageFrame = 0;
    const textFrame = requestAnimationFrame(() => {
      imageFrame = requestAnimationFrame(() => setPhotoRevision(revision));
    });
    return () => {
      cancelAnimationFrame(textFrame);
      cancelAnimationFrame(imageFrame);
    };
  }, [revision]);

  return (
    <Layout>
      <HomePage menu={menu} failed={error} showPhotos={!!revision && photoRevision === revision} />
    </Layout>
  );
}
