import { MapPin, Phone, Clock, BookOpen, Navigation } from 'lucide-react';

const Locations = () => {
  const locations = [
    {
      name: 'Kemang (Main)',
      address: 'Jl. Kemang Raya No. 45, Jakarta Selatan',
      phone: '021-555-1234',
      programs: ['SD', 'SMP', 'SMA'],
      hours: 'Senin-Sabtu: 13:00 - 20:00, Minggu: 08:00 - 14:00',
      isMain: true,
      mapUrl: 'https://maps.google.com/?q=Jl.+Kemang+Raya+No.+45,+Jakarta+Selatan',
    },
    {
      name: 'Kelapa Gading',
      address: 'Ruko Gading Kirana Blok A No. 10, Jakarta Utara',
      phone: '021-555-5678',
      programs: ['SD', 'SMP', 'SMA'],
      hours: 'Senin-Sabtu: 13:00 - 20:00',
      isMain: false,
      mapUrl: 'https://maps.google.com/?q=Ruko+Gading+Kirana,+Jakarta+Utara',
    },
    {
      name: 'Bintaro',
      address: 'Sektor 9, Jl. Bintaro Utama No. 88, Tangerang Selatan',
      phone: '021-555-9012',
      programs: ['SD', 'SMP'],
      hours: 'Senin-Sabtu: 13:00 - 20:00',
      isMain: false,
      mapUrl: 'https://maps.google.com/?q=Jl.+Bintaro+Utama+No.+88,+Tangerang+Selatan',
    },
  ];

  return (
    <section id="locations" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            Lokasi Kami
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Lokasi <span className="text-primary-600">Kami</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            3 cabang di Jakarta dan sekitarnya
          </p>
        </div>

        {/* Location Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {locations.map((location, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl overflow-hidden border-2 ${
                location.isMain ? 'border-primary-200 shadow-lg' : 'border-slate-100'
              }`}
            >
              {location.isMain && (
                <div className="bg-primary-600 text-white text-center py-2 text-sm font-semibold">
                  Cabang Utama
                </div>
              )}

              {/* Map Placeholder */}
              <div className="h-48 bg-gradient-to-br from-primary-100 to-primary-200 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-primary-400 mx-auto mb-2" />
                  <p className="text-primary-600 font-medium">{location.name}</p>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-800 mb-4 font-[Nunito]">
                  {location.name}
                </h3>

                <div className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-4 h-4 text-slate-600" />
                    </div>
                    <p className="text-slate-600 text-sm">{location.address}</p>
                  </div>

                  {/* Phone */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Phone className="w-4 h-4 text-slate-600" />
                    </div>
                    <a
                      href={`tel:${location.phone.replace(/-/g, '')}`}
                      className="text-primary-600 font-medium text-sm hover:text-primary-700"
                    >
                      {location.phone}
                    </a>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-slate-600" />
                    </div>
                    <p className="text-slate-600 text-sm">{location.hours}</p>
                  </div>

                  {/* Programs */}
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-4 h-4 text-slate-600" />
                    </div>
                    <div className="flex gap-2">
                      {location.programs.map((program) => (
                        <span
                          key={program}
                          className="px-2 py-1 bg-primary-100 text-primary-700 rounded text-xs font-medium"
                        >
                          {program}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href={location.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-slate-100 hover:bg-primary-100 text-slate-700 hover:text-primary-700 px-4 py-3 rounded-xl font-semibold transition-colors"
                >
                  <Navigation className="w-4 h-4" />
                  Lihat di Google Maps
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#trial"
            className="inline-flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl font-bold transition-colors"
          >
            <MapPin className="w-5 h-5" />
            Kunjungi Cabang Terdekat
          </a>
        </div>
      </div>
    </section>
  );
};

export default Locations;
