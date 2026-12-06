import { About } from '../components/About';
import { Contact } from '../components/Contact';
import { Craft } from '../components/Craft';
import { Hero } from '../components/Hero';
import { Journey } from '../components/Journey';
import { Work } from '../components/Work';

export default function Home() {
  return (
    <>
      <Hero />
      <Work />
      <About />
      <Craft />
      <Journey />
      <Contact />
    </>
  );
}
