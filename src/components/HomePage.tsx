import Hero from './Hero';
import WhyChooseUs from './WhyChooseUs';
import { AdditionalBenefits } from './AdditionalBenefits';
import { ImageGallery } from './ImageGallery';

interface HomePageProps {
  setCurrentPage: (page: string) => void;
}

export default function HomePage({ setCurrentPage }: HomePageProps) {
  return (
    <div id="home">
      <Hero setCurrentPage={setCurrentPage} />
      <WhyChooseUs />
      <AdditionalBenefits />
      <ImageGallery />
    </div>
  );
}