import { Tag } from '@/shared/ui/tag';
import { Award, LifeBuoy, Thermometer } from 'lucide-react';
import { Layout } from '../layout';
import { Button } from '@/shared/ui/button';
import { Heading } from '@/shared/ui/heading';

const data = [
  {
    icon: <Thermometer className="w-5 h-5 text-coral" />,
    text: '32°C комфорта',
  },
  {
    icon: <Award className="w-5 h-5 text-peach" />,
    text: 'Опыт 5+ лет',
  },
  {
    icon: <LifeBuoy className="w-5 h-5 text-turquoise" />,
    text: 'Индивидуально',
  },
];

export const Hero = () => {
  return (
    <div className="bg-sand h-full py-20 ">
      <Layout>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 w-full">
          <div className="flex flex-col gap-10">
            <div className='flex flex-col gap-6'>
              <Heading className="text-balance" text=' Бассейн для детей от 2 месяцев до 8 лет' type='h1'/>
              <p className="text-[#5A8A9B] text-[18px]">
                Индивидуальный подход, теплая вода 32–34°C, сертифицированные
                инструкторы по грудничковому и детскому плаванию
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {data.map((item) => (
                  <Tag>
                    {item.icon}
                    <span className="text-sm text-dark-teal font-medium">
                      {item.text}
                    </span>
                  </Tag>
                ))}
              </div>
            </div>
            <div className='flex flex-col w-full gap-4 lg:flex-row '>
              <Button variant={'outline'} className='w-full lg:w-auto'>Узнать цены</Button>
              <Button variant={'destructive'} className='w-full lg:w-auto'>Посмотреть услуги</Button>
            </div>
          </div>
          <div className="relative bg-dark-teal w-full rounded-3xl overflow-hidden min-h-100">
            <img
              src="https://images.unsplash.com/photo-1594802891000-821590ef3313?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWJ5JTIwc3dpbW1pbmclMjBwb29sJTIwbW90aGVyJTIwaGFwcHl8ZW58MXx8fHwxNzc1NTg0NzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="hero"
              className="w-full h-full object-cover rounded-3xl absolute inset-0"
            />
          </div>
        </div>
      </Layout>
    </div>
  );
};
