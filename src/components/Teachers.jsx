import { GraduationCap, Award, Clock, Users, Quote } from 'lucide-react';

const Teachers = () => {
  const teachers = [
    {
      name: 'Pak Hendro, S.Pd.',
      subjects: 'Matematika SMP & SMA',
      education: 'S1 Matematika UI',
      experience: '12 tahun mengajar',
      specialty: 'Membuat matematika terasa mudah',
      quote: 'Tidak ada siswa yang bodoh matematika, hanya yang belum menemukan cara belajar yang tepat.',
      image: null,
      color: 'primary',
    },
    {
      name: 'Bu Ratna, S.Si.',
      subjects: 'Fisika & Kimia SMA',
      education: 'S1 Fisika ITB',
      experience: '8 tahun mengajar',
      achievement: '85% siswa asuhnya tembus SNBT IPA',
      image: null,
      color: 'secondary',
    },
    {
      name: 'Miss Sinta, M.A.',
      subjects: 'Bahasa Inggris semua level',
      education: 'S2 Linguistics UGM',
      experience: '10 tahun mengajar',
      specialty: 'Grammar made fun',
      image: null,
      color: 'accent',
    },
    {
      name: 'Pak Budi, S.E.',
      subjects: 'Ekonomi & Akuntansi SMA IPS',
      education: 'S1 Ekonomi Unpad',
      experience: '7 tahun mengajar',
      image: null,
      color: 'primary',
    },
  ];

  const stats = [
    { value: '25', label: 'Pengajar full-time', icon: Users },
    { value: '100%', label: 'Minimal S1', icon: GraduationCap },
    { value: '7+', label: 'Tahun rata-rata pengalaman', icon: Clock },
    { value: '2x', label: 'Training per semester', icon: Award },
  ];

  const colorMap = {
    primary: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
      border: 'border-primary-200',
    },
    secondary: {
      bg: 'bg-secondary-100',
      text: 'text-secondary-600',
      border: 'border-secondary-200',
    },
    accent: {
      bg: 'bg-accent-100',
      text: 'text-accent-600',
      border: 'border-accent-200',
    },
  };

  const getInitials = (name) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  };

  return (
    <section id="teachers" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Tim Pengajar
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Tim Pengajar <span className="text-primary-600">Kami</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Berpengalaman dan passionate dalam mengajar
          </p>
        </div>

        {/* Teachers Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {teachers.map((teacher, index) => {
            const colors = colorMap[teacher.color];
            return (
              <div
                key={index}
                className={`bg-white rounded-2xl p-6 border ${colors.border} hover:shadow-xl transition-shadow`}
              >
                {/* Avatar */}
                <div className="flex justify-center mb-4">
                  <div className={`w-24 h-24 ${colors.bg} rounded-full flex items-center justify-center`}>
                    <span className={`text-2xl font-bold ${colors.text}`}>
                      {getInitials(teacher.name)}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="text-center">
                  <h3 className="text-lg font-bold text-slate-800 mb-1 font-[Nunito]">
                    {teacher.name}
                  </h3>
                  <p className={`${colors.text} font-medium text-sm mb-3`}>{teacher.subjects}</p>

                  <div className="space-y-2 text-sm text-slate-600">
                    <p className="flex items-center justify-center gap-2">
                      <GraduationCap className="w-4 h-4 text-slate-400" />
                      {teacher.education}
                    </p>
                    <p className="flex items-center justify-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      {teacher.experience}
                    </p>
                  </div>

                  {teacher.specialty && (
                    <p className="mt-3 text-sm text-slate-500 italic">"{teacher.specialty}"</p>
                  )}

                  {teacher.achievement && (
                    <div className="mt-3">
                      <span className="inline-block px-3 py-1 bg-accent-100 text-accent-700 rounded-full text-xs font-medium">
                        {teacher.achievement}
                      </span>
                    </div>
                  )}
                </div>

                {/* Quote */}
                {teacher.quote && (
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <div className="flex items-start gap-2">
                      <Quote className="w-4 h-4 text-slate-300 flex-shrink-0 mt-1" />
                      <p className="text-sm text-slate-500 italic leading-relaxed">
                        {teacher.quote}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-100 rounded-2xl mb-4">
                  <stat.icon className="w-7 h-7 text-primary-600" />
                </div>
                <p className="text-3xl font-bold text-slate-800 mb-1 font-[Nunito]">{stat.value}</p>
                <p className="text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Teachers;
