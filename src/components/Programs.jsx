import { useState } from 'react';
import { BookOpen, School, GraduationCap, Clock, Users, CheckCircle, ArrowRight, Sparkles } from 'lucide-react';

const Programs = () => {
  const [activeTab, setActiveTab] = useState('sd');

  const programs = {
    sd: {
      title: 'Program SD (Kelas 1-6)',
      icon: BookOpen,
      color: 'primary',
      subjects: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'IPA'],
      focus: [
        'Membaca, menulis, berhitung dasar (kelas 1-3)',
        'Penguatan konsep dan logika (kelas 4-6)',
        'Persiapan masuk SMP favorit (kelas 6)',
      ],
      schedule: '2-3x per minggu, 90 menit per sesi',
      classSize: 'Max 8 siswa',
      price: 'Mulai Rp 500.000/bulan',
    },
    smp: {
      title: 'Program SMP (Kelas 7-9)',
      icon: School,
      color: 'secondary',
      subjects: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'IPA', 'IPS'],
      focus: [
        'Penguatan materi sekolah',
        'Persiapan UTS dan UAS',
        'Program intensif UN (kelas 9)',
        'Persiapan masuk SMA favorit',
      ],
      schedule: '2-3x per minggu, 120 menit per sesi',
      classSize: 'Max 8 siswa',
      price: 'Mulai Rp 650.000/bulan',
    },
    sma: {
      title: 'Program SMA (Kelas 10-12)',
      icon: GraduationCap,
      color: 'accent',
      subjects: {
        ipa: ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Bahasa Inggris'],
        ips: ['Matematika', 'Ekonomi', 'Geografi', 'Sosiologi', 'Bahasa Inggris'],
      },
      tracks: ['IPA', 'IPS'],
      focus: [
        'Penguatan materi kelas',
        'Persiapan UTS, UAS, USBN',
        'Program intensif UTBK-SNBT (kelas 12)',
        'Persiapan ujian masuk PTN dan PTS favorit',
      ],
      schedule: '3x per minggu, 120 menit per sesi',
      classSize: 'Max 8 siswa',
      price: 'Mulai Rp 800.000/bulan',
    },
  };

  const specialPrograms = [
    {
      title: 'Intensif UTBK-SNBT',
      description: '3 bulan sebelum ujian',
      icon: '🎯',
    },
    {
      title: 'Persiapan Masuk SMP/SMA Favorit',
      description: 'Program khusus seleksi',
      icon: '🏆',
    },
    {
      title: 'Private One-on-One',
      description: 'Untuk kebutuhan khusus',
      icon: '👨‍🏫',
    },
    {
      title: 'Remedial Program',
      description: 'Untuk siswa yang butuh catch up',
      icon: '📈',
    },
  ];

  const colorMap = {
    primary: {
      bg: 'bg-primary-600',
      bgLight: 'bg-primary-50',
      bgMedium: 'bg-primary-100',
      text: 'text-primary-600',
      border: 'border-primary-600',
      tab: 'bg-primary-600 text-white',
      tabInactive: 'text-primary-600 hover:bg-primary-50',
    },
    secondary: {
      bg: 'bg-secondary-500',
      bgLight: 'bg-secondary-50',
      bgMedium: 'bg-secondary-100',
      text: 'text-secondary-600',
      border: 'border-secondary-500',
      tab: 'bg-secondary-500 text-white',
      tabInactive: 'text-secondary-600 hover:bg-secondary-50',
    },
    accent: {
      bg: 'bg-accent-500',
      bgLight: 'bg-accent-50',
      bgMedium: 'bg-accent-100',
      text: 'text-accent-600',
      border: 'border-accent-500',
      tab: 'bg-accent-500 text-white',
      tabInactive: 'text-accent-600 hover:bg-accent-50',
    },
  };

  const tabs = [
    { id: 'sd', label: 'SD', icon: BookOpen },
    { id: 'smp', label: 'SMP', icon: School },
    { id: 'sma', label: 'SMA', icon: GraduationCap },
  ];

  const currentProgram = programs[activeTab];
  const colors = colorMap[currentProgram.color];

  return (
    <section id="programs" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Program Bimbingan
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Program <span className="text-primary-600">Bimbingan</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Pilih program sesuai jenjang dan kebutuhan
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white rounded-xl p-2 shadow-sm">
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              const tabColors = colorMap[programs[tab.id].color];
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
                    isActive ? tabColors.tab : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Program Content */}
        <div className={`bg-white rounded-3xl shadow-xl overflow-hidden border-t-4 ${colors.border}`}>
          <div className="p-8 md:p-12">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Left Column */}
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 ${colors.bgMedium} rounded-2xl flex items-center justify-center`}>
                    <currentProgram.icon className={`w-7 h-7 ${colors.text}`} />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-800 font-[Nunito]">
                    {currentProgram.title}
                  </h3>
                </div>

                {/* Subjects */}
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-slate-700 mb-3">Mata Pelajaran:</h4>
                  {activeTab === 'sma' ? (
                    <div className="space-y-4">
                      <div>
                        <span className="text-sm font-medium text-slate-500 mb-2 block">IPA:</span>
                        <div className="flex flex-wrap gap-2">
                          {currentProgram.subjects.ipa.map((subject, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1 ${colors.bgLight} ${colors.text} rounded-full text-sm font-medium`}
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <span className="text-sm font-medium text-slate-500 mb-2 block">IPS:</span>
                        <div className="flex flex-wrap gap-2">
                          {currentProgram.subjects.ips.map((subject, idx) => (
                            <span
                              key={idx}
                              className={`px-3 py-1 ${colors.bgLight} ${colors.text} rounded-full text-sm font-medium`}
                            >
                              {subject}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap gap-2">
                      {currentProgram.subjects.map((subject, idx) => (
                        <span
                          key={idx}
                          className={`px-3 py-1 ${colors.bgLight} ${colors.text} rounded-full text-sm font-medium`}
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Focus Areas */}
                <div>
                  <h4 className="text-lg font-semibold text-slate-700 mb-3">Fokus Program:</h4>
                  <ul className="space-y-3">
                    {currentProgram.focus.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3">
                        <CheckCircle className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                        <span className="text-slate-600">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column */}
              <div className={`${colors.bgLight} rounded-2xl p-8`}>
                <div className="space-y-6">
                  {/* Schedule */}
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${colors.bgMedium} rounded-xl flex items-center justify-center`}>
                      <Clock className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Jadwal</p>
                      <p className="font-semibold text-slate-800">{currentProgram.schedule}</p>
                    </div>
                  </div>

                  {/* Class Size */}
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 ${colors.bgMedium} rounded-xl flex items-center justify-center`}>
                      <Users className={`w-6 h-6 ${colors.text}`} />
                    </div>
                    <div>
                      <p className="text-sm text-slate-500 mb-1">Ukuran Kelas</p>
                      <p className="font-semibold text-slate-800">{currentProgram.classSize}</p>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="pt-6 border-t border-slate-200">
                    <p className="text-sm text-slate-500 mb-2">Biaya</p>
                    <p className={`text-3xl font-bold ${colors.text} font-[Nunito]`}>{currentProgram.price}</p>
                  </div>

                  {/* CTA */}
                  <a
                    href="#trial"
                    className={`block text-center ${colors.bg} text-white px-6 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity`}
                  >
                    Daftar Trial Gratis
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Special Programs */}
        <div className="mt-16">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-slate-800 font-[Nunito] flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-secondary-500" />
              Program Khusus
            </h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {specialPrograms.map((program, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-6 text-center hover:shadow-lg transition-shadow border border-slate-100"
              >
                <span className="text-4xl mb-4 block">{program.icon}</span>
                <h4 className="font-bold text-slate-800 mb-2">{program.title}</h4>
                <p className="text-sm text-slate-500">{program.description}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <a
              href="#trial"
              className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
            >
              Konsultasi Program yang Tepat
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Programs;
