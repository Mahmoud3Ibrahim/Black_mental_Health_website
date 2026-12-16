import CelebrationSplash from '@/components/CelebrationSplash';
import Hero2027 from '@/components/2027/Hero2027';
import Overview2027 from '@/components/2027/Overview2027';
import Agenda2027 from '@/components/2027/Agenda2027';
import Faq2027 from '@/components/2027/Faq2027';
import Highlights2026Heading from '@/components/2027/Highlights2026Heading';
import ThankYouPage from '@/components/ThankYouPage';
import PodcastBlogSection from '@/components/PodcastBlogSection';
import FeaturedPerformer from '@/components/FeaturedPerformer';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <CelebrationSplash />
      <Hero2027 />
      <Overview2027 />
      <Agenda2027 />
      <Faq2027 />

      {/* 2026 edition */}
      <Highlights2026Heading />
      <ThankYouPage />
      <PodcastBlogSection />
      <FeaturedPerformer />
      <Footer />
    </main>
  );
}
