import { TrendingUp, GraduationCap, Trophy, Star, Quote, ArrowRight } from 'lucide-react';

const Results = () => {
  const stats = [
    {
      value: '95%',
      label: 'Siswa naik nilai setelah 1 semester',
      icon: TrendingUp,
      color: 'primary',
    },
    {
      value: '87%',
      label: 'Siswa lulus SNBT tahun 2023',
      icon: GraduationCap,
      color: 'accent',
    },
    {
      value: '500+',
      label: 'Alumni diterima di PTN favorit',
      icon: Trophy,
      color: 'secondary',
    },
    {
      value: '4.8/5',
      label: 'Rating dari orang tua',
      icon: Star,
      color: 'primary',
    },
  ];

  const successStories = [
    {
      name: 'Andi',
      year: 'Alumni 2023',
      school: 'SMAN 8 Jakarta',
      before: 'Nilai matematika 65',
      after: 'Nilai matematika 90, diterima di Teknik Sipil UI',
      quote:
        'Pak Hendro bikin matematika jadi nggak menakutkan. Cara ngajarnya beda, jadi paham konsepnya bukan cuma hafal rumus.',
      color: 'primary',
    },
    {
      name: 'Sinta',
      year: 'Alumni 2023',
      school: 'SMPN 115 Jakarta',
      before: 'Ranking 30 di kelas',
      after: 'Ranking 5, diterima di SMA 3 Jakarta',
      quote:
        'Di Cerdas Pintar, guru-gurunya sabar banget. Kalau belum paham, dijelasin ulang sampai ngerti.',
      color: 'secondary',
    },
  ];

  const parentTestimonial = {
    quote:
      'Anak saya yang tadinya males belajar, sekarang malah semangat ke bimbel. Katanya gurunya asik dan teman-temannya juga seru. Nilai naik, attitude juga berubah positif.',
    name: 'Ibu Dewi',
    role: 'Orang tua siswa SMP',
  };

  const colorMap = {
    primary: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
      gradient: 'from-primary-500 to-primary-600',
    },
    secondary: {
      bg: 'bg-secondary-100',
      text: 'text-secondary-600',
      gradient: 'from-secondary-400 to-secondary-500',
    },
    accent: {
      bg: 'bg-accent-100',
      text: 'text-accent-600',
      gradient: 'from-accent-400 to-accent-500',
    },
  };

  const getInitials = (name) => name.charAt(0).toUpperCase();

  return (
    <section id="results" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Hasil & Testimoni
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Hasil yang <span className="text-primary-600">Berbicara</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Track record 15 tahun yang membanggakan
          </p>
        </div>

        {/* Stats Dashboard */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => {
            const colors = colorMap[stat.color];
            return (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-50 to-white rounded-2xl p-6 border border-slate-100 hover:shadow-lg transition-shadow text-center"
              >
                <div className={`inline-flex items-center justify-center w-14 h-14 ${colors.bg} rounded-2xl mb-4`}>
                  <stat.icon className={`w-7 h-7 ${colors.text}`} />
                </div>
                <p className={`text-4xl font-bold ${colors.text} mb-2 font-[Nunito]`}>{stat.value}</p>
                <p className="text-slate-600 text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Success Stories */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {successStories.map((story, index) => {
            const colors = colorMap[story.color];
            return (
              <div
                key={index}
                className="bg-slate-50 rounded-2xl p-8 relative overflow-hidden"
              >
                {/* Decorative */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${colors.gradient} opacity-10 rounded-bl-full`}></div>

                <div className="relative">
                  {/* Header */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${colors.gradient} rounded-full flex items-center justify-center`}>
                      <span className="text-2xl font-bold text-white">{getInitials(story.name)}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-800 font-[Nunito]">{story.name}</h3>
                      <p className="text-slate-500 text-sm">{story.year}</p>
                      <p className={`${colors.text} text-sm font-medium`}>{story.school}</p>
                    </div>
                  </div>

                  {/* Before/After */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex-1 bg-white rounded-xl p-4">
                      <p className="text-xs text-slate-400 uppercase tracking-wide mb-1">Sebelum</p>
                      <p className="text-slate-600 font-medium">{story.before}</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-300 flex-shrink-0" />
                    <div className="flex-1 bg-accent-50 rounded-xl p-4">
                      <p className="text-xs text-accent-500 uppercase tracking-wide mb-1">Sesudah</p>
                      <p className="text-accent-700 font-medium">{story.after}</p>
                    </div>
                  </div>

                  {/* Quote */}
                  <div className="flex items-start gap-3">
                    <Quote className="w-8 h-8 text-slate-200 flex-shrink-0" />
                    <p className="text-slate-600 italic leading-relaxed">{story.quote}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Parent Testimonial */}
        <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"></div>

          <div className="relative max-w-3xl mx-auto text-center">
            <Quote className="w-12 h-12 text-white/30 mx-auto mb-6" />
            <p className="text-xl md:text-2xl leading-relaxed mb-8 font-medium">
              "{parentTestimonial.quote}"
            </p>
            <div>
              <p className="font-bold text-lg">{parentTestimonial.name}</p>
              <p className="text-primary-200">{parentTestimonial.role}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;
