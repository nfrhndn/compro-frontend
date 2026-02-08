import React from 'react';
import { Header } from '../components/Header';
import { Hero } from '../components/Hero';
import { Partners } from '../components/Partners';
import { Principles } from '../components/Principles';
import { Statistics } from '../components/Statistics';
import { Products } from '../components/Products';
import { Team } from '../components/Team';
import { Testimonials } from '../components/Testimonials';
import { Awards } from '../components/Awards';
import { FAQ } from '../components/FAQ';
import { Footer } from '../components/Footer';

const Index: React.FC = () => {
  return (
    <>
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&display=swap"
      />
      <div className="box-border w-full overflow-x-hidden bg-white m-0 p-0" style={{ fontFamily: 'Poppins, sans-serif' }}>
        <main>
          <section id="home" className="box-border w-full h-[683px] relative flex flex-col m-0 p-0 max-sm:h-auto max-sm:min-h-[600px]">
            <Header />
            <Hero />
          </section>

          <Partners />
          
          <Principles />
          
          <Statistics />
            <Products />
          
          <div className="w-full bg-[#F6F7FA] py-10">
            <Team />
          </div>
          
          <Testimonials />
          
          <Awards />
          
          <div className="w-full bg-[#F6F7FA] py-10">
            <FAQ />
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Index;
