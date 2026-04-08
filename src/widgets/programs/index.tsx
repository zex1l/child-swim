import { Heading } from '@/shared/ui/heading';
import { Layout } from '../layout';
import { Baby, Smile } from 'lucide-react';
import { cn } from '@/shared/lib/utils';
import Image from 'next/image';

const programs = [
  {
    title: 'Груднички (2 месяца – 2 года)',
    text: 'Развитие врожденных рефлексов, раннее закаливание, укрепление мышц и снятие тонуса. Занятия проходят с родителями в воде.',
    icon: Baby,
    img: 'https://images.unsplash.com/photo-1726800753985-d9cdbaa97265?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmZhbnQlMjBzd2ltbWluZyUyMGxlc3NvbiUyMHdhdGVyfGVufDF8fHx8MTc3NTU4NDc3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'text-[#FF7B7B]',
    bgColor: 'bg-[#FFE8E8]',
  },
  {
    title: 'Детки (3 года – 8 лет)',
    text: 'Обучение стилям плавания, правильному дыханию, дисциплине. Веселые эстафеты, игры в воде и первые спортивные достижения.',
    icon: Smile,
    img: 'https://images.unsplash.com/flagged/photo-1578467992042-7e2e9650cfbb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlsZCUyMHN3aW1taW5nJTIwcG9vbCUyMGZ1bnxlbnwxfHx8fDE3NzU1ODQ3NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    color: 'text-[#4DB8C8]',
    bgColor: 'bg-[#E8F4F8]',
  },
];

export const Programs = () => {
  return (
    <div className="py-20">
      <Layout>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2 items-center">
            <Heading
              className="text-balance"
              text="Программы для каждого возраста"
            />
            <p className="text-lg text-[#5A8A9B]">
              Индивидуальный подход к каждой возрастной группе
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2  gap-8">
            {programs.map((program, index) => {
              const Icon = program.icon;

              return (
                <div key={index} className='shadow-lg rounded-3xl'>
                  <div className="relative pt-[56%] bg-coral/40 rounded-t-3xl">
                    <img
                      src={program.img}
                      alt={program.title}
                      
                      className="object-cover absolute inset-0 w-full h-full rounded-t-3xl"
                    />
                  </div>
                  <div className="p-10 flex flex-col gap-3">
                    <div
                      className={cn(
                        'w-14 h-14 rounded-full flex items-center justify-center',
                        program.bgColor,
                      )}
                    >
                      <Icon className={cn('w-8 h-8 ', program.color)} />
                    </div>
                    <Heading text={program.title} type="h3" />
                    <p className="text-[#5A8A9B] text-sm">{program.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Layout>
    </div>
  );
};
