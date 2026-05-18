export type GalleryCategory = 'all' | 'fish' | 'mountain-lion' | 'elk-deer' | 'european' | 'habitat';

export interface GalleryImage {
  src: string;
  alt: string;
  category: GalleryCategory;
  speciesName: string;
  mountType: string;
  aspectRatio: string;
  award?: string;
}

export const galleryCategories: { key: GalleryCategory; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'fish', label: 'Fish & Replicas' },
  { key: 'mountain-lion', label: 'Mountain Lion' },
  { key: 'elk-deer', label: 'Elk & Deer' },
  { key: 'european', label: 'European Mounts' },
  { key: 'habitat', label: 'Habitat & Small Game' },
];

export const featuredImages: GalleryImage[] = [
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250220_103007-scaled-e1741364551797-1024x669.jpg',
    alt: 'Mountain lion mid-leap on habitat mount',
    category: 'mountain-lion',
    speciesName: 'Mountain Lion',
    mountType: 'Life-Size Habitat Mount',
    aspectRatio: '3/4',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000812_Gallery-e1754485585917-1024x675.jpg',
    alt: 'Award-winning fish habitat display, first place competition',
    category: 'fish',
    speciesName: 'Fish Habitat',
    mountType: 'Award-Winning Display',
    aspectRatio: '3/4',
    award: '1ST PLACE',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250303_135936-1-1024x473.jpg',
    alt: 'Bighorn sheep European mount wide display',
    category: 'european',
    speciesName: 'Bighorn Sheep',
    mountType: 'European Mount',
    aspectRatio: '3/4',
  },
];

export const masonryImages: GalleryImage[] = [
  // Fish & Replicas
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000710_Gallery-1024x675.jpg',
    alt: 'Habitat fish display award winning',
    category: 'fish',
    speciesName: 'Fish',
    mountType: 'Habitat Display',
    aspectRatio: '4/3',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/08/Screenshot_20250730_000507_Gallery-1024x474.jpg',
    alt: 'Habitat salmon display',
    category: 'fish',
    speciesName: 'Salmon',
    mountType: 'Habitat Display',
    aspectRatio: '2/1',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250116_125740-1024x473.jpg',
    alt: 'Kokanee Salmon mounted',
    category: 'fish',
    speciesName: 'Kokanee Salmon',
    mountType: 'Skin-On Mount',
    aspectRatio: '2/1',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250218_183722-1024x457.jpg',
    alt: 'Finished taxidermy fish mount',
    category: 'fish',
    speciesName: 'Fish',
    mountType: 'Replica Mount',
    aspectRatio: '2/1',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250218_183625-1024x564.jpg',
    alt: 'Taxidermy fish full body mount',
    category: 'fish',
    speciesName: 'Fish',
    mountType: 'Full Body Mount',
    aspectRatio: '16/9',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250116_124355-1024x732.jpg',
    alt: 'Kokanee Salmon mounted on antler',
    category: 'fish',
    speciesName: 'Kokanee Salmon',
    mountType: 'Antler Mount',
    aspectRatio: '4/3',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/08/20240823_141249-1024x607.jpg',
    alt: 'Fish on driftwood chasing smaller fish',
    category: 'fish',
    speciesName: 'Fish',
    mountType: 'Driftwood Habitat',
    aspectRatio: '5/3',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250227_150526-790x1024.jpg',
    alt: 'Two Kokanee Salmon on driftwood',
    category: 'fish',
    speciesName: 'Kokanee Salmon',
    mountType: 'Driftwood Display',
    aspectRatio: '3/4',
  },
  // Mountain Lion
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250104_174211-1024x473.jpg',
    alt: 'Cougar on habitat mount',
    category: 'mountain-lion',
    speciesName: 'Cougar',
    mountType: 'Habitat Mount',
    aspectRatio: '2/1',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250203_132021-1024x473.jpg',
    alt: 'Mountain lion rug wall hanging',
    category: 'mountain-lion',
    speciesName: 'Mountain Lion',
    mountType: 'Rug Mount',
    aspectRatio: '2/1',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/Screenshot_20250218_141333_Gallery-731x1024.jpg',
    alt: 'Mountain lion close-up intense expression',
    category: 'mountain-lion',
    speciesName: 'Mountain Lion',
    mountType: 'Shoulder Mount',
    aspectRatio: '3/4',
  },
  // Elk & Deer
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231229_152540-1-910x1024.jpg',
    alt: 'Elk shoulder mount',
    category: 'elk-deer',
    speciesName: 'Elk',
    mountType: 'Shoulder Mount',
    aspectRatio: '3/4',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/20231227_154537-1-768x1024.jpg',
    alt: 'Elk mount three-quarter view',
    category: 'elk-deer',
    speciesName: 'Elk',
    mountType: 'Three-Quarter Mount',
    aspectRatio: '3/4',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/04/20240324_155144-768x1024.jpg',
    alt: 'Third place elk competition award mount',
    category: 'elk-deer',
    speciesName: 'Elk',
    mountType: 'Competition Mount',
    aspectRatio: '3/4',
    award: '3RD PLACE',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/04/20240324_154741-854x1024.jpg',
    alt: 'Caribou mount with rock habitat',
    category: 'elk-deer',
    speciesName: 'Caribou',
    mountType: 'Habitat Mount',
    aspectRatio: '4/5',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250203_094907-576x1024.jpg',
    alt: 'Bighorn sheep mounted',
    category: 'elk-deer',
    speciesName: 'Bighorn Sheep',
    mountType: 'Shoulder Mount',
    aspectRatio: '9/16',
  },
  // European Mounts
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250303_135936-1024x828.jpg',
    alt: 'Bighorn sheep European mount tall',
    category: 'european',
    speciesName: 'Bighorn Sheep',
    mountType: 'European Mount',
    aspectRatio: '5/4',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/Resized_20231212_161108-1-768x1024.jpeg',
    alt: 'Moose European mount with antlers front view',
    category: 'european',
    speciesName: 'Moose',
    mountType: 'European Mount',
    aspectRatio: '3/4',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/Resized_20231212_161048-1-700x1024.jpeg',
    alt: 'Moose European mount with velvet antlers side view',
    category: 'european',
    speciesName: 'Moose',
    mountType: 'European Mount',
    aspectRatio: '2/3',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/Resized_20231210_150534-1-388x1024.jpeg',
    alt: 'European mount tall narrow display',
    category: 'european',
    speciesName: 'Deer',
    mountType: 'European Mount',
    aspectRatio: '2/5',
  },
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2025/03/20250303_140504-1-473x1024.jpg',
    alt: 'Mountain goat European mount',
    category: 'european',
    speciesName: 'Mountain Goat',
    mountType: 'European Mount',
    aspectRatio: '9/20',
  },
  // Habitat & Small Game
  {
    src: 'https://wildcountry307.com/wp-content/uploads/2024/01/20240113_150347-1-768x1024.jpg',
    alt: 'Badger on habitat mount',
    category: 'habitat',
    speciesName: 'Badger',
    mountType: 'Habitat Mount',
    aspectRatio: '3/4',
  },
];
