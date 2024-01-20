import React, { ReactNode } from 'react';
import Eclipse from '@/public/icons/Ellipse 64.svg';
import Image from 'next/image';
import { useRouter } from 'next/navigation'

interface Card {
  description: string;
  amount: number | undefined;
  buttonTxt: string;
  image: ReactNode;
  link: string;
}

const Card = ({ description, amount, buttonTxt, image, link }: Card) => {
  const router = useRouter();
  return (
    <div className='mt-4 w-full shadow-lg py-6 px-6 flex justify-between relative'>
      <div className='text-xl lg:text-2xl'>
        <div className='relative top-[-20px]'>
          <h2 className='text-primary font-bold'>{description}</h2>
          <p className='text-[#019642] font-desktopWeight mt-3'>{amount}</p>
          <button onClick={()=> router.push(link)} className='bg-primary w-28 md:w-36 h-10 rounded-xl text-white text-sm font-semibold mt-10'>
            {buttonTxt}
          </button>
        </div>
      </div>
      <div className='absolute top-12 right-3 md:top-0 md:right-6'>
        {/* Move the Eclipse image to the extreme right */}
        <Image
          src={Eclipse}
          alt='Fund Wallet Image'
          className='w-24 md:w-32 md:h-32 lg:w-36 lg:h-36'
        />
      </div>
      <div className='absolute top-12 md:top-4 lg:top-6 right-2 md:right-12'>
        <div className=''>{image}</div>
      </div>
    </div>
  );
};

export default Card;
