import { Thermometer, LifeBuoy, Shield } from "lucide-react";
import { Layout } from "../layout";
import { Heading } from "@/shared/ui/heading";

  const benefits = [
    {
      icon: Thermometer,
      title: 'Теплая вода 32–34°C',
      description: 'Комфортная температура для малышей — никакого переохлаждения, только удовольствие',
      color: 'text-[#FF7B7B]',
      bgColor: 'bg-[#FFE8E8]'
    },
    {
      icon: LifeBuoy,
      title: 'Обучение через игру',
      description: 'От рефлексов новорожденных до техники кроля — в игровой форме, без стресса',
      color: 'text-[#4DB8C8]',
      bgColor: 'bg-[#E8F4F8]'
    },
    {
      icon: Shield,
      title: 'Максимальная безопасность',
      description: 'Озоновая очистка воды без хлорки, бортики с мягким покрытием, контроль качества',
      color: 'text-[#FFD4B3]',
      bgColor: 'bg-[#FFF5ED]'
    }
  ];

export const Benefits = () => {
  return <div className="bg-sand h-full py-20">
    <Layout>
      <div className="flex flex-col gap-7">
        <div className="flex flex-col gap-2 items-center">
            <Heading className="text-balance" text="Почему родители выбирают Нас"/>
            <p className="text-lg text-[#5A8A9B]">Мы создали идеальные условия для первого знакомства малыша с водой</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
            return (
              <div 
                key={index}
                className="bg-white p-8 rounded-[40px] shadow-lg hover:shadow-xl transition-all hover:-translate-y-2 duration-300"
              >
                <div className={`${benefit.bgColor} w-16 h-16 rounded-full flex items-center justify-center mb-6`}>
                  <Icon className={`w-8 h-8 ${benefit.color}`} />
                </div>
                <h3 className="text-xl font-bold text-dark-teal mb-3">
                  {benefit.title}
                </h3>
                <p className="text-[#5A8A9B] leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  </div>;
};