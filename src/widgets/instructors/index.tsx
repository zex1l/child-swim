import { Heading } from '@/shared/ui/heading';
import { Layout } from '../layout';

const instructors = [
  {
    name: 'Карина Филиппова',
    position: 'Тренер по детскому плаванию',
    experience: 'Стаж 5 лет',
    description:
      'Мастер спорта по плаванию. Обучает технике всех стилей плавания детей от 3 до 8 лет.',
    img: 'https://images.unsplash.com/photo-1528803030572-cf341cadda3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBzd2ltbWluZyUyMGluc3RydWN0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1NTg0Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
  {
    name: 'Карина Филиппова',
    position: 'Тренер по детскому плаванию',
    experience: 'Стаж 5 лет',
    description:
      'Мастер спорта по плаванию. Обучает технике всех стилей плавания детей от 3 до 8 лет.',
    img: 'https://images.unsplash.com/photo-1528803030572-cf341cadda3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBzd2ltbWluZyUyMGluc3RydWN0b3IlMjBwcm9mZXNzaW9uYWx8ZW58MXx8fHwxNzc1NTg0Nzc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
  },
];

export const Instructors = () => {
  return (
    <div className="py-20">
      <Layout>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <Heading text="Наши инструкторы" />
            <p className="text-lg text-[#5A8A9B]">
              Профессионалы с опытом работы с детьми и любовью к своему делу
            </p>
          </div>
          <div className='grid grid-cols-1 gap-6 lg:grid-cols-2'>
            {instructors.map((instructor, index) => (
              <div key={index} className='shadow-lg rounded-3xl rounded-t-2xl'>
                <div className='relative pt-[56%] bg-turquoise/40 rounded-t-3xl'>
                  <img className='rounded-t-3xl' src={instructor.img} alt={instructor.name} />
                </div>
                <div className='flex flex-col p-5 gap-4'>
                  <div className='flex flex-col gap-2'>
                      <Heading text={instructor.name} type='h3'/>
                      <p className='text-base text-[#4db8c8]'>{instructor.position}</p>
                      <p className='text-sm text-[#5a8a9b]'>{instructor.experience}</p>
                  </div>
                  <p className='text-base text-[#5a8a9b]'>{instructor.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Layout>
    </div>
  );
};
