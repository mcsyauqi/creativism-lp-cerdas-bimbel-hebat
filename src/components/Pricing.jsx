import { Clock, Check, Gift, BookOpen, FileText, MessageCircle, BarChart } from 'lucide-react';

const Pricing = () => {
  const schedules = {
    weekday: [
      { time: '14:00 - 15:30', label: 'Sesi 1' },
      { time: '16:00 - 17:30', label: 'Sesi 2' },
      { time: '18:00 - 19:30', label: 'Sesi 3' },
    ],
    weekend: [
      { time: '08:00 - 09:30', label: 'Sabtu & Minggu' },
      { time: '10:00 - 11:30', label: 'Sabtu & Minggu' },
      { time: '13:00 - 14:30', label: 'Sabtu saja' },
    ],
  };

  const pricingPlans = [
    {
      level: 'SD',
      color: 'primary',
      plans: [
        { name: 'Regular (2x/week)', price: 'Rp 500.000', period: '/bulan' },
        { name: 'Intensif (3x/week)', price: 'Rp 700.000', period: '/bulan' },
      ],
      private: { price: 'Rp 150.000', period: '/sesi' },
    },
    {
      level: 'SMP',
      color: 'secondary',
      popular: true,
      plans: [
        { name: 'Regular (2x/week)', price: 'Rp 650.000', period: '/bulan' },
        { name: 'Intensif (3x/week)', price: 'Rp 900.000', period: '/bulan' },
      ],
      private: { price: 'Rp 175.000', period: '/sesi' },
    },
    {
      level: 'SMA',
      color: 'accent',
      plans: [
        { name: 'Regular (2x/week)', price: 'Rp 800.000', period: '/bulan' },
        { name: 'Intensif (3x/week)', price: 'Rp 1.100.000', period: '/bulan' },
      ],
      private: { price: 'Rp 200.000', period: '/sesi' },
    },
  ];

  const includes = [
    { icon: BookOpen, text: 'Modul dan worksheet' },
    { icon: FileText, text: 'Try out berkala' },
    { icon: BarChart, text: 'Report card bulanan untuk orang tua' },
    { icon: MessageCircle, text: 'Akses group chat untuk tanya PR' },
  ];

  const discounts = [
    { title: 'Daftar 2 Anak', discount: '10% OFF', description: 'Diskon untuk kakak-adik' },
    { title: 'Bayar per Semester', discount: '1 BULAN GRATIS', description: 'Hemat lebih banyak' },
    { title: 'Early Bird', discount: '15% OFF', description: 'Daftar sebelum tahun ajaran' },
  ];

  const colorMap = {
    primary: {
      bg: 'bg-primary-600',
      bgLight: 'bg-primary-50',
      text: 'text-primary-600',
      border: 'border-primary-200',
      badge: 'bg-primary-100 text-primary-700',
    },
    secondary: {
      bg: 'bg-secondary-500',
      bgLight: 'bg-secondary-50',
      text: 'text-secondary-600',
      border: 'border-secondary-200',
      badge: 'bg-secondary-100 text-secondary-700',
    },
    accent: {
      bg: 'bg-accent-500',
      bgLight: 'bg-accent-50',
      text: 'text-accent-600',
      border: 'border-accent-200',
      badge: 'bg-accent-100 text-accent-700',
    },
  };

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Jadwal & Biaya
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Jadwal & <span className="text-primary-600">Biaya</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Fleksibel sesuai kebutuhan
          </p>
        </div>

        {/* Schedule Section */}
        <div className="mb-16">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Weekday */}
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 font-[Nunito]">Senin - Jumat</h3>
              </div>
              <div className="space-y-3">
                {schedules.weekday.map((session, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-white rounded-lg px-4 py-3"
                  >
                    <span className="text-slate-500 text-sm">{session.label}</span>
                    <span className="font-semibold text-slate-800">{session.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekend */}
            <div className="bg-slate-50 rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-secondary-100 rounded-xl flex items-center justify-center">
                  <Clock className="w-6 h-6 text-secondary-600" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 font-[Nunito]">Sabtu & Minggu</h3>
              </div>
              <div className="space-y-3">
                {schedules.weekend.map((session, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between bg-white rounded-lg px-4 py-3"
                  >
                    <span className="text-slate-500 text-sm">{session.label}</span>
                    <span className="font-semibold text-slate-800">{session.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <p className="text-center text-slate-500 mt-6 text-sm">
            * Pilih jadwal yang cocok saat pendaftaran. Bisa adjust di awal bulan berikutnya.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {pricingPlans.map((plan, index) => {
            const colors = colorMap[plan.color];
            return (
              <div
                key={index}
                className={`relative bg-white rounded-2xl border-2 ${colors.border} overflow-hidden ${
                  plan.popular ? 'shadow-xl scale-105 md:scale-110 z-10' : 'shadow-sm'
                }`}
              >
                {plan.popular && (
                  <div className={`${colors.bg} text-white text-center py-2 text-sm font-semibold`}>
                    Paling Populer
                  </div>
                )}
                <div className="p-8">
                  <div className="text-center mb-6">
                    <span className={`inline-block px-4 py-1 ${colors.badge} rounded-full text-lg font-bold mb-2`}>
                      {plan.level}
                    </span>
                  </div>

                  {/* Regular Plans */}
                  <div className="space-y-4 mb-6">
                    {plan.plans.map((p, idx) => (
                      <div key={idx} className={`${colors.bgLight} rounded-xl p-4`}>
                        <p className="text-sm text-slate-600 mb-1">{p.name}</p>
                        <p className={`text-2xl font-bold ${colors.text}`}>
                          {p.price}
                          <span className="text-sm font-normal text-slate-500">{p.period}</span>
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Private Option */}
                  <div className="border-t border-slate-100 pt-4">
                    <p className="text-sm text-slate-500 mb-2">Private (1-on-1):</p>
                    <p className={`text-xl font-bold ${colors.text}`}>
                      {plan.private.price}
                      <span className="text-sm font-normal text-slate-500">{plan.private.period}</span>
                    </p>
                  </div>

                  {/* CTA */}
                  <a
                    href="#trial"
                    className={`block text-center mt-6 ${colors.bg} text-white px-6 py-3 rounded-xl font-semibold hover:opacity-90 transition-opacity`}
                  >
                    Pilih Program
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* What's Included */}
        <div className="bg-slate-50 rounded-2xl p-8 mb-12">
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center font-[Nunito]">
            Sudah Termasuk:
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {includes.map((item, index) => (
              <div key={index} className="flex items-center gap-3 bg-white rounded-lg px-4 py-3">
                <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-accent-600" />
                </div>
                <span className="text-slate-700 font-medium text-sm">{item.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Discounts */}
        <div>
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center font-[Nunito] flex items-center justify-center gap-2">
            <Gift className="w-6 h-6 text-secondary-500" />
            Promo & Diskon
          </h3>
          <div className="grid sm:grid-cols-3 gap-6">
            {discounts.map((discount, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-secondary-50 to-secondary-100 rounded-xl p-6 text-center border border-secondary-200"
              >
                <p className="text-secondary-600 font-medium mb-2">{discount.title}</p>
                <p className="text-2xl font-bold text-secondary-700 mb-1">{discount.discount}</p>
                <p className="text-sm text-slate-500">{discount.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
