import Hero3D from './components/Hero3D';
import EmailForm from './components/EmailForm';
import FeatureSection from './components/FeatureSection';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

export default function Page(){
  return (
    <main>
      <Hero3D/>
      <div id="pricing"><Pricing/></div>
      <FeatureSection/>
      <EmailForm/>
      <FAQ/>
      <Footer/>
    </main>
  );
}
