const fs = require('fs');
const path = require('path');

// =====================================================================
// SEEDED RNG — deterministik agar output plate selalu konsisten
// =====================================================================
function createRandom(seed) {
  let s = seed;
  return function () {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

// Jarak titik ke segmen garis
function distToSegment(x, y, x1, y1, x2, y2) {
  const dx = x2 - x1, dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(x - x1, y - y1);
  let t = ((x - x1) * dx + (y - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(x - (x1 + t * dx), y - (y1 + t * dy));
}

// Cek apakah titik (x,y) berada di dekat salah satu segmen garis
function isNearPath(x, y, segments, thickness = 14) {
  for (const seg of segments) {
    if (distToSegment(x, y, seg[0], seg[1], seg[2], seg[3]) <= thickness) return true;
  }
  return false;
}

// =====================================================================
// BENTUK ANGKA — koordinat di dalam bounding box 100×160
// =====================================================================
const DIGIT_SHAPES = {
  '0': [[15,20,85,20],[85,20,85,140],[85,140,15,140],[15,140,15,20]],
  '1': [[50,20,50,140],[30,40,50,20],[30,140,70,140]],
  '2': [[20,30,50,15],[50,15,80,30],[80,30,80,65],[80,65,20,140],[20,140,85,140]],
  '3': [[15,25,80,25],[80,25,50,75],[50,75,80,105],[80,105,80,135],[80,135,15,135]],
  '4': [[70,20,70,140],[70,20,15,100],[15,100,85,100]],
  '5': [[80,20,25,20],[25,20,25,75],[25,75,80,75],[80,75,80,135],[80,135,15,135]],
  '6': [[75,25,25,75],[25,75,25,135],[25,135,75,135],[75,135,75,75],[75,75,25,75]],
  '7': [[15,20,85,20],[85,20,45,140]],
  '8': [[50,20,25,45],[25,45,50,70],[50,70,75,45],[75,45,50,20],[50,70,20,105],[20,105,50,140],[50,140,80,105],[80,105,50,70]],
  '9': [[25,75,75,75],[75,75,75,25],[75,25,25,25],[25,25,25,75],[75,75,25,135]]
};

function getSegments(char, xOffset, yOffset, scaleX = 1.0, scaleY = 1.0) {
  const shape = DIGIT_SHAPES[char];
  if (!shape) return [];
  return shape.map(s => [
    s[0] * scaleX + xOffset, s[1] * scaleY + yOffset,
    s[2] * scaleX + xOffset, s[3] * scaleY + yOffset
  ]);
}

// =====================================================================
// PALET WARNA — beragam latar dan warna angka
// =====================================================================
const PALETTES = {
  // Pelat 1 — Demonstrasi hijau-merah klasik
  demo_green_red: {
    bg: ['#8DB56A', '#7A9F5B', '#69894D', '#A3C278'],
    digit: ['#D64E37', '#E8613F', '#F47D5B']
  },
  // Pelat 2 — Transformasi: latar coklat-abu, angka merah-olive
  trans_brown_olive: {
    bg: ['#8B7355', '#9E8565', '#7A6547', '#A6936F'],
    digitVisibleToCVD: ['#C8453A', '#DA5748'],
    digitHiddenToCVD: ['#A0B483', '#B8C995']
  },
  // Pelat 3 — Transformasi: latar biru-abu, angka oranye-teal
  trans_slate_orange: {
    bg: ['#6B7F8E', '#7F9BAD', '#546D7E', '#8FA9BC'],
    digitVisibleToCVD: ['#E8762A', '#F58C3C'],
    digitHiddenToCVD: ['#5A9999', '#6EAAAB']
  },
  // Pelat 4 — Vanishing: latar hijau gelap, angka merah cerah
  vanish_dark_green: {
    bg: ['#4A6741', '#5C7F52', '#3D5738', '#6E9463'],
    digit: ['#DC4545', '#E85A5A', '#F07070']
  },
  // Pelat 5 — Vanishing: latar ungu-abu, angka kuning-hijau
  vanish_purple_grey: {
    bg: ['#7A6B8A', '#8D7D9D', '#6A5B78', '#9A8BAD'],
    digit: ['#C8D44A', '#D8E460', '#B8C438']
  },
  // Pelat 6 — Hidden digit: latar merah-merah muda, angka hijau tersembunyi
  hidden_red_green: {
    bg: ['#C94040', '#D95252', '#E06060', '#B83030'],
    digit: ['#5A7A42', '#6E9455', '#4A6636']
  },
  // Pelat 7 — Hidden digit: latar coklat-oranye, angka hijau-abu
  hidden_brown_sage: {
    bg: ['#B07040', '#C48050', '#A06030', '#D4986A'],
    digit: ['#607A5A', '#738E6C', '#4E684A']
  },
  // Pelat 8 — Classification: latar abu-hijau netral, '5' merah, '3' violet
  class_neutral_rv: {
    bg: ['#7A8A78', '#8E9D8C', '#697869', '#A0B09E'],
    protanVisible: ['#C83535', '#DA4545'],
    deutanVisible: ['#8B5E9E', '#A070B8']
  },
  // Pelat 9  // Classification plate (Normal: 72, Protan: 2, Deutan: 7)
  class_bluegrey_mix: {
    bg: ['#6A7B8D', '#7D90A3', '#596A7B', '#90A5BA'],
    protanVisible: ['#D45070', '#E86080'],
    deutanVisible: ['#7AAA55', '#90BF6A']
  },
  // Pelat 10 — Transformasi: latar hijau-teal, angka merah-kuning
  trans_teal_warm: {
    bg: ['#3D8A7A', '#4E9E8C', '#2E7064', '#5EB0A0'],
    digitVisibleToCVD: ['#E05A30', '#F07048'],
    digitHiddenToCVD: ['#9BC87A', '#AEDB8D']
  },
  // Pelat 11 — Vanishing: latar merah-bata gelap, angka kuning-hijau
  vanish_brick_yellow: {
    bg: ['#8B3A2A', '#A04535', '#7A2E20', '#BC5545'],
    digit: ['#C8D855', '#D8E865', '#B0C040']
  },
  // Pelat 12 — Hidden: latar ungu-lavender, angka biru-teal tersembunyi
  hidden_lavender_teal: {
    bg: ['#8070A8', '#9080B8', '#6A5A98', '#A090C8'],
    digit: ['#30908A', '#40A09A', '#228080']
  },
  // Pelat 13 — Classification: latar coklat-tan netral, merah & biru-hijau
  class_tan_rb: {
    bg: ['#A09070', '#B0A080', '#907860', '#C0B090'],
    protanVisible: ['#B83030', '#C84040'],
    deutanVisible: ['#3080B0', '#4090C0']
  },
  // Pelat 14 — Transformasi: latar abu kebiruan, angka hijau-kuning & oranye
  trans_blue_grey_warm: {
    bg: ['#5A6878', '#6A7888', '#4A5868', '#7A8898'],
    digitVisibleToCVD: ['#E8922A', '#F8A23A'],
    digitHiddenToCVD: ['#78B058', '#88C068']
  }
};

// =====================================================================
// KONFIGURASI PELAT — 9 pelat dengan angka dan tipe yang bervariasi
// =====================================================================
const PLATE_CONFIGS = [
  // --- PELAT 1: Demonstrasi (semua orang melihat "12") ---
  {
    id: 1,
    answerNormal: '12', answerProtan: '12', answerDeutan: '12',
    plateType: 'demonstration', palette: 'demo_green_red',
    render(x, y) {
      const s1 = getSegments('1', 50, 70, 0.9, 0.9);
      const s2 = getSegments('2', 140, 70, 0.9, 0.9);
      return (isNearPath(x, y, s1) || isNearPath(x, y, s2)) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 2: Transformasi (Normal→"8", CVD→"3") ---
  {
    id: 2,
    answerNormal: '8', answerProtan: '3', answerDeutan: '3',
    plateType: 'transformation', palette: 'trans_brown_olive',
    render(x, y) {
      const seg3 = getSegments('3', 100, 70, 0.9, 0.9);
      const seg8 = getSegments('8', 100, 70, 0.9, 0.9);
      if (isNearPath(x, y, seg3)) return 'digitVisibleToCVD';
      if (isNearPath(x, y, seg8)) return 'digitHiddenToCVD';
      return 'bg';
    }
  },
  // --- PELAT 3: Transformasi (Normal→"16", CVD→"6") ---
  {
    id: 3,
    answerNormal: '16', answerProtan: '6', answerDeutan: '6',
    plateType: 'transformation', palette: 'trans_slate_orange',
    render(x, y) {
      // CVD hanya melihat "6"; Normal melihat "1" juga
      const seg6 = getSegments('6', 130, 65, 0.85, 0.85);
      const seg1 = getSegments('1', 55, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg6)) return 'digitVisibleToCVD'; // "6" terlihat CVD & normal
      if (isNearPath(x, y, seg1)) return 'digitHiddenToCVD';  // "1" hanya terlihat normal
      return 'bg';
    }
  },
  // --- PELAT 4: Vanishing (Normal→"5", CVD→tidak terlihat) ---
  {
    id: 4,
    answerNormal: '5', answerProtan: null, answerDeutan: null,
    plateType: 'vanishing', palette: 'vanish_dark_green',
    render(x, y) {
      const seg = getSegments('5', 100, 70, 0.9, 0.9);
      return isNearPath(x, y, seg) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 5: Vanishing (Normal→"74", CVD→tidak terlihat) ---
  {
    id: 5,
    answerNormal: '74', answerProtan: null, answerDeutan: null,
    plateType: 'vanishing', palette: 'vanish_purple_grey',
    render(x, y) {
      const seg7 = getSegments('7', 55, 65, 0.85, 0.85);
      const seg4 = getSegments('4', 140, 65, 0.85, 0.85);
      return (isNearPath(x, y, seg7) || isNearPath(x, y, seg4)) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 6: Hidden digit (Normal→tidak terlihat, CVD→"6") ---
  {
    id: 6,
    answerNormal: null, answerProtan: '6', answerDeutan: '6',
    plateType: 'hidden-digit', palette: 'hidden_red_green',
    render(x, y) {
      const seg = getSegments('6', 100, 70, 0.9, 0.9);
      return isNearPath(x, y, seg) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 7: Hidden digit (Normal→tidak terlihat, CVD→"45") ---
  {
    id: 7,
    answerNormal: null, answerProtan: '45', answerDeutan: '45',
    plateType: 'hidden-digit', palette: 'hidden_brown_sage',
    render(x, y) {
      const seg4 = getSegments('4', 55, 65, 0.85, 0.85);
      const seg5 = getSegments('5', 140, 65, 0.85, 0.85);
      return (isNearPath(x, y, seg4) || isNearPath(x, y, seg5)) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 8: Classification (Normal→"35", Protan→"5", Deutan→"3") ---
  {
    id: 8,
    answerNormal: '35', answerProtan: '5', answerDeutan: '3',
    plateType: 'classification', palette: 'class_neutral_rv',
    render(x, y) {
      const seg3 = getSegments('3', 55, 65, 0.85, 0.85);
      const seg5 = getSegments('5', 140, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg5)) return 'protanVisible'; // merah → Protan tidak lihat "3", hanya "5"
      if (isNearPath(x, y, seg3)) return 'deutanVisible'; // ungu → Deutan tidak lihat "5", hanya "3"
      return 'bg';
    }
  },
  // --- PELAT 9: Classification (Normal→"72", Protan→"2", Deutan→"7") ---
  {
    id: 9,
    answerNormal: '72', answerProtan: '2', answerDeutan: '7',
    plateType: 'classification', palette: 'class_bluegrey_mix',
    render(x, y) {
      const seg7 = getSegments('7', 55, 65, 0.85, 0.85);
      const seg2 = getSegments('2', 140, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg2)) return 'protanVisible';
      if (isNearPath(x, y, seg7)) return 'deutanVisible';
      return 'bg';
    }
  },
  // --- PELAT 10: Transformasi (Normal→"96", CVD→"9") latar teal ---
  {
    id: 10,
    answerNormal: '96', answerProtan: '9', answerDeutan: '9',
    plateType: 'transformation', palette: 'trans_teal_warm',
    render(x, y) {
      const seg9 = getSegments('9', 55, 65, 0.85, 0.85);
      const seg6 = getSegments('6', 140, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg9)) return 'digitVisibleToCVD'; // "9" terlihat CVD & normal
      if (isNearPath(x, y, seg6)) return 'digitHiddenToCVD';  // "6" hanya terlihat normal
      return 'bg';
    }
  },
  // --- PELAT 11: Vanishing (Normal→"3", CVD→tidak terlihat) latar bata ---
  {
    id: 11,
    answerNormal: '3', answerProtan: null, answerDeutan: null,
    plateType: 'vanishing', palette: 'vanish_brick_yellow',
    render(x, y) {
      const seg = getSegments('3', 100, 70, 0.9, 0.9);
      return isNearPath(x, y, seg) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 12: Hidden (Normal→tidak terlihat, CVD→"27") latar lavender ---
  {
    id: 12,
    answerNormal: null, answerProtan: '27', answerDeutan: '27',
    plateType: 'hidden-digit', palette: 'hidden_lavender_teal',
    render(x, y) {
      const seg2 = getSegments('2', 55, 65, 0.85, 0.85);
      const seg7 = getSegments('7', 140, 65, 0.85, 0.85);
      return (isNearPath(x, y, seg2) || isNearPath(x, y, seg7)) ? 'digit' : 'bg';
    }
  },
  // --- PELAT 13: Classification (Normal→"48", Protan→"8", Deutan→"4") latar tan ---
  {
    id: 13,
    answerNormal: '48', answerProtan: '8', answerDeutan: '4',
    plateType: 'classification', palette: 'class_tan_rb',
    render(x, y) {
      const seg4 = getSegments('4', 55, 65, 0.85, 0.85);
      const seg8 = getSegments('8', 140, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg8)) return 'protanVisible'; // merah → Protan lihat "8"
      if (isNearPath(x, y, seg4)) return 'deutanVisible'; // biru → Deutan lihat "4"
      return 'bg';
    }
  },
  // --- PELAT 14: Transformasi (Normal→"25", CVD→"5") latar abu-biru ---
  {
    id: 14,
    answerNormal: '25', answerProtan: '5', answerDeutan: '5',
    plateType: 'transformation', palette: 'trans_blue_grey_warm',
    render(x, y) {
      const seg5 = getSegments('5', 130, 65, 0.85, 0.85);
      const seg2 = getSegments('2', 52, 65, 0.85, 0.85);
      if (isNearPath(x, y, seg5)) return 'digitVisibleToCVD';
      if (isNearPath(x, y, seg2)) return 'digitHiddenToCVD';
      return 'bg';
    }
  }
];

// =====================================================================
// GENERATOR — menghasilkan titik-titik acak deterministik di tiap pelat
// =====================================================================
function generatePlates() {
  const result = [];

  for (const config of PLATE_CONFIGS) {
    const rand = createRandom(config.id * 7919 + 31337); // seed unik per pelat
    const dots = [];
    const maxAttempts = 4000;
    const plateRadius = 140;
    const centerX = 150;
    const centerY = 150;
    const palette = PALETTES[config.palette];

    for (let i = 0; i < maxAttempts; i++) {
      // Titik acak dalam lingkaran
      const r = plateRadius * Math.sqrt(rand());
      const theta = rand() * 2.0 * Math.PI;
      const x = centerX + r * Math.cos(theta);
      const y = centerY + r * Math.sin(theta);

      // Ukuran titik sedikit bervariasi per pelat (lebih kecil di pelat 2, lebih besar di pelat 5, dll.)
      const minR = 2.2 + (config.id % 3) * 0.3;
      const maxR = 6.5 + (config.id % 4) * 0.5;
      const dotRadius = minR + rand() * (maxR - minR);

      // Cek tabrakan antar titik
      let collides = false;
      for (const d of dots) {
        if (Math.hypot(x - d.x, y - d.y) < (dotRadius + d.radius + 1.0)) {
          collides = true;
          break;
        }
      }
      if (collides) continue;

      // Tentukan warna berdasarkan kategori
      const category = config.render(x, y);
      let color = '';

      switch (category) {
        case 'bg':
          color = palette.bg[Math.floor(rand() * palette.bg.length)];
          break;
        case 'digit':
          color = palette.digit[Math.floor(rand() * palette.digit.length)];
          break;
        case 'digitVisibleToCVD':
          color = palette.digitVisibleToCVD[Math.floor(rand() * palette.digitVisibleToCVD.length)];
          break;
        case 'digitHiddenToCVD':
          color = palette.digitHiddenToCVD[Math.floor(rand() * palette.digitHiddenToCVD.length)];
          break;
        case 'protanVisible':
          color = palette.protanVisible[Math.floor(rand() * palette.protanVisible.length)];
          break;
        case 'deutanVisible':
          color = palette.deutanVisible[Math.floor(rand() * palette.deutanVisible.length)];
          break;
        default:
          color = palette.bg[0];
      }

      dots.push({
        x: parseFloat(x.toFixed(2)),
        y: parseFloat(y.toFixed(2)),
        radius: parseFloat(dotRadius.toFixed(2)),
        color
      });
    }

    result.push({
      id: config.id,
      answerNormal: config.answerNormal,
      answerProtan: config.answerProtan,
      answerDeutan: config.answerDeutan,
      plateType: config.plateType,
      dots
    });
  }

  return result;
}

// =====================================================================
// TULIS OUTPUT KE data/plates.ts
// =====================================================================
const platesData = generatePlates();

const outputDir = path.join(__dirname, '..', 'data');
if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

const fileContent = `// Deterministic Ishihara-Style Color Vision Plates
// Generated automatically. Do not edit directly.

export interface Dot {
  x: number;
  y: number;
  radius: number;
  color: string;
}

export interface Plate {
  id: number;
  answerNormal: string | null;
  answerProtan: string | null;
  answerDeutan: string | null;
  plateType: "demonstration" | "transformation" | "vanishing" | "hidden-digit" | "classification";
  dots: Dot[];
}

export const plates: Plate[] = ${JSON.stringify(platesData, null, 2)};
`;

fs.writeFileSync(path.join(outputDir, 'plates.ts'), fileContent, 'utf-8');
console.log(`Successfully generated plates.ts — ${platesData.map(p => p.dots.length + ' dots').join(', ')}`);
