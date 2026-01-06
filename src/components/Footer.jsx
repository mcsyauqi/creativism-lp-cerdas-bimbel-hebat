import { Phone, Mail, MapPin, Instagram, Youtube, Facebook } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const programs = [
    { name: 'SD (Kelas 1-6)', href: '#programs' },
    { name: 'SMP (Kelas 7-9)', href: '#programs' },
    { name: 'SMA (Kelas 10-12)', href: '#programs' },
    { name: 'Program Khusus', href: '#programs' },
  ];

  const info = [
    { name: 'Tentang Kami', href: '#why-us' },
    { name: 'Tim Pengajar', href: '#teachers' },
    { name: 'Hasil & Testimoni', href: '#results' },
    { name: 'Lokasi', href: '#locations' },
    { name: 'FAQ', href: '#faq' },
  ];

  const contacts = [
    { icon: Phone, text: 'Kemang: 021-555-1234' },
    { icon: Phone, text: 'Kelapa Gading: 021-555-5678' },
    { icon: Phone, text: 'Bintaro: 021-555-9012' },
    { icon: Phone, text: 'WhatsApp: 0812-CERDAS' },
    { icon: Mail, text: 'info@cerdaspintar.id' },
  ];

  const socials = [
    { icon: Instagram, href: 'https://instagram.com/cerdaspintar', label: 'Instagram' },
    { icon: Youtube, href: 'https://youtube.com/cerdaspintar', label: 'YouTube' },
    { icon: Facebook, href: 'https://facebook.com/cerdaspintar', label: 'Facebook' },
  ];

  return (
    <footer className="bg-slate-900 text-slate-300">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 gradient-primary rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-lg font-[Nunito]">CP</span>
              </div>
              <div>
                <span className="font-[Nunito] font-bold text-xl text-white">Cerdas</span>
                <span className="font-[Nunito] font-bold text-xl text-secondary-400"> Pintar</span>
              </div>
            </div>
            <p className="text-slate-400 mb-4 italic">
              "Belajar Lebih Cerdas, Raih Hasil Lebih Pintar"
            </p>
            <p className="text-sm text-slate-500">Est. 2009</p>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socials.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-slate-800 hover:bg-primary-600 rounded-lg flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Programs */}
          <div>
            <h3 className="text-white font-bold mb-6 font-[Nunito]">Program</h3>
            <ul className="space-y-3">
              {programs.map((program, index) => (
                <li key={index}>
                  <a
                    href={program.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {program.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-white font-bold mb-6 font-[Nunito]">Informasi</h3>
            <ul className="space-y-3">
              {info.map((item, index) => (
                <li key={index}>
                  <a
                    href={item.href}
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-bold mb-6 font-[Nunito]">Kontak</h3>
            <ul className="space-y-3">
              {contacts.map((contact, index) => (
                <li key={index} className="flex items-center gap-3">
                  <contact.icon className="w-4 h-4 text-slate-500 flex-shrink-0" />
                  <span className="text-slate-400 text-sm">{contact.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-slate-500">
              &copy; {currentYear} Cerdas Pintar. All rights reserved.
            </p>
            <p className="text-sm text-slate-500">
              Created by{' '}
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-400 hover:text-primary-300"
              >
                Creativism
              </a>
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300">
                Privacy Policy
              </a>
              <a href="#" className="text-sm text-slate-500 hover:text-slate-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
