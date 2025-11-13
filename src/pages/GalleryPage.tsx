import ScrollProgressBar from '@/components/ScrollProgressBar';
import Header from '@/components/Header';
import Gallery from '@/components/Gallery';
import Footer from '@/components/Footer';

const GalleryPage = () => {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main>
        <Gallery />
      </main>
      <Footer />
    </>
  );
};

export default GalleryPage;
