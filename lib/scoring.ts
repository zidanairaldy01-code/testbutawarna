import { plates } from "../data/plates";

export interface TestResult {
  diagnosis: string;
  confidence: number;
  normalScore: number;
  protanScore: number;
  deutanScore: number;
  explanation: string;
  recommendation: string;
  type: "normal" | "protan" | "deutan" | "red_green" | "inconclusive" | "calibration";
  easySummary: string;
  dailyImpact: {
    title: string;
    desc: string;
    icon: "traffic" | "chart" | "food" | "fashion" | "calibration";
  }[];
}

/**
 * Menormalisasi input pengguna dengan menghapus spasi dan karakter non-angka.
 * Ini menjamin perbandingan yang konsisten terlepas dari format input.
 * 
 * @param val String input mentah dari pengguna.
 * @returns String angka yang telah dibersihkan.
 */
function normalizeAnswer(val: string | null | undefined): string {
  if (!val) return "";
  const cleaned = val.trim().replace(/[^0-9]/g, ""); // extract only digits
  return cleaned;
}

/**
 * Mengevaluasi jawaban pengguna terhadap pola defisiensi penglihatan (normal, protan, deutan).
 * Menghitung skor kecocokan, metrik tingkat konsistensi, dan mengembalikan hasil diagnosis terjemahan.
 * 
 * @param answers Rekam kunci-nilai ID pelat dan respon string input pengguna.
 * @param language Bahasa lokal yang aktif ("en" | "id").
 * @returns TestResult yang berisi kategori diagnosis, penjelasan, dan tindakan yang disarankan.
 */
export function calculateDiagnosis(answers: Record<number, string>, language: "en" | "id" = "en"): TestResult {
  let normalMatches = 0;
  let protanMatches = 0;
  let deutanMatches = 0;

  plates.forEach((plate) => {
    const userAnswer = normalizeAnswer(answers[plate.id]);
    const expectedNormal = normalizeAnswer(plate.answerNormal);
    const expectedProtan = normalizeAnswer(plate.answerProtan);
    const expectedDeutan = normalizeAnswer(plate.answerDeutan);

    if (userAnswer === expectedNormal) normalMatches++;
    if (userAnswer === expectedProtan) protanMatches++;
    if (userAnswer === expectedDeutan) deutanMatches++;
  });

  const totalPlates = plates.length; // 9
  const normalScore = Math.round((normalMatches / totalPlates) * 100);
  const protanScore = Math.round((protanMatches / totalPlates) * 100);
  const deutanScore = Math.round((deutanMatches / totalPlates) * 100);

  const highestScore = Math.max(normalScore, protanScore, deutanScore);
  const confidence = Math.max(40, highestScore); // baseline confidence

  let diagnosis = "";
  let explanation = "";
  let recommendation = "";
  let type: "normal" | "protan" | "deutan" | "red_green" | "inconclusive" | "calibration" = "inconclusive";
  let easySummary = "";
  let dailyImpact: { title: string; desc: string; icon: "traffic" | "chart" | "food" | "fashion" | "calibration" }[] = [];

  const isEn = language === "en";

  if (normalScore >= 75) {
    type = "normal";
    diagnosis = isEn ? "Normal Color Vision" : "Visi Warna Normal";
    explanation = isEn
      ? "Your responses indicate standard color vision. You were able to distinguish patterns across all test plates accurately."
      : "Respon Anda menunjukkan penglihatan warna standar. Anda dapat membedakan pola di semua pelat tes secara akurat.";
    recommendation = isEn
      ? "No action is required. Keep in mind that display quality, brightness, and room lighting can affect online test accuracy."
      : "Tidak diperlukan tindakan. Ingatlah bahwa kualitas layar, kecerahan, dan pencahayaan ruangan dapat memengaruhi keakuratan tes online.";
    easySummary = isEn
      ? "Great news! Your color vision is functioning normally. You can easily distinguish between reds, greens, and other color spectrums."
      : "Kabar baik! Penglihatan warna Anda berfungsi dengan normal. Anda dapat dengan mudah membedakan warna merah, hijau, dan seluruh spektrum warna lainnya.";
    dailyImpact = isEn
      ? [
          { title: "Traffic & Road Signs", desc: "No difficulty reading stop lights or colored signs.", icon: "traffic" },
          { title: "Charts & Visual Data", desc: "Easy to read color-coded graphs, maps, and spreadsheets.", icon: "chart" },
          { title: "Food & Cooking", desc: "Quickly assess fruit ripeness or check if meat is cooked.", icon: "food" },
          { title: "Fashion & Design", desc: "Match outfits and styles accurately without mismatching.", icon: "fashion" }
        ]
      : [
          { title: "Lampu & Rambu Lalu Lintas", desc: "Tidak ada kesulitan membaca lampu merah-kuning-hijau atau rambu jalan.", icon: "traffic" },
          { title: "Grafik & Data Visual", desc: "Sangat mudah membaca diagram, peta, dan spreadsheet yang berkode warna.", icon: "chart" },
          { title: "Makanan & Memasak", desc: "Cepat mengenali tingkat kematangan buah atau memeriksa kematangan daging.", icon: "food" },
          { title: "Gaya Busana & Desain", desc: "Memadukan warna pakaian atau mendesain karya visual secara akurat.", icon: "fashion" }
        ];
  } else if (protanScore >= 65 && protanScore > deutanScore) {
    type = "protan";
    diagnosis = isEn ? "Possible Protan Deficiency" : "Kemungkinan Defisiensi Protan";
    explanation = isEn
      ? "Your results suggest a protan type color vision deficiency (Protanopia/Protanomaly). This is characterized by a reduced sensitivity to red light, making red look darker and harder to distinguish from greens and browns."
      : "Hasil Anda menunjukkan defisiensi warna tipe protan (Protanopia/Protanomali). Ini ditandai dengan berkurangnya sensitivitas terhadap cahaya merah, membuat warna merah tampak lebih gelap dan lebih sulit dibedakan dari warna hijau dan cokelat.";
    recommendation = isEn
      ? "We strongly recommend scheduling an appointment with an optometrist or ophthalmologist for a comprehensive clinical exam (such as a physical Ishihara plate book or anomaloscope)."
      : "Kami sangat menyarankan untuk menjadwalkan janji temu dengan dokter mata untuk pemeriksaan klinis yang komprehensif (seperti buku pelat Ishihara fisik atau anomaloskop).";
    easySummary = isEn
      ? "You have a reduced sensitivity to red light. Reds may appear darker, duller, or look similar to green and brown."
      : "Sensitivitas mata Anda terhadap cahaya merah berkurang. Warna merah mungkin tampak lebih gelap, kusam, atau terlihat mirip dengan warna hijau dan cokelat.";
    dailyImpact = isEn
      ? [
          { title: "Traffic Lights", desc: "Red lights may appear dim or dark. Focus on light position (top/bottom).", icon: "traffic" },
          { title: "Color-Coded Charts", desc: "Reds, dark greens, and browns can blend together. Use patterns or labels.", icon: "chart" },
          { title: "Fruit & Food Ripeness", desc: "Hard to spot red fruits (like berries) against green leaves.", icon: "food" },
          { title: "Choosing Clothes", desc: "Purple can look like blue, and red can look like black. Ask for confirmation.", icon: "fashion" }
        ]
      : [
          { title: "Lampu Lalu Lintas", desc: "Lampu merah mungkin terlihat redup atau gelap. Fokus pada posisi lampu (atas/bawah).", icon: "traffic" },
          { title: "Bagan Berkode Warna", desc: "Warna merah, hijau tua, dan cokelat dapat membaur. Gunakan bantuan label.", icon: "chart" },
          { title: "Kematangan Buah", desc: "Sulit melihat buah merah (seperti stroberi) di sela daun hijau.", icon: "food" },
          { title: "Memadukan Pakaian", desc: "Warna ungu bisa tampak biru, dan merah bisa tampak hitam. Minta pendapat lain.", icon: "fashion" }
        ];
  } else if (deutanScore >= 65 && deutanScore > protanScore) {
    type = "deutan";
    diagnosis = isEn ? "Possible Deutan Deficiency" : "Kemungkinan Defisiensi Deutan";
    explanation = isEn
      ? "Your results suggest a deutan type color vision deficiency (Deuteranopia/Deuteranomaly). This is the most common form of color blindness, causing difficulty distinguishing between green, red, brown, and orange hues."
      : "Hasil Anda menunjukkan defisiensi warna tipe deutan (Deuteranopia/Deuteranomali). Ini adalah bentuk buta warna yang paling umum, menyebabkan kesulitan membedakan antara warna hijau, merah, cokelat, dan oranye.";
    recommendation = isEn
      ? "We strongly recommend scheduling an appointment with an optometrist or ophthalmologist for a comprehensive clinical exam (such as a physical Ishihara plate book or anomaloscope)."
      : "Kami sangat menyarankan untuk menjadwalkan janji temu dengan dokter mata untuk pemeriksaan klinis yang komprehensif (seperti buku pelat Ishihara fisik atau anomaloskop).";
    easySummary = isEn
      ? "You have a reduced sensitivity to green light. This is the most common form of color deficiency, making greens, reds, and browns look similar."
      : "Sensitivitas mata Anda terhadap cahaya hijau berkurang. Ini adalah bentuk buta warna yang paling umum, membuat warna hijau, merah, dan cokelat terlihat mirip.";
    dailyImpact = isEn
      ? [
          { title: "Traffic Signals", desc: "Green lights may appear very pale or whitish. Red and amber are distinct.", icon: "traffic" },
          { title: "Graphs & Dashboards", desc: "Green and yellow, or green and red, might look similar. Lean on tooltips.", icon: "chart" },
          { title: "Groceries & Cooking", desc: "Difficulty distinguishing green and yellow bananas, or cooking ground beef.", icon: "food" },
          { title: "Styling & Design", desc: "Greens, olives, and browns can overlap. Clothing labels help a lot.", icon: "fashion" }
        ]
      : [
          { title: "Rambu Lalu Lintas", desc: "Lampu hijau mungkin tampak sangat pucat atau hampir putih. Merah/kuning terlihat jelas.", icon: "traffic" },
          { title: "Grafik & Dasbor", desc: "Hijau-kuning atau hijau-merah mungkin terlihat mirip. Andalkan tooltip/label.", icon: "chart" },
          { title: "Belanja & Memasak", desc: "Kesulitan membedakan pisang hijau dan kuning, atau memasak daging giling.", icon: "food" },
          { title: "Busana & Gaya", desc: "Warna hijau, zaitun, dan cokelat dapat tumpang tindih. Label pakaian sangat membantu.", icon: "fashion" }
        ];
  } else if (protanScore >= 55 && deutanScore >= 55) {
    type = "red_green";
    diagnosis = isEn ? "Red-Green Color Vision Deficiency" : "Defisiensi Warna Merah-Hijau";
    explanation = isEn
      ? "Your results show characteristics of red-green color vision deficiency, with strong alignment to both protan and deutan profiles."
      : "Hasil Anda menunjukkan karakteristik defisiensi visi warna merah-hijau, dengan keselarasan yang kuat dengan profil protan dan deutan.";
    recommendation = isEn
      ? "We strongly recommend seeking a professional evaluation from an eye care specialist to obtain an accurate diagnosis and understand your specific vision profile."
      : "Kami sangat menyarankan untuk mencari evaluasi profesional dari dokter mata untuk mendapatkan diagnosis yang akurat dan memahami profil visi Anda secara spesifik.";
    easySummary = isEn
      ? "You show signs of red-green color deficiency, meaning your eyes have difficulty distinguishing between red, green, orange, and brown hues."
      : "Anda menunjukkan tanda-tanda defisiensi warna merah-hijau, yang berarti mata Anda kesulitan membedakan antara nuansa warna merah, hijau, jingga, dan cokelat.";
    dailyImpact = isEn
      ? [
          { title: "Traffic Awareness", desc: "Both red and green signals can be confusing. Rely heavily on lighting positions.", icon: "traffic" },
          { title: "Complex Visual Data", desc: "Color coding with red/green/brown is hard to read. Use high-contrast settings.", icon: "chart" },
          { title: "Food Selection", desc: "Freshness and ripeness of red/green produce or meat checking is less reliable.", icon: "food" },
          { title: "Color Matching", desc: "Avoid mixing similar tones blindly. Use color identifier apps.", icon: "fashion" }
        ]
      : [
          { title: "Kewaspadaan Lalu Lintas", desc: "Lampu merah dan hijau bisa membingungkan. Andalkan posisi lampu (atas/bawah).", icon: "traffic" },
          { title: "Data Visual Kompleks", desc: "Pengodean warna merah/hijau/cokelat sulit dibaca. Gunakan mode kontras tinggi.", icon: "chart" },
          { title: "Pemilihan Makanan", desc: "Tingkat kesegaran sayur merah/hijau atau kematangan daging sulit dinilai sendiri.", icon: "food" },
          { title: "Pencocokan Warna", desc: "Hindari memadukan warna senada secara acak. Gunakan aplikasi pendeteksi warna.", icon: "fashion" }
        ];
  } else {
    type = "inconclusive";
    diagnosis = isEn ? "Inconclusive Result" : "Hasil Tidak Konklusif";
    explanation = isEn
      ? "The test results were mixed or didn't match a clear deficiency profile. This could be due to uncalibrated screen brightness, active night mode, reflections, or random key entries."
      : "Hasil tes bercampur atau tidak cocok dengan profil defisiensi yang jelas. Ini bisa disebabkan oleh kecerahan layar yang tidak dikalibrasi, mode malam yang aktif, pantulan cahaya, atau entri tombol acak.";
    recommendation = isEn
      ? "Ensure your screen has no blue light filters active, check that your environment is well-lit, and try taking the test again. If you suspect any vision issues, please consult an eye care professional."
      : "Pastikan layar Anda tidak memiliki filter cahaya biru yang aktif, periksa bahwa ruangan Anda cukup terang, dan coba lakukan tes kembali. Jika Anda mencurigai adanya masalah penglihatan, silakan hubungi profesional perawatan mata.";
    easySummary = isEn
      ? "The test results were mixed and did not match a clear profile. This might be due to screen settings, lighting, or reflections."
      : "Hasil tes bercampur dan tidak cocok dengan profil yang jelas. Ini bisa disebabkan oleh kecerahan layar, cahaya, atau pantulan.";
    dailyImpact = isEn
      ? [
          { title: "Screen Calibration", desc: "Check if night shift or warm color temperature filters are currently active.", icon: "calibration" },
          { title: "Environmental Light", desc: "Avoid strong glare, shadows, or direct sunlight on your device screen.", icon: "chart" },
          { title: "Display Brightness", desc: "Set brightness to at least 50% so subtle color contrasts are visible.", icon: "traffic" },
          { title: "Focused Pace", desc: "Take your time for each plate (8s limit) without rushing or clicking randomly.", icon: "fashion" }
        ]
      : [
          { title: "Kalibrasi Layar", desc: "Periksa apakah mode malam (Night Light) atau filter warna hangat sedang aktif.", icon: "calibration" },
          { title: "Cahaya Sekitar", desc: "Hindari silau yang kuat, bayangan, atau sinar matahari langsung pada layar.", icon: "chart" },
          { title: "Kecerahan Layar", desc: "Atur kecerahan minimal 50% agar kontras warna yang halus dapat terlihat.", icon: "traffic" },
          { title: "Kecepatan yang Fokus", desc: "Gunakan waktu Anda di setiap pelat (batas 8 detik) tanpa terburu-buru.", icon: "fashion" }
        ];
  }

  // Double check demonstration plate
  const demoUser = normalizeAnswer(answers[1]);
  if (demoUser && demoUser !== "12") {
    return {
      diagnosis: isEn ? "Inconclusive Result (Calib. Issue)" : "Hasil Tidak Konklusif (Masalah Kalibrasi)",
      confidence: 30,
      normalScore,
      protanScore,
      deutanScore,
      explanation: isEn
        ? "You did not answer the calibration plate correctly. This plate is visible to all vision types, suggesting that screen brightness, calibration, or interface navigation issues prevented an accurate screening."
        : "Anda tidak menjawab pelat kalibrasi dengan benar. Pelat ini terlihat oleh semua tipe penglihatan, menunjukkan bahwa kecerahan layar, kalibrasi, atau masalah navigasi antarmuka mencegah pemeriksaan skrining yang akurat.",
      recommendation: isEn
        ? "Please reset and run the test under standard lighting conditions, ensuring your screen brightness is set to comfortable levels."
        : "Harap atur ulang dan jalankan tes di bawah kondisi pencahayaan standar, memastikan kecerahan layar Anda diatur ke tingkat yang nyaman.",
      type: "calibration",
      easySummary: isEn
        ? "You did not answer the calibration plate correctly. This plate is designed to be easily read by everyone, indicating a screen or navigation issue."
        : "Anda tidak menjawab pelat kalibrasi dengan benar. Pelat ini dirancang agar mudah dibaca oleh semua orang, menandakan masalah layar atau navigasi.",
      dailyImpact: isEn
        ? [
            { title: "Screen Calibration", desc: "Check if night shift or warm color temperature filters are currently active.", icon: "calibration" },
            { title: "Environmental Light", desc: "Avoid strong glare, shadows, or direct sunlight on your device screen.", icon: "chart" },
            { title: "Display Brightness", desc: "Set brightness to at least 50% so subtle color contrasts are visible.", icon: "traffic" },
            { title: "Focused Pace", desc: "Take your time for each plate (8s limit) without rushing or clicking randomly.", icon: "fashion" }
          ]
        : [
            { title: "Kalibrasi Layar", desc: "Periksa apakah mode malam (Night Light) atau filter warna hangat sedang aktif.", icon: "calibration" },
            { title: "Cahaya Sekitar", desc: "Hindari silau yang kuat, bayangan, atau sinar matahari langsung pada layar.", icon: "chart" },
            { title: "Kecerahan Layar", desc: "Atur kecerahan minimal 50% agar kontras warna yang halus dapat terlihat.", icon: "traffic" },
            { title: "Kecepatan yang Fokus", desc: "Gunakan waktu Anda di setiap pelat (batas 8 detik) tanpa terburu-buru.", icon: "fashion" }
          ]
    };
  }

  return {
    diagnosis,
    confidence,
    normalScore,
    protanScore,
    deutanScore,
    explanation,
    recommendation,
    type,
    easySummary,
    dailyImpact
  };
}
