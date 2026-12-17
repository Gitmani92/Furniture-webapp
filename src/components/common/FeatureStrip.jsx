import { FiAward, FiCheckCircle, FiHeadphones, FiTruck } from 'react-icons/fi';

const ITEMS = [
  { title: 'High Quality', subtitle: 'Crafted from top materials', Icon: FiAward },
  { title: 'Warranty Protection', subtitle: 'Coverage included per piece', Icon: FiCheckCircle },
  { title: 'Free Shipping', subtitle: 'Order over $150', Icon: FiTruck },
  { title: '24 / 7 Support', subtitle: 'Dedicated support', Icon: FiHeadphones },
];

export function FeatureStrip() {
  return (
    <section className="w-full bg-[#FAF3EA] py-16">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-8 px-6 sm:grid-cols-2 lg:grid-cols-4">
        {ITEMS.map(({ title, subtitle, Icon }) => (
          <div key={title} className="flex items-center gap-3.5">
            <Icon className="h-12 w-12 shrink-0 text-[#242424]" />
            <div>
              <h3 className="text-lg font-semibold text-[#242424]">{title}</h3>
              <p className="text-sm text-[#666666]">{subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

