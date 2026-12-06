import type { ReactNode } from 'react';
import { Curtain } from '../components/Chrome';

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      <Curtain />
      {children}
    </>
  );
}
