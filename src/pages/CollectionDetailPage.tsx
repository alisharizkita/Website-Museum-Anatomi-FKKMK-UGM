import { Header } from '../components/Header';
import { Footer } from '../components/Footer';
import { useParams, Link } from 'react-router';
import { ArrowLeft, Info, BookOpen, Microscope } from 'lucide-react';

type CollectionDetail = {
  name: string;
  category: string;
  image: string;
  specimenId: string;
  acquisitionYear: string;
  description: string;
  anatomicalStructure: string;
  function: string;
  educationalValue: string;
  relatedTopics: string[];
};

const collectionData: Record<string, CollectionDetail> = {
  musculoskeletas: {
    name: 'Koleksi Musculoskeletas',
    category: 'Musculoskeletas',
    image: 'https://images.unsplash.com/photo-1725398467967-464d773ba6d7?auto=format&fit=crop&q=80&w=1200',
    specimenId: 'MSK-001',
    acquisitionYear: '1998',
    description:
      'Koleksi ini menampilkan tulang dan otot utama tubuh manusia. Pengunjung bisa melihat bagaimana bentuk kerangka menopang tubuh dan bagaimana otot membantu kita bergerak dalam aktivitas sehari-hari.',
    anatomicalStructure:
      'Bagian yang ditampilkan meliputi tengkorak, tulang belakang, tulang lengan-kaki, serta kelompok otot besar pada bahu, dada, punggung, dan paha. Susunannya dibuat agar mudah dilihat dari hubungan antarbagiannya.',
    function:
      'Sistem ini berperan untuk menyangga tubuh, menjaga keseimbangan, melindungi organ penting, dan memungkinkan gerakan seperti berjalan, duduk, mengangkat barang, dan menoleh.',
    educationalValue:
      'Pengunjung dapat memahami dasar postur tubuh yang baik, alasan sendi bisa bergerak, dan mengapa menjaga kekuatan otot serta tulang penting untuk mencegah cedera.',
    relatedTopics: ['Nama tulang utama', 'Cara kerja sendi', 'Hubungan otot dan gerakan', 'Pentingnya postur tubuh']
  },
  embryologi: {
    name: 'Koleksi Embryologi',
    category: 'Embryologi',
    image: 'https://unsplash.com/photos/BYbK2ZhN92E/download?force=true&w=1200',
    specimenId: 'EMB-002',
    acquisitionYear: '2004',
    description:
      'Koleksi embryologi memperlihatkan tahap awal perkembangan manusia sejak masa kehamilan dini. Narasi dibuat sederhana agar pengunjung dapat mengikuti perubahan bentuk tubuh dari waktu ke waktu.',
    anatomicalStructure:
      'Pengunjung akan melihat tahapan pertumbuhan awal, mulai dari bentuk yang sangat kecil hingga organ-organ dasar mulai terbentuk. Tiap tahap memperlihatkan perubahan yang terjadi secara bertahap.',
    function:
      'Tahap perkembangan ini penting karena menjadi fondasi pembentukan organ dan sistem tubuh. Dari sini kita bisa memahami bahwa pertumbuhan manusia terjadi sedikit demi sedikit, bukan sekaligus.',
    educationalValue:
      'Koleksi ini membantu masyarakat memahami pentingnya pemantauan kehamilan, gizi ibu hamil, dan lingkungan yang sehat selama masa pertumbuhan janin.',
    relatedTopics: ['Tahap awal kehamilan', 'Pertumbuhan organ dasar', 'Peran gizi ibu hamil', 'Pemeriksaan kehamilan rutin']
  },
  gastrointestinal: {
    name: 'Koleksi Gastrointestinal',
    category: 'Gastrointestinal',
    image: 'https://unsplash.com/photos/bye_nDbQqEw/download?force=true&w=1200',
    specimenId: 'GI-003',
    acquisitionYear: '2001',
    description:
      'Koleksi ini menunjukkan jalur pencernaan makanan dari masuk ke tubuh hingga sisa makanan dikeluarkan. Penjelasan disusun supaya pengunjung mudah membayangkan proses pencernaan sehari-hari.',
    anatomicalStructure:
      'Bagian yang ditampilkan mencakup kerongkongan, lambung, usus halus, usus besar, serta organ pendukung seperti hati dan pankreas. Semua bagian saling bekerja sama dalam proses pencernaan.',
    function:
      'Sistem gastrointestinal berfungsi memecah makanan, menyerap zat gizi, dan membuang sisa yang tidak dibutuhkan tubuh. Proses ini membantu tubuh mendapatkan energi untuk beraktivitas.',
    educationalValue:
      'Pengunjung bisa belajar mengapa pola makan seimbang, asupan serat, dan minum air yang cukup sangat berpengaruh pada kesehatan pencernaan.',
    relatedTopics: ['Perjalanan makanan di tubuh', 'Peran lambung dan usus', 'Pentingnya serat dan air', 'Kebiasaan makan sehat']
  },
  cardiovascular: {
    name: 'Koleksi Cardiovascular',
    category: 'Cardiovascular',
    image: 'https://images.unsplash.com/photo-1623134915831-9dcb66cf9a8e?auto=format&fit=crop&q=80&w=1200',
    specimenId: 'CV-004',
    acquisitionYear: '1999',
    description:
      'Koleksi cardiovascular menampilkan jantung dan pembuluh darah utama. Pengunjung dapat melihat bagaimana darah dialirkan ke seluruh tubuh untuk membawa oksigen dan zat gizi.',
    anatomicalStructure:
      'Objek utama memperlihatkan ruang jantung, dinding jantung, dan jalur pembuluh darah besar. Bagian-bagian ini dipajang agar mudah dipahami meskipun pengunjung tidak berlatar medis.',
    function:
      'Sistem ini berfungsi seperti pompa dan jaringan pipa: jantung memompa darah, lalu pembuluh darah menyalurkannya ke organ-organ tubuh agar semuanya bisa bekerja dengan baik.',
    educationalValue:
      'Koleksi ini mengajak pengunjung memahami pentingnya menjaga kesehatan jantung melalui aktivitas fisik, pola makan, tidur cukup, dan pemeriksaan kesehatan berkala.',
    relatedTopics: ['Cara kerja jantung', 'Aliran darah dalam tubuh', 'Makna tekanan darah', 'Kebiasaan baik untuk jantung']
  },
  respiratory: {
    name: 'Koleksi Respiratory',
    category: 'Respiratory',
    image: 'https://unsplash.com/photos/Pw9aFhc92P8/download?force=true&w=1200',
    specimenId: 'RES-005',
    acquisitionYear: '2003',
    description:
      'Koleksi respiratory membantu pengunjung memahami sistem pernapasan manusia, mulai dari jalur masuk udara hingga proses pertukaran udara di paru-paru.',
    anatomicalStructure:
      'Koleksi ini menampilkan saluran napas atas, batang tenggorok, percabangan bronkus, dan paru-paru. Tata letaknya memudahkan pengunjung melihat jalur udara saat bernapas.',
    function:
      'Sistem pernapasan mengambil oksigen dari udara dan membuang karbon dioksida dari tubuh. Proses ini penting untuk menjaga energi dan fungsi organ tetap optimal.',
    educationalValue:
      'Pengunjung dapat memahami dampak polusi, asap rokok, dan kebiasaan hidup pada kesehatan paru-paru, sekaligus pentingnya menjaga kualitas udara.',
    relatedTopics: ['Jalur udara saat bernapas', 'Peran paru-paru', 'Bahaya asap rokok', 'Cara menjaga kesehatan napas']
  },
  genitourinary: {
    name: 'Koleksi Genitourinary',
    category: 'Genitourinary',
    image: 'https://unsplash.com/photos/ILIYcBsMtSk/download?force=true&w=1200',
    specimenId: 'GU-006',
    acquisitionYear: '2000',
    description:
      'Koleksi genitourinary menampilkan organ kemih dan reproduksi. Materi dijelaskan dengan bahasa ringan agar pengunjung memahami perannya tanpa istilah yang terlalu rumit.',
    anatomicalStructure:
      'Bagian kemih yang diperlihatkan meliputi ginjal, ureter, kandung kemih, dan saluran kemih. Selain itu ada model organ reproduksi untuk memberi gambaran fungsi reproduksi manusia.',
    function:
      'Sistem ini membantu tubuh membuang sisa cairan melalui urine dan berperan dalam fungsi reproduksi. Kedua fungsi ini penting untuk menjaga keseimbangan tubuh dan kelangsungan generasi.',
    educationalValue:
      'Koleksi ini menekankan pentingnya minum cukup air, menjaga kebersihan organ intim, dan memahami kesehatan reproduksi secara benar sejak dini.',
    relatedTopics: ['Cara ginjal menyaring cairan', 'Proses pembentukan urine', 'Dasar kesehatan reproduksi', 'Kebiasaan hidup bersih dan sehat']
  },
  neurosensory: {
    name: 'Koleksi Neurosensory',
    category: 'Neurosensory',
    image: 'https://images.unsplash.com/photo-1767378262839-9d615a266ad3?auto=format&fit=crop&q=80&w=1200',
    specimenId: 'NS-007',
    acquisitionYear: '2005',
    description:
      'Koleksi neurosensory memperlihatkan otak, jaringan saraf, dan organ indera. Pengunjung dapat memahami bagaimana tubuh menerima informasi dan merespons lingkungan sekitar.',
    anatomicalStructure:
      'Objek yang ditampilkan mencakup bagian utama otak, jalur saraf, serta model indera seperti mata dan telinga. Setiap bagian dijelaskan dari peran dasarnya dalam kehidupan sehari-hari.',
    function:
      'Sistem neurosensory berfungsi mengatur gerak, berpikir, emosi, penglihatan, pendengaran, sentuhan, dan keseimbangan tubuh. Sistem ini menjadi pusat kendali banyak aktivitas manusia.',
    educationalValue:
      'Melalui koleksi ini, pengunjung bisa memahami pentingnya menjaga kesehatan otak dan indera, termasuk kebiasaan tidur cukup, mengelola stres, dan melindungi kepala serta telinga.',
    relatedTopics: ['Peran otak dalam aktivitas', 'Jalur saraf dan respons tubuh', 'Cara kerja mata dan telinga', 'Kebiasaan sehat untuk sistem saraf']
  }
};

export default function CollectionDetailPage() {
  const { id } = useParams();
  const collection = id ? collectionData[id] : null;

  if (!collection) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <p className="text-neutral-600">Koleksi tidak ditemukan.</p>
          <Link to="/collections" className="text-primary hover:text-primary-light font-medium mt-4 inline-flex items-center gap-2">
            <ArrowLeft size={16} />
            Kembali ke Koleksi
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  const introBackgroundStyle = {
    backgroundImage: `linear-gradient(rgba(20, 40, 64, 0.74), rgba(30, 58, 95, 0.68)), url('${collection.image}')`,
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <section className="bg-white border-b border-neutral-200 py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link
              to="/collections"
              className="text-primary hover:text-primary-light font-medium inline-flex items-center gap-2 text-sm"
            >
              <ArrowLeft size={16} />
              Kembali ke Koleksi
            </Link>
          </div>
        </section>

        <section className="py-12 sm:py-16 page-intro" style={introBackgroundStyle}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-white/10 text-white text-sm font-medium rounded border border-white/20">
                {collection.category}
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold page-intro-title mb-4">
              {collection.name}
            </h1>
            <div className="flex flex-wrap gap-6 text-sm page-intro-subtitle">
              <div>
                <span className="font-medium text-white">ID Koleksi:</span> {collection.specimenId}
              </div>
              <div>
                <span className="font-medium text-white">Tahun Akuisisi:</span> {collection.acquisitionYear}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
              <div>
                <div className="h-96 lg:h-[600px] rounded-lg overflow-hidden bg-neutral-100 sticky top-24">
                  <img
                    src={collection.image}
                    alt={collection.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Info size={20} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold text-neutral-900">
                      Gambaran Umum
                    </h2>
                  </div>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {collection.description}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <Microscope size={20} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold text-neutral-900">
                      Bagian yang Ditampilkan
                    </h2>
                  </div>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {collection.anatomicalStructure}
                  </p>
                </div>

                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                      <BookOpen size={20} className="text-primary" />
                    </div>
                    <h2 className="text-2xl font-semibold text-neutral-900">
                      Peran di Tubuh
                    </h2>
                  </div>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {collection.function}
                  </p>
                </div>

                <div className="mb-8 bg-neutral-50 p-6 rounded-lg border border-neutral-200">
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    Nilai Edukasi
                  </h3>
                  <p className="text-base text-neutral-700 leading-relaxed">
                    {collection.educationalValue}
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                    Topik Belajar Terkait
                  </h3>
                  <ul className="space-y-2">
                    {collection.relatedTopics.map((topic: string, index: number) => (
                      <li key={index} className="flex items-start gap-3 text-sm text-neutral-700">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0"></span>
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
