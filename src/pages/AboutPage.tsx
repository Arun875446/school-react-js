import ScrollProgressBar from '@/components/ScrollProgressBar';
import Header from '@/components/Header';
import About from '@/components/About';
import Footer from '@/components/Footer';

const AboutPage = () => {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main>
        <About />
      </main>
      <Footer />
    </>
  );
};

export default AboutPage;
