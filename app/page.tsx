import TopBar from '@/components/top-bar';
import SideNav from '@/components/side-nav';
import Overview from '@/components/overview';
import Experience from '@/components/experience';
import Services from '@/components/services';
import Repositories from '@/components/repositories';
import Stack from '@/components/stack';
import ActivityLog from '@/components/activity-log';
import Contact from '@/components/contact';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <>
      <TopBar />
      <div className="mx-auto flex max-w-[1440px]">
        <SideNav />
        <main className="min-w-0 flex-1 space-y-6 px-4 py-6 md:px-8 md:py-8">
          <Overview />
          <Experience />
          <Services />
          <Repositories />
          <Stack />
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]">
            <ActivityLog />
            <Contact />
          </div>
          <Footer />
        </main>
      </div>
    </>
  );
}
