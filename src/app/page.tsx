'use client';

import Button from './components/common/ui/Button';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OnBoarding() {
  const router = useRouter();

  const [show, setShow] = useState(false);
  useEffect(() => {
    setTimeout(() => setShow(true), 100);
  }, []);
  return (
    <>
      <section className="flex h-screen w-full flex-col items-center py-10">
        <div className="mt-30 mb-10 flex flex-col items-center select-none">
          <Image
            src={'/RoutieLogo.svg'}
            alt="logo"
            width={260}
            height={40}
            className={`mb-4 w-[260px] transition-all duration-700 ease-out ${
              show ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          />
          <h1
            className={`text-2xl transition-all delay-300 duration-700 ease-out ${
              show ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
            }`}
          >
            <span className="font-medium text-[#7F7F7F]">매 순간을,</span>{' '}
            <span className="font-semibold text-[#FFB84C]">더 가치있게</span>
          </h1>
        </div>
        <div
          className={`mb-auto flex flex-col items-center justify-center transition-all delay-1000 duration-800 ease-out ${
            show ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'
          }`}
        >
          <Image
            src={'/onBoarding/image2.svg'}
            alt="image2"
            width={260}
            height={390}
          />
        </div>
        <Button onClick={() => router.push('/login')}>루티 시작하기</Button>
      </section>
    </>
  );
}
