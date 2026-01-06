import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: 'Bagaimana cara daftar?',
      answer:
        'Bisa datang langsung ke cabang terdekat atau isi form di website. Tim kami akan hubungi untuk jadwalkan tes penempatan dan trial class gratis.',
    },
    {
      question: 'Apakah ada tes sebelum masuk?',
      answer:
        'Ya, ada tes diagnostic sederhana untuk mengetahui level pemahaman anak dan menempatkan di kelas yang sesuai. Ini juga membantu pengajar fokus pada area yang perlu ditingkatkan.',
    },
    {
      question: 'Bagaimana jika anak tidak cocok dengan pengajar atau jadwal?',
      answer:
        'Bisa request ganti pengajar atau jadwal. Kami fleksibel dan mengutamakan kenyamanan belajar anak.',
    },
    {
      question: 'Apakah ada report untuk orang tua?',
      answer:
        'Ya, setiap bulan orang tua menerima report card yang berisi perkembangan anak, hasil try out, dan rekomendasi dari pengajar. Kami juga ada group WhatsApp untuk komunikasi.',
    },
    {
      question: 'Apa bedanya dengan bimbel online?',
      answer:
        'Di bimbel tatap muka, pengajar bisa langsung melihat ekspresi siswa dan tahu kapan mereka bingung. Interaksi lebih personal dan efektif. Untuk siswa yang butuh extra attention, tatap muka jauh lebih efektif.',
    },
    {
      question: 'Bagaimana sistem pembayaran?',
      answer:
        'Pembayaran bisa dilakukan per bulan atau per semester. Untuk pembayaran per semester, Anda mendapat bonus 1 bulan gratis. Bisa transfer bank atau tunai di cabang.',
    },
    {
      question: 'Apakah ada program khusus untuk persiapan UTBK-SNBT?',
      answer:
        'Ya, kami punya program intensif UTBK-SNBT yang dimulai 3 bulan sebelum ujian. Program ini fokus pada latihan soal, strategi pengerjaan, dan simulasi ujian.',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-flex items-center gap-2 px-4 py-1 bg-primary-100 text-primary-700 rounded-full text-sm font-semibold mb-4">
            <HelpCircle className="w-4 h-4" />
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-800 mb-4 font-[Nunito]">
            Pertanyaan <span className="text-primary-600">Umum</span>
          </h2>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`bg-slate-50 rounded-2xl overflow-hidden transition-all ${
                  isOpen ? 'ring-2 ring-primary-200' : ''
                }`}
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-semibold text-slate-800 pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-primary-600 flex-shrink-0 transition-transform ${
                      isOpen ? 'transform rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-6">
                    <p className="text-slate-600 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions */}
        <div className="mt-12 text-center">
          <p className="text-slate-600 mb-4">Masih ada pertanyaan?</p>
          <a
            href="https://wa.me/62812CERDAS"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-primary-600 font-semibold hover:text-primary-700"
          >
            Hubungi kami via WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
