
import Nav from './../components/Nav';
import Footer from './../components/Footer';
import { Outlet } from 'react-router-dom';
import '../styles/MainLayout.css'

const MainLayout = () => {
  return (
    <div className="main-layout">
      <Nav />
      <main className='outlet-layout'>
        <Outlet /> {/* Aquí se renderizan las rutas hijas */}
      </main>
      <Footer />
    </div>
  );
};
export default MainLayout;