import { Users, Lightbulb, GraduationCap, Target, CheckCircle } from 'lucide-react';

const WhyUs = () => {
  const differentiators = [
    {
      icon: Users,
      title: 'Kelas Kecil, Maksimal 8 Siswa',
      description:
        'Bukan kelas 30 orang yang siswa cuma jadi penonton. Di sini setiap anak mendapat perhatian personal. Pengajar tahu kelemahan dan kekuatan setiap siswa.',
      color: 'primary',
    },
    {
      icon: Lightbulb,
      title: 'Fokus Pemahaman Konsep',
      description:
        'Kami tidak drilling soal tanpa penjelasan. Siswa belajar MENGAPA, bukan hanya BAGAIMANA. Pemahaman yang kuat bikin mereka bisa tackle soal apapun.',
      color: 'secondary',
    },
    {
      icon: GraduationCap,
      title: 'Pengajar Berpengalaman & Bersertifikat',
      description:
        'Semua pengajar minimal S1 dengan pengalaman mengajar minimal 3 tahun. Mereka tidak hanya pintar, tapi juga bisa menyampaikan dengan cara yang mudah dipahami.',
      color: 'accent',
    },
    {
      icon: Target,
      title: 'Garansi Naik Nilai',
      description:
        'Kami yakin dengan metode kami. Jika nilai anak tidak naik setelah satu semester regular, semester berikutnya GRATIS.',
      color: 'primary',
    },
  ];

  const colorMap = {
    primary: {
      bg: 'bg-primary-100',
      icon: 'text-primary-600',
      border: 'border-primary-200',
      hover: 'hover:border-primary-400',
    },
    secondary: {
      bg: 'bg-secondary-100',
      icon: 'text-secondary-600',
      border: 'border-secondary-200',
      hover: 'hover:border-secondary-400',
    },
    accent: {
      bg: 'bg-accent-100',
      icon: 'text-accent-600',
      border: 'border-accent-200',
      hover: 'hover:border-accent-400',
    },
  };

  return (
    <section id="why-us" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Keunggulan Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Kenapa Memilih <span className="text-primary-600">Cerdas Pintar</span>?
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Pendekatan yang terbukti berhasil selama 15 tahun
          </p>
        </div>

        {/* Differentiators Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {differentiators.map((item, index) => {
            const colors = colorMap[item.color];
            return (
              <div
                key={index}
                className={`group bg-white rounded-2xl p-8 border-2 ${colors.border} ${colors.hover} transition-all duration-300 hover:shadow-xl`}
              >
                <div className="flex items-start gap-6">
                  <div className={`flex-shrink-0 w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                    <item.icon className={`w-8 h-8 ${colors.icon}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-800 mb-3 font-[Nunito]">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-6 bg-slate-50 rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-500" />
              <span className="text-slate-700 font-medium">15 Tahun Pengalaman</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-500" />
              <span className="text-slate-700 font-medium">5000+ Siswa Sukses</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5 text-accent-500" />
              <span className="text-slate-700 font-medium">3 Cabang di Jakarta</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUs;
