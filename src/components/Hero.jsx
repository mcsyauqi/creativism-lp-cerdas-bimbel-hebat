import { Calendar, ChevronRight, Users, Award, BadgeCheck, BookOpen, GraduationCap, School } from 'lucide-react';

const Hero = () => {
  const trustBadges = [
    { icon: Users, text: 'Kelas Kecil (max 8 siswa)' },
    { icon: Award, text: 'Pengajar Berpengalaman' },
    { icon: BadgeCheck, text: 'Garansi Naik Nilai' },
  ];

  const levelTabs = [
    { id: 'sd', label: 'SD', icon: BookOpen },
    { id: 'smp', label: 'SMP', icon: School },
    { id: 'sma', label: 'SMA', icon: GraduationCap },
  ];

  return (
    <section className="relative min-h-screen gradient-hero pt-24 pb-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-secondary-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-20 left-1/2 w-72 h-72 bg-accent-200 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center lg:text-left">
            {/* Trust Badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm mb-6">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
              </span>
              <span className="text-sm font-medium text-slate-700">
                Trusted by <span className="text-primary-600 font-bold">5,000+</span> Siswa |
                <span className="text-primary-600 font-bold"> 15</span> Tahun Pengalaman |
                <span className="text-accent-600 font-bold"> 95%</span> Naik Kelas
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-800 mb-6 leading-tight font-[Nunito]">
              Bangun Fondasi Belajar yang{' '}
              <span className="text-primary-600">Kuat</span> untuk Masa Depan{' '}
              <span className="text-secondary-500">Cemerlang</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0">
              Bimbingan belajar yang fokus pada <strong>pemahaman konsep</strong>, bukan sekadar hafalan.
              Dengan kelas kecil dan pengajar berpengalaman, kami bantu anak Anda tidak hanya lulus ujian,
              tapi benar-benar <strong>menguasai materi</strong>.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <a
                href="#trial"
                className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all hover:shadow-lg hover:shadow-primary-500/30 animate-pulse-glow"
              >
                <Calendar className="w-5 h-5" />
                Daftar Trial Gratis
              </a>
              <a
                href="#programs"
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-700 px-8 py-4 rounded-xl font-bold text-lg border-2 border-slate-200 hover:border-primary-300 transition-all"
              >
                Lihat Program Kami
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>

            {/* Trust Elements */}
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {trustBadges.map((badge, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 bg-white/60 backdrop-blur-sm px-4 py-2 rounded-lg"
                >
                  <badge.icon className="w-5 h-5 text-primary-600" />
                  <span className="text-sm font-medium text-slate-700">{badge.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Illustration */}
          <div className="relative">
            <div className="relative bg-white rounded-3xl shadow-2xl p-8 overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-primary-100 rounded-bl-full"></div>
              <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary-100 rounded-tr-full"></div>

              {/* Main illustration area */}
              <div className="relative z-10">
                <div className="aspect-[4/3] bg-gradient-to-br from-primary-50 to-accent-50 rounded-2xl flex items-center justify-center">
                  {/* Illustration placeholder with educational elements */}
                  <div className="text-center p-8">
                    <div className="flex justify-center gap-4 mb-6">
                      {levelTabs.map((tab) => (
                        <div
                          key={tab.id}
                          className="w-16 h-16 bg-white rounded-xl shadow-lg flex items-center justify-center hover:shadow-xl transition-shadow cursor-pointer"
                        >
                          <tab.icon className="w-8 h-8 text-primary-600" />
                        </div>
                      ))}
                    </div>
                    <div className="flex justify-center mb-4">
                      <div className="w-32 h-32 bg-primary-500 rounded-full flex items-center justify-center">
                        <GraduationCap className="w-16 h-16 text-white" />
                      </div>
                    </div>
                    <div className="flex justify-center gap-2">
                      <span className="px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-sm font-medium">Matematika</span>
                      <span className="px-3 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm font-medium">Fisika</span>
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-medium">Bahasa</span>
                    </div>
                  </div>
                </div>

                {/* Quick Navigation Tabs */}
                <div className="flex justify-center gap-2 mt-6">
                  {levelTabs.map((tab) => (
                    <a
                      key={tab.id}
                      href={`#program-${tab.id}`}
                      className="px-6 py-3 bg-slate-100 hover:bg-primary-100 text-slate-700 hover:text-primary-700 rounded-lg font-semibold transition-colors flex items-center gap-2"
                    >
                      <tab.icon className="w-4 h-4" />
                      {tab.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating stats cards */}
            <div className="absolute -left-4 top-1/4 bg-white rounded-xl shadow-lg p-4 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                  <BadgeCheck className="w-5 h-5 text-accent-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">95%</p>
                  <p className="text-xs text-slate-500">Naik Nilai</p>
                </div>
              </div>
            </div>

            <div className="absolute -right-4 bottom-1/4 bg-white rounded-xl shadow-lg p-4 animate-float" style={{ animationDelay: '1.5s' }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary-100 rounded-full flex items-center justify-center">
                  <Users className="w-5 h-5 text-secondary-600" />
                </div>
                <div>
                  <p className="font-bold text-slate-800">5000+</p>
                  <p className="text-xs text-slate-500">Siswa Sukses</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
