import ScrollProgressBar from '@/components/ScrollProgressBar';
import Header from '@/components/Header';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';

const TestimonialsPage = () => {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main>
        <Testimonials />
      </main>
      <Footer />
    </>
  );
};

export default TestimonialsPage;
