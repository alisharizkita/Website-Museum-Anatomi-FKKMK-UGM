export type CollectionItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  image: string;
  specimenCount: string;
};

export const categories = [
  'Semua Koleksi',
  'Musculoskeletas',
  'Embryologi',
  'Gastrointestinal',
  'Cardiovascular',
  'Respiratory',
  'Genitourinary',
  'Neurosensory'
];

export const collections: CollectionItem[] = [
  {
    id: 'musculoskeletas',
    name: 'Koleksi Musculoskeletas',
    category: 'Musculoskeletas',
    description: 'Menampilkan susunan tulang dan otot utama yang membantu tubuh bergerak, berdiri, dan menjaga postur.',
    image: 'https://images.unsplash.com/photo-1725398467967-464d773ba6d7?auto=format&fit=crop&q=80&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'embryologi',
    name: 'Koleksi Embryologi',
    category: 'Embryologi',
    description: 'Memperlihatkan tahap awal perkembangan manusia dari masa awal kehamilan hingga organ mulai terbentuk.',
    image: 'https://unsplash.com/photos/BYbK2ZhN92E/download?force=true&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'gastrointestinal',
    name: 'Koleksi Gastrointestinal',
    category: 'Gastrointestinal',
    description: 'Berisi organ pencernaan seperti lambung dan usus untuk memahami perjalanan makanan di dalam tubuh.',
    image: 'https://unsplash.com/photos/bye_nDbQqEw/download?force=true&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'cardiovascular',
    name: 'Koleksi Cardiovascular',
    category: 'Cardiovascular',
    description: 'Menggambarkan jantung dan pembuluh darah yang berperan mengalirkan darah ke seluruh tubuh.',
    image: 'https://images.unsplash.com/photo-1623134915831-9dcb66cf9a8e?auto=format&fit=crop&q=80&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'respiratory',
    name: 'Koleksi Respiratory',
    category: 'Respiratory',
    description: 'Memperkenalkan sistem pernapasan dari saluran napas hingga paru-paru untuk melihat cara tubuh bernapas.',
    image: 'https://unsplash.com/photos/Pw9aFhc92P8/download?force=true&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'genitourinary',
    name: 'Koleksi Genitourinary',
    category: 'Genitourinary',
    description: 'Menjelaskan organ kemih dan reproduksi yang berperan dalam pembuangan sisa tubuh serta fungsi reproduksi.',
    image: 'https://unsplash.com/photos/ILIYcBsMtSk/download?force=true&w=1200',
    specimenCount: 'Koleksi tematik'
  },
  {
    id: 'neurosensory',
    name: 'Koleksi Neurosensory',
    category: 'Neurosensory',
    description: 'Berfokus pada otak, saraf, serta organ indera yang membantu kita berpikir, merasakan, dan merespons.',
    image: 'https://images.unsplash.com/photo-1767378262839-9d615a266ad3?auto=format&fit=crop&q=80&w=1200',
    specimenCount: 'Koleksi tematik'
  }
];
