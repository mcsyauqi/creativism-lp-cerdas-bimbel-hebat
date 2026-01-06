import { Calendar, MessageCircle, Award, Users, BadgeCheck } from 'lucide-react';

const CTA = () => {
  const trustPoints = [
    { icon: Award, text: '15 tahun pengalaman' },
    { icon: Users, text: '5,000+ siswa sukses' },
    { icon: BadgeCheck, text: 'Garansi naik nilai' },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 font-[Nunito]">
          Siap Meningkatkan Prestasi Anak Anda?
        </h2>
        <p className="text-xl text-primary-100 mb-10 max-w-2xl mx-auto">
          Mulai perjalanan belajar yang lebih efektif dengan Cerdas Pintar
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <a
            href="#trial"
            className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-primary-600 px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-xl"
          >
            <Calendar className="w-5 h-5" />
            Daftar Trial Gratis Sekarang
          </a>
          <a
            href="https://wa.me/62812CERDAS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-transparent hover:bg-white/10 text-white border-2 border-white/30 hover:border-white px-8 py-4 rounded-xl font-bold text-lg transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Hubungi Kami
          </a>
        </div>

        {/* WhatsApp number */}
        <div className="mb-10">
          <p className="text-primary-200 mb-2">Chat langsung via WhatsApp</p>
          <a
            href="https://wa.me/62812CERDAS"
            target="_blank"
            rel="noopener noreferrer"
            className="text-2xl font-bold text-white hover:text-secondary-300 transition-colors"
          >
            0812-CERDAS
          </a>
        </div>

        {/* Trust Points */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          {trustPoints.map((point, index) => (
            <div key={index} className="flex items-center gap-2">
              <point.icon className="w-5 h-5 text-secondary-300" />
              <span className="text-primary-100 font-medium">{point.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTA;
