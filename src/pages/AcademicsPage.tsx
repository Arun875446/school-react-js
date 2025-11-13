import ScrollProgressBar from '@/components/ScrollProgressBar';
import Header from '@/components/Header';
import Academics from '@/components/Academics';
import Footer from '@/components/Footer';

const AcademicsPage = () => {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main>
        <Academics />
      </main>
      <Footer />
    </>
  );
};

export default AcademicsPage;
