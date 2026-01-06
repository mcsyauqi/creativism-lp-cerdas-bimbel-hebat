import { useState } from 'react';
import { Calendar, CheckCircle, Send, FileText, Users, MessageCircle, Sparkles } from 'lucide-react';

const TrialForm = () => {
  const [formData, setFormData] = useState({
    childName: '',
    level: '',
    grade: '',
    subject: '',
    parentName: '',
    whatsapp: '',
    schedule: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  const steps = [
    { icon: FileText, text: 'Isi form di bawah' },
    { icon: MessageCircle, text: 'Tim kami akan hubungi untuk jadwal' },
    { icon: Calendar, text: 'Datang di jadwal yang disepakati' },
    { icon: CheckCircle, text: 'Ikut kelas dan rasakan perbedaannya' },
  ];

  const includes = [
    '1 sesi kelas (90-120 menit)',
    'Tes diagnostic awal',
    'Konsultasi dengan pengajar',
    'Rekomendasi program',
  ];

  const grades = {
    sd: ['Kelas 1', 'Kelas 2', 'Kelas 3', 'Kelas 4', 'Kelas 5', 'Kelas 6'],
    smp: ['Kelas 7', 'Kelas 8', 'Kelas 9'],
    sma: ['Kelas 10', 'Kelas 11', 'Kelas 12'],
  };

  const subjects = {
    sd: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'IPA'],
    smp: ['Matematika', 'Bahasa Indonesia', 'Bahasa Inggris', 'IPA', 'IPS'],
    sma: ['Matematika', 'Fisika', 'Kimia', 'Biologi', 'Ekonomi', 'Bahasa Inggris'],
  };

  const scheduleOptions = [
    'Weekday siang (14:00-15:30)',
    'Weekday sore (16:00-17:30)',
    'Weekday malam (18:00-19:30)',
    'Sabtu pagi (08:00-09:30)',
    'Sabtu siang (10:00-11:30)',
    'Minggu pagi (08:00-09:30)',
  ];

  if (isSubmitted) {
    return (
      <section id="trial" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-accent-50 rounded-3xl p-8 md:p-12 text-center">
            <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-accent-600" />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 mb-4 font-[Nunito]">
              Pendaftaran Berhasil!
            </h2>
            <p className="text-slate-600 mb-6">
              Terima kasih telah mendaftar trial class. Tim kami akan menghubungi Anda dalam 1x24 jam
              untuk mengkonfirmasi jadwal.
            </p>
            <p className="text-sm text-slate-500">
              Ada pertanyaan? Hubungi kami di{' '}
              <a href="https://wa.me/62812CERDAS" className="text-primary-600 font-medium">
                0812-CERDAS
              </a>
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="trial" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1 bg-secondary-100 text-secondary-700 rounded-full text-sm font-semibold mb-4">
            <Sparkles className="w-4 h-4" />
            Coba Dulu, Gratis!
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Coba Dulu, <span className="text-secondary-500">Gratis!</span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Ikut trial class sebelum memutuskan
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Info */}
          <div>
            {/* What's Included */}
            <div className="bg-slate-50 rounded-2xl p-8 mb-8">
              <h3 className="text-xl font-bold text-slate-800 mb-6 font-[Nunito]">
                Yang Anda Dapatkan:
              </h3>
              <ul className="space-y-4">
                {includes.map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <CheckCircle className="w-4 h-4 text-accent-600" />
                    </div>
                    <span className="text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* How it Works */}
            <div>
              <h3 className="text-xl font-bold text-slate-800 mb-6 font-[Nunito]">
                Cara Bergabung:
              </h3>
              <div className="space-y-4">
                {steps.map((step, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center">
                        <span className="text-primary-600 font-bold text-sm">{index + 1}</span>
                      </div>
                    </div>
                    <div className="flex-1 flex items-center gap-3 bg-white rounded-lg p-4 border border-slate-100">
                      <step.icon className="w-5 h-5 text-primary-600" />
                      <span className="text-slate-700">{step.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div>
            <div className="bg-slate-50 rounded-2xl p-8">
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Child Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nama Anak <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="childName"
                    value={formData.childName}
                    onChange={handleChange}
                    required
                    placeholder="Masukkan nama lengkap anak"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>

                {/* Level */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Jenjang <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="level"
                    value={formData.level}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all bg-white"
                  >
                    <option value="">Pilih jenjang</option>
                    <option value="sd">SD</option>
                    <option value="smp">SMP</option>
                    <option value="sma">SMA</option>
                  </select>
                </div>

                {/* Grade */}
                {formData.level && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Kelas <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="grade"
                      value={formData.grade}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all bg-white"
                    >
                      <option value="">Pilih kelas</option>
                      {grades[formData.level]?.map((grade) => (
                        <option key={grade} value={grade}>
                          {grade}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Subject */}
                {formData.level && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">
                      Mata Pelajaran yang Ingin Dicoba <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all bg-white"
                    >
                      <option value="">Pilih mata pelajaran</option>
                      {subjects[formData.level]?.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>
                )}

                {/* Parent Name */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nama Orang Tua <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="parentName"
                    value={formData.parentName}
                    onChange={handleChange}
                    required
                    placeholder="Masukkan nama orang tua"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>

                {/* WhatsApp */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Nomor WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="whatsapp"
                    value={formData.whatsapp}
                    onChange={handleChange}
                    required
                    placeholder="08xxxxxxxxxx"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all"
                  />
                </div>

                {/* Schedule Preference */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">
                    Jadwal Preferensi <span className="text-red-500">*</span>
                  </label>
                  <select
                    name="schedule"
                    value={formData.schedule}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none transition-all bg-white"
                  >
                    <option value="">Pilih jadwal</option>
                    {scheduleOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-primary-400 text-white px-6 py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Mengirim...
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" />
                      Daftar Trial Gratis
                    </>
                  )}
                </button>

                <p className="text-center text-sm text-slate-500">
                  100% gratis, tidak ada kewajiban mendaftar setelah trial
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrialForm;
