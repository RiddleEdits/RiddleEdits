import { useCallback, useEffect, useMemo, useState } from 'react';
import { ModalContext, usePath } from './router';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Niches } from './components/Niches';
import { Stats, Testimonials } from './components/Proof';
import { CaseStudyFeature } from './components/CaseStudyFeature';
import { Faqs } from './components/Faqs';
import { CallToAction } from './components/CallToAction';
import { Footer } from './components/Footer';
import { NichePage } from './components/NichePage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { ContactPage } from './components/ContactPage';
import { BookCallModal, VideoModal } from './components/Modals';
import { Button, Container } from './components/ui';
import { NICHES } from './data/content';

const TITLES: Record<string, string> = {
  '/': 'RiddleEdits · Video editor for GTA and Roblox creators',
  '/work/gta': 'GTA editing · RiddleEdits',
  '/work/roblox': 'Roblox editing · RiddleEdits',
  '/case-studies': 'Case studies · RiddleEdits',
  '/contact': 'Contact · RiddleEdits'
};

const DESCRIPTIONS: Record<string, string> = {
  '/': 'Long-form YouTube editing for GTA and Roblox creators. I turn hours of gameplay into 20 minutes nobody skips.',
  '/work/gta': NICHES.gta.description,
  '/work/roblox': NICHES.roblox.description,
  '/case-studies': 'Case studies: Doodle Arkey Plays from 900K to 2M views a month, BeckBlox from 200–300K to 3M+ on our first video, and more.',
  '/contact': 'Book a free 30-minute intro call with RiddleEdits or send a message about your channel.'
};

function NotFound() {
  return (
    <section className="bg-white pb-24 pt-40 text-center lg:pt-48">
      <Container>
        <p className="text-[14px] font-semibold text-[#0066ff]">404</p>
        <h1 className="mt-3 text-[clamp(34px,4.4vw,52px)] font-semibold tracking-[-0.04em] text-slate-950">This page doesn’t exist</h1>
        <p className="mx-auto mt-4 max-w-[420px] text-[16px] leading-relaxed text-slate-600">The link may be old. The work is all still here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button variant="secondary" href="/case-studies">Case studies</Button>
        </div>
      </Container>
    </section>
  );
}

function Home() {
  return (
    <>
      <Hero />
      <Niches />
      <Stats />
      <CaseStudyFeature />
      <Testimonials />
      <Faqs />
    </>
  );
}

export default function App() {
  const path = usePath();
  const [video, setVideo] = useState<{ id: string; title: string } | null>(null);
  const [bookCall, setBookCall] = useState(false);

  const modals = useMemo(
    () => ({
      openVideo: (id: string, title: string) => setVideo({ id, title }),
      openBookCall: () => setBookCall(true)
    }),
    []
  );
  const closeVideo = useCallback(() => setVideo(null), []);
  const closeBookCall = useCallback(() => setBookCall(false), []);

  const known = path === '/' || path in TITLES;
  useEffect(() => {
    document.title = known ? TITLES[path] ?? TITLES['/'] : 'Page not found · RiddleEdits';
    const desc = DESCRIPTIONS[path] ?? DESCRIPTIONS['/'];
    document.querySelector('meta[name="description"]')?.setAttribute('content', desc);
  }, [path, known]);

  // Scroll to #section on first load (e.g. /case-studies#miloblox)
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150);
  }, []);

  let page;
  if (path === '/work/gta') page = <NichePage key="gta" niche="gta" />;
  else if (path === '/work/roblox') page = <NichePage key="roblox" niche="roblox" />;
  else if (path === '/case-studies') page = <CaseStudiesPage />;
  else if (path === '/contact') page = <ContactPage />;
  else if (known) page = <Home />;
  else page = <NotFound />;

  return (
    <ModalContext.Provider value={modals}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navbar path={path} />
      <main id="main" tabIndex={-1} className="outline-none">
        {page}
        {path !== '/contact' && <CallToAction />}
      </main>
      <Footer />
      {video && <VideoModal video={video} onClose={closeVideo} />}
      {bookCall && <BookCallModal onClose={closeBookCall} />}
    </ModalContext.Provider>
  );
}
