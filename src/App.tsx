import { useEffect, useState } from 'react';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

export default function App() {
  const [showPhotos, setShowPhotos] = useState(false);

  useEffect(() => {
    // Give the names, prices and placeholders a rendering frame before adding images.
    let photoFrame = 0;
    const textFrame = requestAnimationFrame(() => {
      photoFrame = requestAnimationFrame(() => setShowPhotos(true));
    });
    return () => {
      cancelAnimationFrame(textFrame);
      cancelAnimationFrame(photoFrame);
    };
  }, []);

  return (
    <Layout>
      <HomePage showPhotos={showPhotos} />
    </Layout>
  );
}
