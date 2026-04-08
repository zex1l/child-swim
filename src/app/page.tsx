import { Button } from '@/shared/ui/button';
import { Benefits } from '@/widgets/benefits';
import { Hero } from '@/widgets/hero';
import { Instructors } from '@/widgets/instructors';
import { Price } from '@/widgets/price';
import { Programs } from '@/widgets/programs';
import Image from 'next/image';

export default function Home() {
  return (
    <div className='flex-1'>
      <Hero/>
      <Benefits/>
      <Programs/>
      <Instructors/>
      <Price/>
    </div>
  );
}
