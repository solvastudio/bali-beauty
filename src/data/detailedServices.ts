export interface DetailedService {
  id: string;
  title: string;
  description: string;
  images: string[];
  benefits?: string[];
  tags?: string[];
  tagLabel?: string;
  tagGroups?: { label: string; tags: string[] }[]; // Support multiple tag groups like in Hair Coloring
  layoutType?: 'featured' | 'standard' | 'eyelash-tall-1' | 'eyelash-tall-2' | 'eyelash-tall-3' | 'eyelash-standard' | 'flipped-y' | 'flipped-x' | 'full-width';
}

export const categorySubheaders: Record<string, string> = {
  "Hair Care": "Sentuhan Terbaik Untuk Rambutmu",
  "Nails": "Kuku Cantik, Sehat, dan Menawan",
  "Eyelash": "Pancaran Mata Lebih Lentik & Indah",
  "Facial": "Wajah Bersih, Glowing, dan Terawat",
  "Massage": "Relaksasi Total untuk Tubuh & Pikiran",
  "Waxing": "Kulit Halus, Bersih, Bebas Rambut Lebih Lama"
};

export const detailedServices: Record<string, DetailedService[]> = {
  "Hair Care": [
    {
      id: "hair-cut",
      title: "Hair Cut",
      description: "Potongan rambut yang dirancang sesuai bentuk wajah, tekstur rambut, dan gaya personal untuk menghasilkan tampilan yang seimbang, modern, dan mudah diatur.",
      images: ["/services/hair-cut.png"],
      tagLabel: "Jenis Hair Cut:",
      tags: ["Layer Cut", "Bob Cut", "Wolf Cut", "By Request"],
      layoutType: "featured"
    },
    {
      id: "hair-wash-blow-styling",
      title: "Hair Wash, Blow & Styling",
      description: "Perawatan dasar untuk membersihkan rambut dan kulit kepala, dilanjutkan dengan blow dry dan styling sesuai kebutuhan—baik tampilan natural sehari-hari maupun look yang lebih polished.",
      images: ["/services/hair-wash.png"],
      benefits: [
        "Rambut terasa lebih ringan dan segar",
        "Styling lebih tahan lama",
        "Tampilan rapi dan siap beraktivitas"
      ]
    },
    {
      id: "creambath",
      title: "Creambath",
      description: "Perawatan rambut yang menggabungkan nutrisi intensif dengan pijatan relaksasi pada kulit kepala untuk meningkatkan sirkulasi darah dan kesehatan rambut.",
      images: ["/services/creambath.png"],
      benefits: [
        "Menutrisi dan melembapkan rambut",
        "Mengurangi rambut kering dan kusam",
        "Memberikan efek relaksasi"
      ],
      tagLabel: "produk yang digunakan:",
      tags: ["Loreal", "Herbal", "Lainnya"]
    },
    {
      id: "smoothing",
      title: "Smoothing",
      description: "Treatment pelurusan rambut dengan hasil natural yang membuat rambut lebih halus, mudah diatur, dan mengurangi frizz tanpa menghilangkan volume sepenuhnya.",
      images: ["/services/smoothing.png"],
      benefits: [
        "Rambut mengembang",
        "Rambut sulit diatur",
        "Ingin tampilan lebih rapi sehari-hari"
      ],
      tagLabel: "produk yang digunakan:",
      tags: ["Loreal", "CBD", "Matrix", "Inaura", "Eljo", "Lainnya"]
    },
    {
      id: "keratin-treatment",
      title: "Keratin Treatment",
      description: "Perawatan intensif yang mengisi kembali protein keratin pada rambut untuk memperbaiki kerusakan, menghaluskan tekstur, dan memberikan kilau sehat.",
      images: ["/services/keratin.png"],
      benefits: [
        "Mengurangi frizz secara signifikan",
        "Rambut lebih lembut dan berkilau",
        "Memperbaiki rambut rusak akibat styling atau chemical"
      ],
      tagLabel: "produk yang digunakan:",
      tags: ["Pure Keratin", "Magic Keratin", "Lainnya"]
    },
    {
      id: "hair-coloring",
      title: "Hair Coloring",
      description: "Layanan pewarnaan rambut dengan teknik profesional untuk hasil warna yang merata, tahan lama, dan tetap menjaga kesehatan rambut.",
      images: ["/services/hair-coloring.png"],
      tagGroups: [
        {
          label: "Jenis Hair Coloring:",
          tags: ["Full Color", "Highlight / Babylights", "Balayage", "Ombre", "Root Touch Up", "Lainnya"]
        },
        {
          label: "produk yang digunakan:",
          tags: ["CBD", "Loreal", "Matrix", "Diosys"]
        }
      ],
      layoutType: "featured"
    }
  ],
  "Nails": [
    {
      id: "nails-basic",
      title: "Basic Nails",
      description: "Perawatan kuku basic yang meliputi pembersihan, perapihan kutikula, dan pewarnaan kuku dasar untuk menjaga kuku Anda tetap bersih, sehat, dan berkilau alami.",
      images: ["/services/nails-basic.png"],
      benefits: [
        "Kuku bersih & terawat secara higienis",
        "Pilihan warna cat kuku basic terlengkap",
        "Relaksasi jari tangan & kaki"
      ],
      layoutType: "featured"
    },
    {
      id: "nails-nailart",
      title: "Nail Art",
      description: "Desain kuku kustom kreatif yang disesuaikan dengan preferensi gaya personal Anda. Menggunakan bahan premium tahan lama dengan teknik melukis kuku detail.",
      images: ["/services/nails-nailart.png"],
      benefits: [
        "Desain kustom unik & artistik",
        "Menggunakan gel polish berkualitas tinggi",
        "Tahan lama hingga berminggu-minggu"
      ],
      layoutType: "featured"
    }
  ],
  "Eyelash": [
    {
      id: "eyelash-megavolume",
      title: "Mega Volume",
      description: "Volume ekstra tebal dan dramatis untuk look yang bold & standout.",
      images: ["/services/eyelash-megavolume.png"],
      benefits: [
        "Mata terlihat lebih terbuka & ekspresif",
        "Tebal maksimal namun tetap terasa ringan",
        "Sempurna untuk acara spesial"
      ],
      layoutType: "eyelash-tall-1"
    },
    {
      id: "eyelash-natural",
      title: "Natural Eyelash",
      description: "Tampilan ringan & natural, seperti bulu mata asli lebih rapi dan panjang.",
      images: ["/services/eyelash-natural.png"],
      benefits: [
        "Sempurna untuk tampilan sehari-hari",
        "Bulu mata terlihat lebih lentik alami",
        "Pemasangan presisi helai demi helai"
      ],
      layoutType: "eyelash-tall-2"
    },
    {
      id: "eyelash-cateye",
      title: "Cat Eye",
      description: "Efek memanjang di ujung luar, menciptakan tampilan mata lebih tajam & lifted.",
      images: ["/services/eyelash-cateye.png"],
      benefits: [
        "Mata terlihat lebih panjang & menawan",
        "Efek lifted alami tanpa makeup tebal",
        "Cocok untuk bentuk mata bulat"
      ],
      layoutType: "eyelash-tall-3"
    },
    {
      id: "eyelash-russian",
      title: "Russian Eyelash",
      description: "Teknik volume halus dan fluffy dengan hasil penuh namun tetap elegan.",
      images: ["/services/eyelash-russian.png"],
      benefits: [
        "Hasil penuh, tebal, dan bervolume",
        "Tekstur super lembut & berdimensi",
        "Ketahanan maksimal dengan perawatan tepat"
      ],
      layoutType: "eyelash-standard"
    },
    {
      id: "eyelash-lainnya",
      title: "Eyelash Lainnya",
      description: "Dan berbagai jenis perawatan eyelash khusus lainnya sesuai dengan permintaan Anda.",
      images: ["/services/eyelash-lainnya.png"],
      benefits: [
        "Custom design disesuaikan dengan bentuk mata Anda",
        "Bahan perekat medis hypoallergenic aman",
        "Free sisir bulu mata"
      ],
      layoutType: "eyelash-standard"
    }
  ],
  "Facial": [
    {
      id: "facial-classic",
      title: "Classic Facial",
      description: "Perawatan dasar untuk membersihkan, menutrisi, dan menyegarkan kulit wajah.",
      images: ["/services/facial-classic.png"],
      benefits: [
        "Membersihkan pori-pori tersumbat secara mendalam",
        "Melancarkan sirkulasi darah di wajah",
        "Wajah segar, bersih, & ternutrisi"
      ],
      layoutType: "featured"
    },
    {
      id: "facial-detox",
      title: "Detox Facial",
      description: "Membantu mengangkat racun dan kotoran, membuat kulit terasa lebih bersih & ringan.",
      images: ["/services/facial-detox.png"],
      benefits: [
        "Menghilangkan penumpukan sisa polusi dan kosmetik",
        "Kulit wajah terasa lebih enteng & bernapas",
        "Mencerahkan wajah yang terlihat kusam"
      ]
    },
    {
      id: "facial-acne",
      title: "Acne Facial",
      description: "Perawatan khusus untuk kulit berjerawat, membantu menenangkan dan mengurangi breakout.",
      images: ["/services/facial-acne.png"],
      benefits: [
        "Meredakan peradangan & kemerahan jerawat",
        "Membantu mengontrol produksi sebum berlebih",
        "Mencegah bekas jerawat baru"
      ]
    },
    {
      id: "facial-brightening",
      title: "Brightening Facial",
      description: "Mencerahkan kulit kusam dan mengembalikan tampilan wajah yang lebih glowing.",
      images: ["/services/facial-brightning.png"],
      benefits: [
        "Menyamarkan noda hitam & hiperpigmentasi",
        "Meningkatkan kecerahan kulit instan",
        "Hasil akhir dewy & glowing sehat"
      ],
      layoutType: "flipped-y"
    },
    {
      id: "facial-whitening",
      title: "Whitening Facial",
      description: "Membantu meratakan warna kulit dan memberikan efek lebih cerah & bersih.",
      images: ["/services/facial-detox.png"],
      benefits: [
        "Meratakan warna kulit wajah yang belang",
        "Mengurangi pigmentasi melanin kulit",
        "Kulit tampak lebih bersih & putih merona"
      ],
      layoutType: "flipped-x"
    },
    {
      id: "facial-antiaging",
      title: "Anti Aging Facial",
      description: "Menyamarkan tanda penuaan, menjaga elastisitas dan kelembutan kulit.",
      images: ["/services/facial-antiaging.png"],
      benefits: [
        "Menstimulasi produksi kolagen wajah",
        "Menyamarkan garis halus & kerutan",
        "Kulit terasa lebih kencang, kenyal & terhidrasi"
      ],
      layoutType: "featured"
    }
  ],
  "Massage": [
    {
      id: "massage-balinese",
      title: "Balinese Massage",
      description: "Pijatan tradisional dengan teknik lembut hingga medium untuk merilekskan tubuh dan melancarkan sirkulasi.",
      images: ["/services/massage-balinese.png"],
      benefits: [
        "Meredakan ketegangan otot & pegal linu",
        "Melancarkan aliran darah & metabolisme tubuh",
        "Mengurangi stres & memberikan ketenangan jiwa"
      ],
      layoutType: "featured"
    },
    {
      id: "massage-lulur",
      title: "Lulur Tradisional",
      description: "Eksfoliasi tubuh dengan scrub tradisional untuk mengangkat sel kulit mati, membuat kulit lebih halus, cerah, dan segar.",
      images: ["/services/massage-lulur.png"],
      benefits: [
        "Eksfoliasi maksimal mengangkat daki & kulit mati",
        "Kulit menjadi sangat halus & wangi aromaterapi",
        "Mencerahkan tone kulit secara alami"
      ]
    },
    {
      id: "massage-lainnya",
      title: "Massage Lainnya",
      description: "Berbagai jenis perawatan massage tubuh, pijat refleksi, dan terapi aromaterapi lainnya.",
      images: ["/services/massage-lainnya.png"],
      benefits: [
        "Tersedia pijat batu hangat (hot stone) & totok wajah",
        "Menggunakan minyak esensial organik premium",
        "Terapis berpengalaman dan bersertifikat"
      ]
    }
  ],
  "Waxing": [
    {
      id: "waxing-bodywax",
      title: "Body Wax",
      description: "Perawatan pengangkatan bulu menyeluruh untuk kulit halus, bersih, dan tahan lebih lama. Tersedia pilihan area sesuai kebutuhan—tidak harus full body.",
      images: ["/services/waxing-bodywax.png"],
      benefits: [
        "Bulu terangkat hingga ke akar sehingga tumbuh lebih lambat",
        "Bulu baru tumbuh lebih halus dan tipis",
        "Kulit bebas bulu & terhindar dari iritasi pisau cukur"
      ],
      tagLabel: "Jenis & Area:",
      tags: ["Full Body", "Half/Full Leg", "Half/Full Arm", "Back", "Face", "Underarm", "Brazilian", "Upper Lip", "Chin", "Full Face"],
      layoutType: "full-width"
    }
  ]
};
