import {
  Monitor,
  Users,
  BookOpen,
  Sofa,
  Library,
  Wifi,
  Car,
  Cctv,
  AirVent,
  Building
} from 'lucide-react';

const Environment = () => {
  const facilities = [
    {
      title: 'Ruang Kelas Ber-AC',
      description: 'Dengan whiteboard interaktif',
      icon: Monitor,
      color: 'primary',
    },
    {
      title: 'Kelas Kecil',
      description: 'Maksimal 8 siswa',
      icon: Users,
      color: 'secondary',
    },
    {
      title: 'Modul Lengkap',
      description: 'Dikembangkan sendiri',
      icon: BookOpen,
      color: 'accent',
    },
    {
      title: 'Ruang Tunggu',
      description: 'Nyaman untuk orang tua',
      icon: Sofa,
      color: 'primary',
    },
    {
      title: 'Perpustakaan Mini',
      description: 'Untuk referensi belajar',
      icon: Library,
      color: 'secondary',
    },
  ];

  const amenities = [
    { icon: Building, text: '8 ruang kelas ber-AC' },
    { icon: Wifi, text: 'Free WiFi' },
    { icon: Sofa, text: 'Ruang tunggu orang tua' },
    { icon: Car, text: 'Parkir motor dan mobil' },
    { icon: Cctv, text: 'CCTV monitoring' },
    { icon: AirVent, text: 'Musholla' },
  ];

  const colorMap = {
    primary: {
      bg: 'bg-primary-100',
      text: 'text-primary-600',
    },
    secondary: {
      bg: 'bg-secondary-100',
      text: 'text-secondary-600',
    },
    accent: {
      bg: 'bg-accent-100',
      text: 'text-accent-600',
    },
  };

  return (
    <section id="environment" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Fasilitas Belajar
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Fasilitas <span className="text-primary-600">Belajar</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Lingkungan yang nyaman untuk fokus belajar
          </p>
        </div>

        {/* Facility Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
          {facilities.map((facility, index) => {
            const colors = colorMap[facility.color];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow border border-slate-100"
              >
                <div className={`w-16 h-16 ${colors.bg} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                  <facility.icon className={`w-8 h-8 ${colors.text}`} />
                </div>
                <h3 className="font-bold text-slate-800 mb-1 font-[Nunito]">{facility.title}</h3>
                <p className="text-sm text-slate-500">{facility.description}</p>
              </div>
            );
          })}
        </div>

        {/* Gallery Placeholder */}
        <div className="bg-white rounded-2xl p-8 mb-12">
          <div className="grid md:grid-cols-3 gap-4">
            {/* Main Image */}
            <div className="md:col-span-2 md:row-span-2">
              <div className="bg-gradient-to-br from-primary-100 to-primary-200 rounded-2xl h-full min-h-[300px] flex items-center justify-center">
                <div className="text-center p-8">
                  <Building className="w-16 h-16 text-primary-400 mx-auto mb-4" />
                  <p className="text-primary-600 font-semibold">Ruang Kelas Modern</p>
                  <p className="text-primary-400 text-sm">Dilengkapi whiteboard interaktif</p>
                </div>
              </div>
            </div>
            {/* Side Images */}
            <div className="bg-gradient-to-br from-secondary-100 to-secondary-200 rounded-2xl h-40 flex items-center justify-center">
              <div className="text-center">
                <Users className="w-10 h-10 text-secondary-400 mx-auto mb-2" />
                <p className="text-secondary-600 font-medium text-sm">Kelas Kecil</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-accent-100 to-accent-200 rounded-2xl h-40 flex items-center justify-center">
              <div className="text-center">
                <Sofa className="w-10 h-10 text-accent-400 mx-auto mb-2" />
                <p className="text-accent-600 font-medium text-sm">Ruang Tunggu</p>
              </div>
            </div>
          </div>
        </div>

        {/* Amenities List */}
        <div className="bg-white rounded-2xl p-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6 text-center font-[Nunito]">
            Fasilitas Pendukung
          </h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="flex items-center gap-3 bg-slate-50 rounded-xl px-4 py-3"
              >
                <amenity.icon className="w-5 h-5 text-primary-600 flex-shrink-0" />
                <span className="text-slate-700 text-sm font-medium">{amenity.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Environment;
