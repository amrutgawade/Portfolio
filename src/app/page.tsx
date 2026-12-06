import { Capabilities } from '../components/Capabilities';
import { Contact } from '../components/Contact';
import { Experience } from '../components/Experience';
import { Hero } from '../components/Hero';
import { Work } from '../components/Work';

export default function Home() {
  return (
    <>
      <Hero />
      <Capabilities />
      <Work />
      <Experience />
      <Contact />
    </>
  );
}
