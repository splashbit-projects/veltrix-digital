'use client';

import { cn } from '@/utils/cn';
import st from './footer.module.css';
import Link from 'next/link';

export const Footer = () => {
  return (
    <footer
      className={cn(
        st.footer,
        'flex h-[552px] items-end justify-center pb-[80px]',
      )}
    >
      <section className="flex gap-[60px]">
        <div className="flex flex-col text-lg text-white">
          <span className="font-bold">Registration Number:</span>
          <span>16114936</span>
        </div>
        <div className="flex flex-col text-lg text-white">
          <span className="font-bold">Registered Address:</span>
          <span>
            Silverstream House, Fitzroy Street, Fitzrovia, <br /> London, United
            Kingdom, W1T 6EB
          </span>
        </div>
        <div className="flex flex-col text-lg text-white">
          <span className="font-bold">Email:</span>
          <Link href="mailto:veltrix@brandedify.com">
            veltrix@brandedify.com
          </Link>
        </div>
      </section>
    </footer>
  );
};
