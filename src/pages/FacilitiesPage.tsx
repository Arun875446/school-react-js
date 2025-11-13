import ScrollProgressBar from '@/components/ScrollProgressBar';
import Header from '@/components/Header';
import Facilities from '@/components/Facilities';
import Footer from '@/components/Footer';

const FacilitiesPage = () => {
  return (
    <>
      <ScrollProgressBar />
      <Header />
      <main>
        <Facilities />
      </main>
      <Footer />
    </>
  );
};

export default FacilitiesPage;
