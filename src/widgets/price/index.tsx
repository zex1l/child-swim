import { Heading } from '@/shared/ui/heading';
import { Layout } from '../layout';
import { PriceBanner } from './ui/price-banner';
import { PriceTable } from './ui/price-table';

export const Price = () => {
  return (
    <div className="py-20">
      <Layout>
        <div className="flex flex-col gap-7">
          <div className="flex flex-col gap-2">
            <Heading text="Расписание и цены" />
            <p className="text-lg text-[#5A8A9B]">
              Выберите удобный формат занятий
            </p>
          </div>
          <PriceBanner/>

          <PriceTable/>
        </div>
      </Layout>
    </div>
  );
};
