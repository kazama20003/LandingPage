import SliderPrincipal from './../components/SliderPrincipal';
import MainSection from '../components/MainSection';
import Services from '../components/Services';
import Testimonios from '../components/Testimonios';
import WhyUs from '../components/WhyUs';
import '../styles/pages/Home.css'
import AboutUs from '../components/AboutUs';

function Home() {
  return ( 
    <>
      <MainSection />
      <SliderPrincipal />
      <AboutUs/>
      <Services/>
      <Testimonios/>
      <WhyUs/>
    </>
  );
}

export default Home;