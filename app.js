/**
 * HSG English Master — Interactive Gifted Student Exam Practice Platform
 * Designed by Mike Pham Bá Hong Son - Google for Education Innovator
 * 100% Client-Side LocalStorage Isolation for Independent Student Practice
 * Multi-Exam Architecture with Socratic Hints, Audio Listening & Mermaid Mindmaps
 */

const GLOBAL_PROFILE_KEY = "hsg_global_student_profile_v1";
const LEGACY_STORAGE_KEY = "hsg_24hanoi_student_state_v1";

const TESTS_MANIFEST_DEFAULT = [
  {
    id: "26-cantho",
    code: "26cantho",
    category: "tuyen10",
    category_label: "Tuyển 10",
    title: "Kỳ thi Tuyển sinh Lớp 10 THPT Chuyên TP. Cần Thơ (Năm học 2026 - 2027)",
    short_title: "Chuyên Cần Thơ 2026 (Tuyển 10)",
    badge: "Mới nhất",
    date: "2026 - 2027",
    dataFile: "data/26cantho.json",
    pdfDriveId: "1ob5AZTUZdagiLqNmZLcSU3EcHASGWVaY",
    pdfPreviewUrl: "https://drive.google.com/file/d/1ob5AZTUZdagiLqNmZLcSU3EcHASGWVaY/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1ob5AZTUZdagiLqNmZLcSU3EcHASGWVaY/view",
    pdfPath: "https://drive.google.com/file/d/1ob5AZTUZdagiLqNmZLcSU3EcHASGWVaY/preview",
    pdfFolderUrl: "https://drive.google.com/drive/folders/1oDPzCujIF8IYqdXTF_1YKUU-QtjCMFMx",
    poster: "poster.png",
    total_questions: 91,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/cantho26_part1.mp3",
    audio_part2: "audio/cantho26_part2.mp3",
    audio_part3: "audio/cantho26_part3.mp3",
    storageKey: "hsg_26cantho_student_state_v1",
    description: "Đề thi chính thức Tuyển sinh Lớp 10 THPT Chuyên TP. Cần Thơ năm học 2026–2027 (29/06/2026 — 150 phút, 100đ): Listening 3 phần kèm Audio MP3 & Transcript, Word Form The Microwave, IELTS Matching Headings (Gender Gap), Open Cloze A Mistake, KWT 3–7 từ & Bài luận Y tế."
  },
  {
    id: "26-haiphong",
    code: "26haiphong",
    category: "tuyen10",
    category_label: "Tuyển 10",
    title: "Kỳ thi Chọn HSG Thành phố Cấp THCS Hải Phòng — Luyện Tuyển 10 (Năm học 2025 - 2026 — Mã đề 806)",
    short_title: "Hải Phòng 25-26 (Tuyển 10)",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/26haiphong.json",
    pdfDriveId: "1bXYo-H8IP8tEzmjXIjnmvBQrReez8pD4",
    pdfPreviewUrl: "https://drive.google.com/file/d/1bXYo-H8IP8tEzmjXIjnmvBQrReez8pD4/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1bXYo-H8IP8tEzmjXIjnmvBQrReez8pD4/view",
    pdfPath: "https://drive.google.com/file/d/1bXYo-H8IP8tEzmjXIjnmvBQrReez8pD4/preview",
    poster: "poster.png",
    total_questions: 80,
    time_minutes: 90,
    has_audio: true,
    audio_part1: "audio/haiphong26_part1.mp3",
    audio_part2: "audio/haiphong26_part2.mp3",
    audio_part3: "audio/haiphong26_part3.mp3",
    storageKey: "hsg_26haiphong_student_state_v1",
    description: "Đề thi Hải Phòng năm học 2025–2026 (Mã đề 806, nhóm Tuyển 10 — 90 phút, 80 câu trắc nghiệm): Listening 3 phần kèm Audio MP3 & Transcript, Phonology, Lexico-Grammar C1/C2, Guided Cloze AI Art & Làng nghề Việt Nam, Đọc hiểu TikTok Challenges & Writing GDPT 2018."
  },
  {
    id: "26-phanboichau",
    code: "26phanboichau",
    category: "tuyen10",
    category_label: "Tuyển 10",
    title: "Kỳ thi Tuyển sinh vào Lớp 10 Trường THPT Chuyên Phan Bội Châu — Nghệ An (Năm học 2026 - 2027)",
    short_title: "Chuyên Phan Bội Châu 2026 (Tuyển 10)",
    badge: "Chính thức",
    date: "2026 - 2027",
    dataFile: "data/26phanboichau.json",
    pdfDriveId: "1jQwFQ765yhhO5Bql91pmiXYnhqnA5f0s",
    pdfPreviewUrl: "https://drive.google.com/file/d/1jQwFQ765yhhO5Bql91pmiXYnhqnA5f0s/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1jQwFQ765yhhO5Bql91pmiXYnhqnA5f0s/view",
    pdfPath: "https://drive.google.com/file/d/1jQwFQ765yhhO5Bql91pmiXYnhqnA5f0s/preview",
    poster: "poster.png",
    total_questions: 102,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/pbc26_listening.mp3",
    storageKey: "hsg_26phanboichau_student_state_v1",
    description: "Đề thi chính thức Tuyển sinh vào Lớp 10 THPT Chuyên Phan Bội Châu — Sở GD&ĐT Nghệ An 2026–2027 (150 phút, 200đ) gồm Full CD Audio Listening A–H & MCQ, Sửa lỗi sai Line 1–18, Word Form E-Learning, Open Cloze C2, Đọc hiểu Adolescent Sleep + Digital Adolescent & Thư/Luận AI."
  },
  {
    id: "26-phutho",
    code: "26phutho",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Lớp 9 THCS Cấp Tỉnh Phú Thọ (Năm học 2025 - 2026)",
    short_title: "Phú Thọ 2026 (HSG 9)",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/26phutho.json",
    pdfDriveId: "1042QEU0nH1-V7AHOKWzktM5-Ip7pgGwV",
    pdfPreviewUrl: "https://drive.google.com/file/d/1042QEU0nH1-V7AHOKWzktM5-Ip7pgGwV/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1042QEU0nH1-V7AHOKWzktM5-Ip7pgGwV/view",
    pdfPath: "https://drive.google.com/file/d/1042QEU0nH1-V7AHOKWzktM5-Ip7pgGwV/preview",
    poster: "poster.png",
    total_questions: 91,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/phutho26_part1.mp3",
    audio_part2: "audio/phutho26_part2.mp3",
    audio_part3: "audio/phutho26_part3.mp3",
    storageKey: "hsg_26phutho_student_state_v1",
    description: "Đề thi chính thức HSG Cấp Tỉnh Lớp 9 Phú Thọ ngày 03/02/2026 (150 phút, thang 20.0đ) gồm Audio Listening 3 phần & Transcript, Ngữ âm & Trọng âm, Word Form Asthma, Sửa lỗi sai, Đọc hiểu Classical Music / Future of Food / Dying Languages & Đoạn văn 150-200 từ."
  },
  {
    id: "25-thanhhoa",
    code: "25thanhhoa",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Cấp Tỉnh Lớp 9 Thanh Hóa (Năm học 2025 - 2026)",
    short_title: "Thanh Hóa 25-26 (HSG 9)",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/25thanhhoa.json",
    pdfDriveId: "17C8u5FfQuwJRjRx8OEUe6a0I7yPbfdVc",
    pdfPreviewUrl: "https://drive.google.com/file/d/17C8u5FfQuwJRjRx8OEUe6a0I7yPbfdVc/preview",
    pdfViewUrl: "https://drive.google.com/file/d/17C8u5FfQuwJRjRx8OEUe6a0I7yPbfdVc/view",
    pdfPath: "https://drive.google.com/file/d/17C8u5FfQuwJRjRx8OEUe6a0I7yPbfdVc/preview",
    poster: "poster.png",
    total_questions: 91,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/thanhhoa25_part1.mp3",
    audio_part2: "audio/thanhhoa25_part2.mp3",
    audio_part3: "audio/thanhhoa25_part3.mp3",
    storageKey: "hsg_25thanhhoa_student_state_v1",
    description: "Đề thi chính thức HSG Cấp Tỉnh Lớp 9 Thanh Hóa năm học 2025 - 2026 (150 phút, 100 điểm) gồm Audio Listening 3 phần & Transcript, Ngữ âm, Ngữ pháp & Sửa lỗi sai Homework, Đọc hiểu 'Mưa Đỏ' / Happiness / Leadership & Đoạn văn School Violence."
  },
  {
    id: "26-bacninh",
    code: "26bacninh",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Cấp Tỉnh Lớp 9 Bắc Ninh (Năm học 2025 - 2026)",
    short_title: "Bắc Ninh 2026 (HSG 9)",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/26bacninh.json",
    pdfDriveId: "1Sy4hAVeBjN0_J3dzxU7MFfhFv95kUF6V",
    pdfPreviewUrl: "https://drive.google.com/file/d/1Sy4hAVeBjN0_J3dzxU7MFfhFv95kUF6V/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1Sy4hAVeBjN0_J3dzxU7MFfhFv95kUF6V/view",
    pdfPath: "https://drive.google.com/file/d/1Sy4hAVeBjN0_J3dzxU7MFfhFv95kUF6V/preview",
    poster: "poster.png",
    total_questions: 106,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/bacninh26_part1.mp3",
    audio_part2: "audio/bacninh26_part2.mp3",
    audio_part3: "audio/bacninh26_part3.mp3",
    storageKey: "hsg_26bacninh_student_state_v1",
    description: "Đề thi chính thức HSG Cấp Tỉnh Lớp 9 Bắc Ninh năm học 2025 - 2026 (150 phút, thang 20.0đ) gồm Audio Listening 3 phần & Transcript, Word Form, Sửa lỗi sai Virtual Doctors, Đọc hiểu AI Slop/Nhân học & Essay Band 9."
  },
  {
    id: "26-nghean",
    code: "26nghean",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Tỉnh Lớp 9 Nghệ An (Năm học 2025 - 2026 — Bảng A)",
    short_title: "Nghệ An 2026 (HSG 9)",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/26nghean.json",
    pdfDriveId: "17g8Ot_nUu842UeRpB9rVAKuLQTl1Uf39",
    pdfPreviewUrl: "https://drive.google.com/file/d/17g8Ot_nUu842UeRpB9rVAKuLQTl1Uf39/preview",
    pdfViewUrl: "https://drive.google.com/file/d/17g8Ot_nUu842UeRpB9rVAKuLQTl1Uf39/view",
    pdfPath: "https://drive.google.com/file/d/17g8Ot_nUu842UeRpB9rVAKuLQTl1Uf39/preview",
    poster: "poster.png",
    total_questions: 107,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/nghean26_part1.mp3",
    audio_part2: "audio/nghean26_part2.mp3",
    audio_part3: "audio/nghean26_part3.mp3",
    storageKey: "hsg_26nghean_student_state_v1",
    description: "Đề thi chính thức HSG Tỉnh Lớp 9 Nghệ An năm học 2025 - 2026 (Bảng A, 150 phút) gồm Audio Listening 3 phần & Transcript, Sửa lỗi sai, Đọc hiểu AI/Bán dẫn, Viết thư & Luận kèm gợi ý 4 tầng Socratic 0-leak và Mermaid Mindmap."
  },
  {
    id: "b2-placement",
    code: "b2placement",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Lọc Đầu vào Trình độ B2 Chương trình Destination B2 Đề thi Chính thức — Mã đề 201",
    short_title: "Lọc B2 Đề 01",
    badge: "Chính thức",
    date: "2025 - 2026",
    dataFile: "data/b2placement.json",
    pdfPath: "pdf/b2-loc-dau-vao-01.pdf",
    poster: "poster.png",
    total_questions: 80,
    time_minutes: 90,
    has_audio: true,
    audio_part1: "audio/b2_part1.mp3",
    audio_part2: "audio/b2_part2.mp3",
    storageKey: "hsg_b2placement_student_state_v1",
    description: "Đề thi lọc đầu vào chuyên sâu B2 chuẩn cấu trúc Destination B2 (80 câu - 90 phút) kèm Audio Listening Part 1 & 2, hướng dẫn giải thích 4 tầng Socratic chuẩn 0-leak và Mermaid Mindmap."
  },
  {
    id: "24-hanoi",
    code: "24hanoi",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Lớp 9 TP. Hà Nội (Năm học 2023 - 2024)",
    short_title: "Hà Nội 2024 (HSG 9)",
    badge: "Chính thức",
    date: "2024",
    dataFile: "data/24hanoi.json",
    pdfPath: "pdf/24-hanoi-de-thi.pdf",
    poster: "poster.png",
    total_questions: 105,
    time_minutes: 150,
    has_audio: true,
    audio_part1: "audio/part1.mp3",
    audio_part2: "audio/part2.mp3",
    storageKey: "hsg_24hanoi_student_state_v1",
    description: "Đề thi chính thức HSG Tiếng Anh Lớp 9 Thành phố Hà Nội năm 2024 kèm Audio Listening Part 1 & 2, hướng dẫn giải thích 4 tầng Socratic, bẫy ngữ pháp và Mermaid Mindmap."
  },
  {
    id: "23-hcm",
    code: "23hcm",
    category: "hsg9",
    category_label: "HSG 9",
    title: "Kỳ thi Chọn Học sinh Giỏi Lớp 9 TP. Hồ Chí Minh (Năm học 2022 - 2023)",
    short_title: "TP.HCM 2023 (HSG 9)",
    badge: "Chính thức",
    date: "2023",
    dataFile: "data/23hcm.json",
    pdfDriveId: "1rJnBe82HIt7HPS1dEW3cK3JedkntBzFr",
    pdfPreviewUrl: "https://drive.google.com/file/d/1rJnBe82HIt7HPS1dEW3cK3JedkntBzFr/preview",
    pdfViewUrl: "https://drive.google.com/file/d/1rJnBe82HIt7HPS1dEW3cK3JedkntBzFr/view",
    pdfPath: "https://drive.google.com/file/d/1rJnBe82HIt7HPS1dEW3cK3JedkntBzFr/preview",
    poster: "poster.png",
    total_questions: 110,
    time_minutes: 120,
    has_audio: false,
    storageKey: "hsg_23hcm_student_state_v1",
    description: "Đề thi chính thức HSG Tiếng Anh Lớp 9 TP. Hồ Chí Minh năm học 2022 - 2023 có đáp án chính thức Sở GD&ĐT, hướng dẫn giải thích 4 tầng Socratic, bẫy ngữ pháp và sơ đồ tư duy Mermaid."
  }
];

// Determine initial test ID from URL params or local preference
function detectInitialTestId() {
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const paramTest = urlParams.get("test");
    if (paramTest) {
      const clean = paramTest.toLowerCase().replace(/[^a-z0-9]/g, "");
      if (clean.includes("26cantho") || clean.includes("cantho")) return "26-cantho";
      if (clean.includes("26haiphong") || clean.includes("haiphong")) return "26-haiphong";
      if (clean.includes("26phanboichau") || clean.includes("phanboichau") || clean.includes("pbc")) return "26-phanboichau";
      if (clean.includes("26phutho") || clean.includes("phutho")) return "26-phutho";
      if (clean.includes("25thanhhoa") || clean.includes("thanhhoa")) return "25-thanhhoa";
      if (clean.includes("26bacninh") || clean.includes("bacninh")) return "26-bacninh";
      if (clean.includes("26nghean") || clean.includes("nghean")) return "26-nghean";
      if (clean.includes("b2") || clean.includes("placement") || clean.includes("loc")) return "b2-placement";
      if (clean.includes("23hcm") || clean.includes("hcm")) return "23-hcm";
      if (clean.includes("24hanoi") || clean.includes("hanoi")) return "24-hanoi";
      return paramTest;
    }
    const hash = window.location.hash || "";
    if (hash.includes("26cantho") || hash.includes("cantho")) return "26-cantho";
    if (hash.includes("26haiphong") || hash.includes("haiphong")) return "26-haiphong";
    if (hash.includes("26phanboichau") || hash.includes("phanboichau") || hash.includes("pbc")) return "26-phanboichau";
    if (hash.includes("26phutho") || hash.includes("phutho")) return "26-phutho";
    if (hash.includes("25thanhhoa") || hash.includes("thanhhoa")) return "25-thanhhoa";
    if (hash.includes("26bacninh") || hash.includes("bacninh")) return "26-bacninh";
    if (hash.includes("26nghean") || hash.includes("nghean")) return "26-nghean";
    if (hash.includes("b2") || hash.includes("placement") || hash.includes("loc")) return "b2-placement";
    if (hash.includes("23hcm") || hash.includes("hcm")) return "23-hcm";
    if (hash.includes("24hanoi") || hash.includes("hanoi")) return "24-hanoi";

    const saved = localStorage.getItem("hsg_selected_test_id");
    if (saved) return saved;
  } catch (e) {}
  return "26-cantho";
}

// Application State
const App = {
  testsManifest: (window.TESTS_MANIFEST && window.TESTS_MANIFEST.length) ? window.TESTS_MANIFEST : TESTS_MANIFEST_DEFAULT,
  activeTestId: detectInitialTestId(),
  activeExamGroup: "all",
  activeTest: null,
  db: null,
  activeModuleCode: "LISTENING_PHONETICS",
  questions: [],
  currentIndex: 0,
  currentQuestion: null,
  selectedChoice: null,
  eliminatorMode: false,
  timerInterval: null,
  timerRunning: false, // Default paused until student starts practice
  manualPause: false,  // Student clicked pause button manually
  timerHidden: false,
  pdfViewerMode: "local",
  notebookFilterStatus: "all",
  notebookSearchQuery: "",
  editingLogId: null,
  vocabFilterStatus: "all",
  vocabSearchQuery: "",
  activeNotebookTab: "vocab",
  personalFcIndex: 0,
  personalFcList: [],
  feedbacks: [],
  currentFeedbackContext: null,
  lastMailtoUrl: null,

  // Student Personal State (Loaded from localStorage)
  studentState: {
    student_name: "",
    student_email: "",
    student_target: "Giải Nhất",
    active_module: "LISTENING_PHONETICS",
    active_q_index: 0,
    attempts: {}, // [qid]: { attempts: [], status: "unanswered", efficiency: 0.0, marked: false, eliminated: [] }
    error_logs: [],
    vocab_notes: [],
    timer_seconds: {
      "LISTENING_PHONETICS": 30 * 60,
      "LEXICO_GRAMMAR": 45 * 60,
      "READING_COMPREHENSION": 45 * 60,
      "WRITING_TRANSFORMATION": 30 * 60,
      "ALL": 150 * 60
    }
  }
};

function getActiveTestMeta() {
  const match = (App.testsManifest || []).find(t => t.id === App.activeTestId || t.code === App.activeTestId);
  return match || App.testsManifest[0] || TESTS_MANIFEST_DEFAULT[0];
}

function getInitialTimerForTest(testMeta) {
  const meta = testMeta || getActiveTestMeta();
  if (meta && (meta.id === "26-cantho" || meta.code === "26cantho")) {
    return {
      "LISTENING_PHONETICS": 25 * 60,
      "LEXICO_GRAMMAR": 35 * 60,
      "READING_COMPREHENSION": 50 * 60,
      "WRITING_TRANSFORMATION": 40 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "26-haiphong" || meta.code === "26haiphong")) {
    return {
      "LISTENING_PHONETICS": 20 * 60,
      "LEXICO_GRAMMAR": 20 * 60,
      "READING_COMPREHENSION": 30 * 60,
      "WRITING_TRANSFORMATION": 20 * 60,
      "ALL": 90 * 60
    };
  }
  if (meta && (meta.id === "26-phanboichau" || meta.code === "26phanboichau")) {
    return {
      "LISTENING_PHONETICS": 30 * 60,
      "LEXICO_GRAMMAR": 25 * 60,
      "READING_COMPREHENSION": 50 * 60,
      "WRITING_TRANSFORMATION": 45 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "26-phutho" || meta.code === "26phutho")) {
    return {
      "LISTENING_PHONETICS": 25 * 60,
      "LEXICO_GRAMMAR": 35 * 60,
      "READING_COMPREHENSION": 50 * 60,
      "WRITING_TRANSFORMATION": 40 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "25-thanhhoa" || meta.code === "25thanhhoa")) {
    return {
      "LISTENING_PHONETICS": 30 * 60,
      "LEXICO_GRAMMAR": 35 * 60,
      "READING_COMPREHENSION": 50 * 60,
      "WRITING_TRANSFORMATION": 35 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "26-bacninh" || meta.code === "26bacninh")) {
    return {
      "LISTENING_PHONETICS": 25 * 60,
      "LEXICO_GRAMMAR": 35 * 60,
      "READING_COMPREHENSION": 50 * 60,
      "WRITING_TRANSFORMATION": 40 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "26-nghean" || meta.code === "26nghean")) {
    return {
      "LISTENING_PHONETICS": 35 * 60,
      "LEXICO_GRAMMAR": 20 * 60,
      "READING_COMPREHENSION": 55 * 60,
      "WRITING_TRANSFORMATION": 40 * 60,
      "ALL": 150 * 60
    };
  }
  if (meta && (meta.id === "b2-placement" || meta.code === "b2placement")) {
    return {
      "LISTENING_PHONETICS": 15 * 60,
      "LEXICO_GRAMMAR": 25 * 60,
      "READING_COMPREHENSION": 25 * 60,
      "WRITING_TRANSFORMATION": 25 * 60,
      "ALL": 90 * 60
    };
  }
  if (meta && (meta.id === "23-hcm" || meta.code === "23hcm")) {
    return {
      "LISTENING_PHONETICS": 25 * 60,
      "LEXICO_GRAMMAR": 40 * 60,
      "READING_COMPREHENSION": 40 * 60,
      "WRITING_TRANSFORMATION": 15 * 60,
      "ALL": 120 * 60
    };
  }
  return {
    "LISTENING_PHONETICS": 30 * 60,
    "LEXICO_GRAMMAR": 45 * 60,
    "READING_COMPREHENSION": 45 * 60,
    "WRITING_TRANSFORMATION": 30 * 60,
    "ALL": (meta && meta.time_minutes ? meta.time_minutes : 150) * 60
  };
}

function getStorageKeyForTest(testId) {
  const meta = (App.testsManifest || []).find(t => t.id === testId || t.code === testId);
  if (meta && meta.storageKey) return meta.storageKey;
  return `bluebook_${testId}_student_state_v1`;
}

// DOM Cache
const DOM = {
  // Views
  viewHome: document.getElementById("view-home"),
  viewPractice: document.getElementById("view-practice"),

  // Multi-Exam Switcher Elements
  selectActiveExam: document.getElementById("select-active-exam"),
  selectPracticeExam: document.getElementById("select-practice-exam"),
  homeBrandBadge: document.getElementById("home-brand-badge"),
  heroMainTitle: document.getElementById("hero-main-title"),
  heroTitleGradient: document.getElementById("hero-title-gradient"),
  heroMainDesc: document.getElementById("hero-main-desc"),
  heroPosterImg: document.getElementById("hero-poster-img"),
  btnHeroDrivePdf: document.getElementById("btn-hero-drive-pdf"),
  examsGrid: document.getElementById("exams-grid"),
  examGroupTabs: document.getElementById("exam-group-tabs"),
  modulesSectionSubtitle: document.getElementById("modules-section-subtitle"),
  homeModAudioBadge: document.getElementById("home-mod-audio-badge"),
  footerSourceLabel: document.getElementById("footer-source-label"),
  practiceTestBadge: document.getElementById("practice-test-badge"),
  pageModM1: document.getElementById("page-mod-m1"),
  pageModM2: document.getElementById("page-mod-m2"),
  pageModM3: document.getElementById("page-mod-m3"),
  pageModM4: document.getElementById("page-mod-m4"),
  pageModRw1: document.getElementById("page-mod-rw1"),
  pageModRw2: document.getElementById("page-mod-rw2"),
  pageModMath1: document.getElementById("page-mod-math1"),
  pageModMath2: document.getElementById("page-mod-math2"),

  // Audio Player Elements
  audioPlayerBar: document.getElementById("audio-player-bar"),
  audioTrackTitle: document.getElementById("audio-track-title"),
  listeningAudio: document.getElementById("listening-audio"),
  btnAudioPlayPause: document.getElementById("btn-audio-play-pause"),
  audioPlayIcon: document.getElementById("audio-play-icon"),
  audioCurrentTime: document.getElementById("audio-current-time"),
  audioScrubber: document.getElementById("audio-scrubber"),
  audioDuration: document.getElementById("audio-duration"),
  audioSpeedSelect: document.getElementById("audio-speed-select"),
  btnToggleAudioscript: document.getElementById("btn-toggle-audioscript"),
  audioscriptPanel: document.getElementById("audioscript-panel"),
  audioscriptBody: document.getElementById("audioscript-body"),
  btnCloseAudioscript: document.getElementById("btn-close-audioscript"),
  btnHeaderAudio: document.getElementById("btn-header-audio"),
  headerAudioIcon: document.getElementById("header-audio-icon"),
  headerAudioText: document.getElementById("header-audio-text"),

  // Home Page Elements
  btnHeroEnterTest: document.getElementById("btn-hero-enter-test"),
  homeUserChip: document.getElementById("home-user-chip"),
  homeStudentNameChip: document.getElementById("home-student-name-chip"),
  homeInputName: document.getElementById("home-input-name"),
  homeInputEmail: document.getElementById("home-input-email"),
  targetChipsContainer: document.getElementById("target-chips-container"),
  btnHomeStartPractice: document.getElementById("btn-home-start-practice"),
  btnHomeViewGuide: document.getElementById("btn-home-view-guide"),
  btnHomeOpenDict: document.getElementById("btn-home-open-dict"),

  // Practice Header
  btnHome: document.getElementById("btn-home"),
  selectModule: document.getElementById("select-active-module"),
  timerDisplay: document.getElementById("timer-display"),
  btnTimerToggleView: document.getElementById("btn-timer-toggle-view"),
  btnTimerPause: document.getElementById("btn-timer-pause"),
  btnOpenDict: document.getElementById("btn-open-dict"),
  btnToggleScratchpad: document.getElementById("btn-toggle-scratchpad"),
  btnOpenErrorLog: document.getElementById("btn-open-error-log"),
  badgeErrorCount: document.getElementById("badge-error-count"),
  btnOpenVocab: document.getElementById("btn-open-vocab"),
  btnOpenStrategies: document.getElementById("btn-open-strategies"),
  btnExportExcel: document.getElementById("btn-export-excel"),
  btnResetTest: document.getElementById("btn-reset-test"),
  btnFinishTest: document.getElementById("btn-finish-test"),
  headerStudentBadge: document.getElementById("header-student-badge"),
  headerStudentName: document.getElementById("header-student-name"),
  btnEditStudent: document.getElementById("btn-edit-student"),

  // Zen Mode & Tablet Controls (Trụ cột 4 & 5)
  btnToggleZen: document.getElementById("btn-toggle-zen"),
  zenFloatingPill: document.getElementById("zen-floating-pill"),
  zenTimerDisplay: document.getElementById("zen-timer-display"),
  zenBtnDict: document.getElementById("zen-btn-dict"),
  btnExitZen: document.getElementById("btn-exit-zen"),
  tabletPaneToggle: document.getElementById("tablet-pane-toggle"),
  btnTabPanePdf: document.getElementById("btn-tab-pane-pdf"),
  btnTabPaneContent: document.getElementById("btn-tab-pane-content"),
  btnTabletToQuestion: document.getElementById("btn-tablet-to-question"),

  // Split & PDF
  splitContainer: document.getElementById("split-container"),
  panePdf: document.getElementById("pane-pdf"),
  splitDivider: document.getElementById("split-divider"),
  pdfFrame: document.getElementById("pdf-frame"),
  pdfPageBadge: document.getElementById("pdf-page-badge"),
  pdfSyncPageNum: document.getElementById("pdf-sync-page-num"),
  btnPdfExternal: document.getElementById("btn-pdf-external"),

  // Question Top & Actions
  questionTopBar: document.getElementById("question-top-bar"),
  responseInstruction: document.getElementById("response-instruction"),
  qActionRow: document.getElementById("q-action-row"),
  qNumberLabel: document.getElementById("q-number-label"),
  qTopicBadge: document.getElementById("q-topic-badge"),
  qDomainBadge: document.getElementById("q-domain-badge"),
  chkMarkReview: document.getElementById("chk-mark-review"),
  markReviewLabel: document.querySelector(".mark-review-label"),
  btnToggleEliminator: document.getElementById("btn-toggle-eliminator"),
  btnQMermaid: document.getElementById("btn-q-mermaid"),

  // Excerpt
  excerptHeader: document.getElementById("excerpt-header"),
  excerptBody: document.getElementById("excerpt-body"),
  excerptToggleIcon: document.getElementById("excerpt-toggle-icon"),
  excerptPassage: document.getElementById("excerpt-passage"),
  excerptPrompt: document.getElementById("excerpt-prompt"),

  // Response Areas
  mcqResponseArea: document.getElementById("mcq-response-area"),
  mcqPromptBox: document.getElementById("mcq-prompt-box"),
  optionsContainer: document.getElementById("options-container"),
  gridinResponseArea: document.getElementById("gridin-response-area"),
  gridinTitle: document.getElementById("gridin-title"),
  gridinDesc: document.getElementById("gridin-desc"),
  gridinInput: document.getElementById("gridin-input"),

  // Attempts & Feedback
  slotL1: document.getElementById("slot-l1"),
  slotL2: document.getElementById("slot-l2"),
  slotL3: document.getElementById("slot-l3"),
  effVal: document.getElementById("eff-val"),
  btnCheckAnswer: document.getElementById("btn-check-answer"),
  statusAlert: document.getElementById("status-alert"),
  alertIcon: document.getElementById("alert-icon"),
  alertText: document.getElementById("alert-text"),

  // Hints
  hintCard1: document.getElementById("hint-card-1"),
  hintHead1: document.getElementById("hint-head-1"),
  hintContent1: document.getElementById("hint-content-1"),
  hintText1: document.getElementById("hint-text-1"),

  hintCard2: document.getElementById("hint-card-2"),
  hintHead2: document.getElementById("hint-head-2"),
  hintContent2: document.getElementById("hint-content-2"),
  hintText2: document.getElementById("hint-text-2"),

  hintCard3: document.getElementById("hint-card-3"),
  hintHead3: document.getElementById("hint-head-3"),
  hintContent3: document.getElementById("hint-content-3"),
  hintText3: document.getElementById("hint-text-3"),

  hintCard4: document.getElementById("hint-card-4"),
  hintHead4: document.getElementById("hint-head-4"),
  hintContent4: document.getElementById("hint-content-4"),
  hintText4: document.getElementById("hint-text-4"),

  // Visual Thinking Diagram (Mermaid Pop-up Modal)
  modalMermaid: document.getElementById("modal-mermaid"),
  mermaidModalCard: document.getElementById("mermaid-modal-card"),
  mermaidModalTitle: document.getElementById("mermaid-modal-title"),
  mermaidModalSubtitle: document.getElementById("mermaid-modal-subtitle"),
  mermaidTriggerBanner: document.getElementById("mermaid-trigger-banner"),
  btnOpenMermaidModal: document.getElementById("btn-open-mermaid-modal"),
  btnCloseMermaid: document.getElementById("btn-close-mermaid"),
  mermaidViewport: document.getElementById("mermaid-viewport"),
  mermaidCanvas: document.getElementById("mermaid-canvas"),
  mermaidViewer: document.getElementById("mermaid-viewer"),
  btnMmZoomIn: document.getElementById("btn-mm-zoom-in"),
  btnMmZoomOut: document.getElementById("btn-mm-zoom-out"),
  btnMmZoomReset: document.getElementById("btn-mm-zoom-reset"),
  mmZoomLevel: document.getElementById("mm-zoom-level"),

  // Footer Dock
  inputStudentName: document.getElementById("input-student-name"),
  btnOpenNavigator: document.getElementById("btn-open-navigator"),
  navCurrentLabel: document.getElementById("nav-current-label"),
  navTotalLabel: document.getElementById("nav-total-label"),
  btnNavBack: document.getElementById("btn-nav-back"),
  btnNavNext: document.getElementById("btn-nav-next"),

  // Navigator Modal
  navigatorOverlay: document.getElementById("navigator-modal-overlay"),
  btnCloseNavigator: document.getElementById("btn-close-navigator"),
  navModalModuleTitle: document.getElementById("nav-modal-module-title"),
  navTilesGrid: document.getElementById("nav-tiles-grid"),

  // Modals & Cambridge Dictionary
  modalDictionary: document.getElementById("modal-dictionary"),
  dictModalHeader: document.getElementById("dict-modal-header"),
  btnCloseDictionary: document.getElementById("btn-close-dictionary"),
  dictSearchInput: document.getElementById("dict-search-input"),
  dictBtnSearch: document.getElementById("dict-btn-search"),
  dictBtnClear: document.getElementById("dict-btn-clear"),
  dictBtnCambridgeDirect: document.getElementById("dict-btn-cambridge-direct"),
  dictChipsContainer: document.getElementById("dict-chips-container"),
  dictContentArea: document.getElementById("dict-content-area"),
  dictWelcomeState: document.getElementById("dict-welcome-state"),
  dictResultContainer: document.getElementById("dict-result-container"),
  dictLoadingState: document.getElementById("dict-loading-state"),
  dictErrorState: document.getElementById("dict-error-state"),
  dictCambridgeFallbackLink: document.getElementById("dict-cambridge-fallback-link"),
  btnQDictionary: document.getElementById("btn-q-dictionary"),
  dictNoteBox: document.getElementById("dict-note-box"),
  dictInputNoteWord: document.getElementById("dict-input-note-word"),
  dictInputNotePos: document.getElementById("dict-input-note-pos"),
  dictInputNoteMeaning: document.getElementById("dict-input-note-meaning"),
  btnSaveVocabNote: document.getElementById("btn-save-vocab-note"),
  dictNoteToast: document.getElementById("dict-note-toast"),
  btnToggleSavedNotes: document.getElementById("btn-toggle-saved-notes"),
  dictSavedNotesDrawer: document.getElementById("dict-saved-notes-drawer"),
  dictSavedNotesList: document.getElementById("dict-saved-notes-list"),
  dictSavedCount: document.getElementById("dict-saved-count"),
  dictDrawerCount: document.getElementById("dict-drawer-count"),
  welcomeSavedCount: document.getElementById("welcome-saved-count"),
  btnWelcomeOpenNotes: document.getElementById("btn-welcome-open-notes"),
  btnExportVocabNotes: document.getElementById("btn-export-vocab-notes"),
  modalAceSATVocab: document.getElementById("modal-acesat-vocab"),
  btnCloseAceSATVocab: document.getElementById("btn-close-acesat-vocab"),

  // Socratic Error & Vocabulary Notebook
  modalErrorLog: document.getElementById("modal-error-log"),
  btnCloseErrorLog: document.getElementById("btn-close-error-log"),
  btnQuickAddVocab: document.getElementById("btn-quick-add-vocab"),
  nbTabBtnVocab: document.getElementById("nb-tab-btn-vocab"),
  nbTabBtnTraps: document.getElementById("nb-tab-btn-traps"),
  badgeTabVocabCount: document.getElementById("badge-tab-vocab-count"),
  badgeTabTrapsCount: document.getElementById("badge-tab-traps-count"),
  nbPaneVocab: document.getElementById("nb-pane-vocab"),
  nbPaneTraps: document.getElementById("nb-pane-traps"),
  inputFilterVocabSearch: document.getElementById("input-filter-vocab-search"),
  btnClearVocabSearch: document.getElementById("btn-clear-vocab-search"),
  btnOpenAddVocabPanel: document.getElementById("btn-open-add-vocab-panel"),
  btnOpenPersonalFc: document.getElementById("btn-open-personal-fc"),
  btnExportVocabExcel: document.getElementById("btn-export-vocab-excel"),
  btnCopyVocabAnki: document.getElementById("btn-copy-vocab-anki"),
  vocabFilterChips: document.getElementById("vocab-filter-chips"),
  countVocabAll: document.getElementById("count-vocab-all"),
  countVocabLearning: document.getElementById("count-vocab-learning"),
  countVocabMastered: document.getElementById("count-vocab-mastered"),
  countVocabIdioms: document.getElementById("count-vocab-idioms"),
  vocabAddPanel: document.getElementById("vocab-add-panel"),
  vocabAddQBadge: document.getElementById("vocab-add-q-badge"),
  inputVocabWord: document.getElementById("input-vocab-word"),
  btnSpeakInputWord: document.getElementById("btn-speak-input-word"),
  selectVocabType: document.getElementById("select-vocab-type"),
  inputVocabMeaning: document.getElementById("input-vocab-meaning"),
  inputVocabIpa: document.getElementById("input-vocab-ipa"),
  inputVocabCollocations: document.getElementById("input-vocab-collocations"),
  inputVocabExample: document.getElementById("input-vocab-example"),
  btnSaveNewVocab: document.getElementById("btn-save-new-vocab"),
  btnCancelAddVocab: document.getElementById("btn-cancel-add-vocab"),
  vocabLogList: document.getElementById("vocab-log-list"),

  // Quick Vocab Modal
  modalQuickVocab: document.getElementById("modal-quick-vocab"),
  btnCloseQuickVocab: document.getElementById("btn-close-quick-vocab"),
  qvQContextBadge: document.getElementById("qv-q-context-badge"),
  qvInputWord: document.getElementById("qv-input-word"),
  btnQvTestSpeak: document.getElementById("btn-qv-test-speak"),
  qvSelectType: document.getElementById("qv-select-type"),
  qvInputMeaning: document.getElementById("qv-input-meaning"),
  btnToggleQvMore: document.getElementById("btn-toggle-qv-more"),
  qvMoreFields: document.getElementById("qv-more-fields"),
  qvInputIpa: document.getElementById("qv-input-ipa"),
  qvInputCollocations: document.getElementById("qv-input-collocations"),
  qvInputExample: document.getElementById("qv-input-example"),
  btnCancelQuickVocab: document.getElementById("btn-cancel-quick-vocab"),
  btnSubmitQuickVocab: document.getElementById("btn-submit-quick-vocab"),

  // Personal Flashcard Player Modal
  modalPersonalFc: document.getElementById("modal-personal-flashcard"),
  btnClosePersonalFc: document.getElementById("btn-close-personal-fc"),
  pfcCounter: document.getElementById("pfc-counter"),
  pfcStatusBadge: document.getElementById("pfc-status-badge"),
  pfcCardScene: document.getElementById("pfc-card-scene"),
  pfcCardInner: document.getElementById("pfc-card-inner"),
  pfcCardType: document.getElementById("pfc-card-type"),
  pfcCardWord: document.getElementById("pfc-card-word"),
  pfcCardIpa: document.getElementById("pfc-card-ipa"),
  btnPfcSpeak: document.getElementById("btn-pfc-speak"),
  pfcCardMeaning: document.getElementById("pfc-card-meaning"),
  pfcCardExample: document.getElementById("pfc-card-example"),
  pfcCardCollocations: document.getElementById("pfc-card-collocations"),
  pfcCardQOrigin: document.getElementById("pfc-card-q-origin"),
  btnPfcPrev: document.getElementById("btn-pfc-prev"),
  btnPfcNext: document.getElementById("btn-pfc-next"),
  btnPfcToggleMaster: document.getElementById("btn-pfc-toggle-master"),
  pfcMasterIcon: document.getElementById("pfc-master-icon"),
  pfcMasterText: document.getElementById("pfc-master-text"),

  btnAddNewError: document.getElementById("btn-add-new-error"),
  errorLogList: document.getElementById("error-log-list"),
  inputFilterErrSearch: document.getElementById("input-filter-err-search"),
  btnClearErrSearch: document.getElementById("btn-clear-err-search"),
  badgeNotebookCount: document.getElementById("badge-notebook-count"),
  notebookFilterChips: document.getElementById("notebook-filter-chips"),
  countChipAll: document.getElementById("count-chip-all"),
  countChipPending: document.getElementById("count-chip-pending"),
  countChipTracking: document.getElementById("count-chip-tracking"),
  countChipResolved: document.getElementById("count-chip-resolved"),
  notebookAddPanel: document.getElementById("notebook-add-panel"),
  addPanelQBadge: document.getElementById("add-panel-q-badge"),
  selectNewTrap: document.getElementById("select-new-trap"),
  selectNewStatus: document.getElementById("select-new-status"),
  inputNewDetail: document.getElementById("input-new-detail"),
  inputNewNotes: document.getElementById("input-new-notes"),
  inputNewVocab: document.getElementById("input-new-vocab"),
  btnSaveNewError: document.getElementById("btn-save-new-error"),
  btnCancelAddError: document.getElementById("btn-cancel-add-error"),

  modalStrategies: document.getElementById("modal-strategies"),
  btnCloseStrategies: document.getElementById("btn-close-strategies"),
  strategiesContent: document.getElementById("strategies-content"),

  // Scratchpad & Whiteboard
  scratchpadDrawer: document.getElementById("scratchpad-drawer"),
  scratchpadHeader: document.getElementById("scratchpad-header"),
  scratchpadBody: document.getElementById("scratchpad-body"),
  scratchpadCanvas: document.getElementById("scratchpad-canvas"),
  scratchpadTextLayer: document.getElementById("scratchpad-text-layer"),
  btnScratchToolPen: document.getElementById("btn-scratch-tool-pen"),
  btnScratchToolText: document.getElementById("btn-scratch-tool-text"),
  btnScratchAddTextbox: document.getElementById("btn-scratch-add-textbox"),
  btnScratchClear: document.getElementById("btn-scratch-clear"),
  btnScratchClose: document.getElementById("btn-scratch-close"),
  colorButtons: document.querySelectorAll(".color-btn"),

  // Guide / Onboarding Modal
  modalOnboarding: document.getElementById("modal-onboarding"),
  btnCloseOnboarding: document.getElementById("btn-close-onboarding"),
  btnGuideDismiss: document.getElementById("btn-guide-dismiss"),
  obPreviewName: document.getElementById("ob-preview-name"),
  obPreviewEmail: document.getElementById("ob-preview-email"),
  btnObStart: document.getElementById("btn-ob-start"),

  // Finish Modal
  modalFinishTest: document.getElementById("modal-finish-test"),
  btnCloseFinish: document.getElementById("btn-close-finish"),
  finishStudentName: document.getElementById("finish-student-name"),
  finishStudentEmail: document.getElementById("finish-student-email"),
  noticeStudentEmail: document.getElementById("notice-student-email"),
  statAnswered: document.getElementById("stat-answered"),
  statScorePct: document.getElementById("stat-score-pct"),
  statL1Correct: document.getElementById("stat-l1-correct"),
  statL2Correct: document.getElementById("stat-l2-correct"),
  unansweredAlert: document.getElementById("unanswered-alert"),
  unansweredCount: document.getElementById("unanswered-count"),
  btnSubmitTestConfirm: document.getElementById("btn-submit-test-confirm"),
  btnSubmitText: document.getElementById("btn-submit-text"),
  submitSpinner: document.getElementById("submit-spinner"),
  btnDownloadExcelDirect: document.getElementById("btn-download-excel-direct"),
  btnCancelFinish: document.getElementById("btn-cancel-finish"),

  // Mandatory Reflection Modal
  modalMandatoryReflection: document.getElementById("modal-mandatory-reflection"),
  reflQLabel: document.getElementById("refl-q-label"),
  reflQTopic: document.getElementById("refl-q-topic"),
  reflQModule: document.getElementById("refl-q-module"),
  reflCorrectAns: document.getElementById("refl-correct-ans"),
  reflWrongPicks: document.getElementById("refl-wrong-picks"),
  reflHintBox: document.getElementById("refl-hint-box"),
  selectReflTrap: document.getElementById("select-refl-trap"),
  inputReflDetail: document.getElementById("input-refl-detail"),
  inputReflNotes: document.getElementById("input-refl-notes"),
  inputReflVocab: document.getElementById("input-refl-vocab"),
  btnSaveReflAndReview: document.getElementById("btn-save-refl-and-review"),
  btnSaveMandatoryReflection: document.getElementById("btn-save-mandatory-reflection"),

  // Success Modal
  modalSubmitSuccess: document.getElementById("modal-submit-success"),
  successStatusText: document.getElementById("success-status-text"),
  successFilename: document.getElementById("success-filename"),
  btnRelaunchMail: document.getElementById("btn-relaunch-mail"),
  btnDownloadSubmittedFile: document.getElementById("btn-download-submitted-file"),
  btnCloseSuccess: document.getElementById("btn-close-success"),

  // Reset Confirmation Modal
  modalResetConfirm: document.getElementById("modal-reset-confirm"),
  chkResetAnswers: document.getElementById("chk-reset-answers"),
  chkResetTimer: document.getElementById("chk-reset-timer"),
  chkResetErrors: document.getElementById("chk-reset-errors"),
  btnConfirmDoReset: document.getElementById("btn-confirm-do-reset"),
  btnCancelReset: document.getElementById("btn-cancel-reset"),

  // Smart Feedback
  btnFloatingFeedback: document.getElementById("btn-floating-feedback"),
  btnQFeedback: document.getElementById("btn-q-feedback"),
  modalFeedback: document.getElementById("modal-feedback"),
  btnCloseFeedback: document.getElementById("btn-close-feedback"),
  tabBtnFbNew: document.getElementById("tab-btn-fb-new"),
  tabBtnFbHistory: document.getElementById("tab-btn-fb-history"),
  fbTabContentNew: document.getElementById("fb-tab-content-new"),
  fbTabContentHistory: document.getElementById("fb-tab-content-history"),
  fbHistoryCount: document.getElementById("fb-history-count"),
  fbDetectedContext: document.getElementById("fb-detected-context"),
  btnToggleCustomContext: document.getElementById("btn-toggle-custom-context"),
  groupCustomContext: document.getElementById("group-custom-context"),
  selectFbCustomModule: document.getElementById("select-fb-custom-module"),
  formSubmitFeedback: document.getElementById("form-submit-feedback"),
  selectFbCategory: document.getElementById("select-fb-category"),
  selectFbPriority: document.getElementById("select-fb-priority"),
  inputFbContent: document.getElementById("input-fb-content"),
  inputFbName: document.getElementById("input-fb-name"),
  inputFbEmail: document.getElementById("input-fb-email"),
  btnSubmitFeedback: document.getElementById("btn-submit-feedback"),
  fbSuccessBanner: document.getElementById("fb-success-banner"),
  fbSuccessMsg: document.getElementById("fb-success-msg"),
  btnSendAnotherFb: document.getElementById("btn-send-another-fb"),
  fbHistoryList: document.getElementById("fb-history-list")
};

// ================= LOCALSTORAGE MANAGER (MULTI-TEST & GLOBAL PROFILE) =================
function loadLocalState() {
  try {
    // 1. Load Global Student Profile (Shared across tests)
    let globalProfile = null;
    const rawProfile = localStorage.getItem(GLOBAL_PROFILE_KEY);
    if (rawProfile) {
      globalProfile = JSON.parse(rawProfile);
    } else {
      // Legacy fallback
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const parsed = JSON.parse(legacyRaw);
        globalProfile = {
          student_name: parsed.student_name || "",
          student_email: parsed.student_email || "",
          student_target: parsed.student_target || "1400+",
          selected_test_id: "oct-2026"
        };
        localStorage.setItem(GLOBAL_PROFILE_KEY, JSON.stringify(globalProfile));
      }
    }

    if (globalProfile) {
      App.studentState.student_name = globalProfile.student_name || "";
      App.studentState.student_email = globalProfile.student_email || "";
      App.studentState.student_target = globalProfile.student_target || "1400+";
    }

    // 2. Load Scoped Test Progress
    const testKey = getStorageKeyForTest(App.activeTestId);
    let testRaw = localStorage.getItem(testKey);

    // Fallback for oct-2026 to legacy key
    if (!testRaw && (App.activeTestId === "oct-2026" || App.activeTestId === "oct2026")) {
      testRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }

    if (testRaw) {
      const parsedTest = JSON.parse(testRaw);
      App.studentState.attempts = parsedTest.attempts || {};
      App.studentState.active_module = parsedTest.active_module || "LISTENING_PHONETICS";
      App.studentState.active_q_index = parsedTest.active_q_index || 0;
      App.activeModuleCode = App.studentState.active_module;

      // Purge any legacy default/seeded error logs
      if (parsedTest.error_logs) {
        App.studentState.error_logs = parsedTest.error_logs.filter(e => e && e.id && !e.id.startsWith("err_oct_"));
      } else {
        App.studentState.error_logs = [];
      }

      App.studentState.vocab_notes = parsedTest.vocab_notes || [];

      if (parsedTest.timer_seconds) {
        App.studentState.timer_seconds = parsedTest.timer_seconds;
      } else {
        App.studentState.timer_seconds = getInitialTimerForTest(App.activeTest);
      }
    } else {
      App.studentState.attempts = {};
      App.studentState.error_logs = [];
      App.studentState.timer_seconds = getInitialTimerForTest(App.activeTest);
    }
  } catch (e) {
    console.warn("Could not load from localStorage:", e);
    App.studentState.attempts = {};
    App.studentState.error_logs = [];
  }

  // Restore student profile UI
  if (App.studentState.student_name) {
    if (DOM.homeInputName) DOM.homeInputName.value = App.studentState.student_name;
    if (DOM.headerStudentName) DOM.headerStudentName.textContent = App.studentState.student_name;
  }
  if (App.studentState.student_email && DOM.homeInputEmail) {
    DOM.homeInputEmail.value = App.studentState.student_email;
  }
}

function saveLocalState() {
  try {
    // 1. Save Global Student Profile
    const profile = {
      student_name: App.studentState.student_name || "",
      student_email: App.studentState.student_email || "",
      student_target: App.studentState.student_target || "1400+",
      selected_test_id: App.activeTestId
    };
    localStorage.setItem(GLOBAL_PROFILE_KEY, JSON.stringify(profile));
    localStorage.setItem("bluebook_selected_test_id", App.activeTestId);

    // 2. Save Test-Specific State
    const testState = {
      active_module: App.activeModuleCode || "LISTENING_PHONETICS",
      active_q_index: App.currentIndex || 0,
      attempts: App.studentState.attempts || {},
      error_logs: App.studentState.error_logs || [],
      vocab_notes: App.studentState.vocab_notes || [],
      timer_seconds: App.studentState.timer_seconds || {}
    };
    const testKey = getStorageKeyForTest(App.activeTestId);
    localStorage.setItem(testKey, JSON.stringify(testState));

    // Backward compatibility mirror for oct-2026
    if (App.activeTestId === "oct-2026" || App.activeTestId === "oct2026") {
      localStorage.setItem(LEGACY_STORAGE_KEY, JSON.stringify(App.studentState));
    }
  } catch (e) {
    console.warn("Could not save to localStorage:", e);
  }
}

// ================= VIEW CONTROLLER (GOOGLE UX LANDING & PRACTICE) =================
function showView(viewName) {
  if (viewName === "home") {
    document.body.classList.remove("in-practice");
    document.body.classList.remove("zen-mode");
    if (DOM.zenFloatingPill) DOM.zenFloatingPill.classList.add("hidden");
    if (DOM.viewHome) {
      DOM.viewHome.classList.remove("hidden");
      DOM.viewHome.style.display = "flex";
    }
    if (DOM.viewPractice) {
      DOM.viewPractice.classList.add("hidden");
      DOM.viewPractice.style.display = "none";
    }
    pauseTimer();
    syncHomeProfile();
    updateModuleCardStats();
    if (DOM.viewHome) DOM.viewHome.scrollTo({ top: 0, behavior: "smooth" });
    window.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    document.body.classList.add("in-practice");
    const savedZen = localStorage.getItem("bluebook_zen_mode");
    if (savedZen === "active") {
      toggleZenMode(true);
    }
    if (DOM.viewHome) {
      DOM.viewHome.classList.add("hidden");
      DOM.viewHome.style.display = "none";
    }
    if (DOM.viewPractice) {
      DOM.viewPractice.classList.remove("hidden");
      DOM.viewPractice.style.display = "flex";
    }
    if (DOM.modalOnboarding) {
      DOM.modalOnboarding.classList.add("hidden");
      DOM.modalOnboarding.style.display = "none";
    }
    resumeTimer();
    renderCurrentQuestion();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function syncHomeProfile() {
  const name = App.studentState.student_name || "";
  const email = App.studentState.student_email || "";
  const target = App.studentState.student_target || "1400+";

  if (DOM.homeInputName) DOM.homeInputName.value = name;
  if (DOM.homeInputEmail) DOM.homeInputEmail.value = email;

  if (DOM.homeStudentNameChip) {
    if (name) {
      DOM.homeStudentNameChip.textContent = name;
      if (DOM.homeUserChip) DOM.homeUserChip.title = `Học sinh: ${name} (${email || "Chưa có email"})`;
    } else {
      DOM.homeStudentNameChip.textContent = "Chưa đăng ký";
      if (DOM.homeUserChip) DOM.homeUserChip.title = "Học sinh đang tham gia";
    }
  }

  if (DOM.targetChipsContainer) {
    const chips = DOM.targetChipsContainer.querySelectorAll(".target-chip");
    chips.forEach(chip => {
      if (chip.getAttribute("data-val") === target) {
        chip.classList.add("active");
      } else {
        chip.classList.remove("active");
      }
    });
  }
}

function updateModuleCardStats() {
  if (!App.db || !App.db.questions) return;

  const moduleMapping = {
    "LISTENING_PHONETICS": "stat-mod-m1",
    "LEXICO_GRAMMAR": "stat-mod-m2",
    "READING_COMPREHENSION": "stat-mod-m3",
    "WRITING_TRANSFORMATION": "stat-mod-m4",
    "RW_Module1": "stat-mod-rw1",
    "RW_Module2": "stat-mod-rw2",
    "Math_Module1": "stat-mod-math1",
    "Math_Module2": "stat-mod-math2"
  };

  Object.entries(moduleMapping).forEach(([modCode, elemId]) => {
    const elem = document.getElementById(elemId);
    if (!elem) return;

    const modQuestions = App.db.questions.filter(q => q.module_code === modCode);
    const total = modQuestions.length;
    
    let answeredCount = 0;
    let correctCount = 0;

    modQuestions.forEach(q => {
      const att = App.studentState.attempts[q.id];
      if (att && att.status && att.status !== "unanswered") {
        answeredCount++;
        if (att.status === "correct" || att.status.startsWith("mastered")) correctCount++;
      }
    });

    if (answeredCount > 0) {
      elem.innerHTML = `<strong>${answeredCount}/${total}</strong> đã làm (${correctCount} đúng)`;
      elem.classList.add("in-progress");
    } else {
      elem.textContent = `${total} Câu`;
      elem.classList.remove("in-progress");
    }
  });
}

function startPracticeFromHome(targetModule) {
  let name = (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || App.studentState.student_name;
  let email = (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || App.studentState.student_email;

  if (!name || !email) {
    if (DOM.homeInputName && !DOM.homeInputName.value.trim()) {
      DOM.homeInputName.focus();
      DOM.homeInputName.parentElement.classList.add("input-error");
      setTimeout(() => DOM.homeInputName.parentElement.classList.remove("input-error"), 2000);
    } else if (DOM.homeInputEmail && !DOM.homeInputEmail.value.trim()) {
      DOM.homeInputEmail.focus();
      DOM.homeInputEmail.parentElement.classList.add("input-error");
      setTimeout(() => DOM.homeInputEmail.parentElement.classList.remove("input-error"), 2000);
    }
    alert("Vui lòng điền đầy đủ Họ và tên cùng Địa chỉ email của em để bắt đầu bài làm!");
    return;
  }

  App.studentState.student_name = name;
  App.studentState.student_email = email;

  if (DOM.targetChipsContainer) {
    const activeChip = DOM.targetChipsContainer.querySelector(".target-chip.active");
    if (activeChip) {
      App.studentState.student_target = activeChip.getAttribute("data-val");
    }
  }

  saveLocalState();

  if (DOM.headerStudentName) DOM.headerStudentName.textContent = name;
  if (DOM.inputStudentName) DOM.inputStudentName.value = name;

  if (targetModule && targetModule !== App.activeModuleCode) {
    App.activeModuleCode = targetModule;
    App.studentState.active_module = targetModule;
    saveLocalState();
    if (DOM.selectModule) DOM.selectModule.value = targetModule;
    setupModuleQuestions();
    startModuleTimer();
  }

  showView("practice");
}

// ================= INITIALIZATION =================
document.addEventListener("DOMContentLoaded", async () => {
  if (window.mermaid) {
    try {
      mermaid.initialize({
        startOnLoad: false,
        theme: 'neutral',
        securityLevel: 'loose',
        fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
        flowchart: {
          useMaxWidth: true,
          htmlLabels: true,
          curve: 'basis'
        }
      });
    } catch (e) {
      console.warn("Mermaid init error:", e);
    }
  }

  loadLocalState();
  loadFeedbacksList();
  initSplitResizer();
  initDraggableDictionary();
  initScratchpad();
  AudioController.init();
  initTabletSupport();
  initZenMode();
  initOnboarding();
  setupEventListeners();

  await fetchDatabase();
  setupModuleQuestions();
  startModuleTimer();
  updateModuleCardStats();
  syncHomeProfile();
  showView("home");
});

// ================= MULTI-EXAM CONTROLLER & DATA LOADER =================
async function fetchDatabase(targetTestId = null) {
  try {
    if (targetTestId) {
      App.activeTestId = targetTestId;
    }
    App.activeTest = getActiveTestMeta();

    let data = null;
    const targetFile = App.activeTest.dataFile || "database.json";

    // 1. Try local dataFile (e.g. data/sep2026.json, data/oct2026.json)
    try {
      const res = await fetch(targetFile);
      if (res.ok) data = await res.json();
    } catch (err) {}

    // 2. Try static/data path if running in some subpaths
    if (!data) {
      try {
        const res = await fetch(`data/${App.activeTest.code}.json`);
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    // 3. Fallback to /api/data?test= if running via Python server
    if (!data) {
      try {
        const res = await fetch(`/api/data?test=${App.activeTest.code}`);
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    // 4. Ultimate fallback to root database.json
    if (!data) {
      try {
        const res = await fetch("database.json");
        if (res.ok) data = await res.json();
      } catch (err) {}
    }

    if (data) {
      App.db = data;
    }

    if (!App.studentState.error_logs) {
      App.studentState.error_logs = [];
    }

    // Update UI Elements with active test info
    updateActiveTestUI();
    renderExamSelectors();
    updateErrorBadge();
  } catch (e) {
    console.error("Failed to load test database:", e);
  }
}

function updateActiveTestUI() {
  if (!App.activeTest) App.activeTest = getActiveTestMeta();
  const test = App.activeTest;

  // Document Title
  document.title = `Luyện Thi Học Sinh Giỏi Tiếng Anh — ${test.short_title}`;

  // Nav brand badge
  if (DOM.homeBrandBadge) {
    DOM.homeBrandBadge.textContent = `${test.short_title} • ${test.badge || "Chính thức"}`;
  }

  // Hero section titles
  if (DOM.heroMainTitle && DOM.heroTitleGradient) {
    DOM.heroTitleGradient.textContent = test.short_title;
  }
  if (DOM.heroMainDesc && test.description) {
    DOM.heroMainDesc.textContent = test.description;
  }

  // Hero poster & Drive buttons
  if (DOM.heroPosterImg && test.poster) {
    DOM.heroPosterImg.src = test.poster;
  }
  if (DOM.btnHeroDrivePdf) {
    DOM.btnHeroDrivePdf.href = test.pdfViewUrl || test.pdfPath || "pdf/24-hanoi-de-thi.pdf";
  }

  // Practice View header badge & PDF iframe
  if (DOM.practiceTestBadge) {
    DOM.practiceTestBadge.textContent = test.short_title;
  }
  if (DOM.pdfFrame) {
    const targetPdf = test.pdfPreviewUrl || test.pdfPath || "pdf/24-hanoi-de-thi.pdf#page=1";
    if (!DOM.pdfFrame.src || !DOM.pdfFrame.src.includes(test.pdfDriveId || targetPdf)) {
      DOM.pdfFrame.src = targetPdf;
    }
  }

  // Update Module Page Ranges & Home Cards dynamically from App.db.modules
  if (App.db && App.db.modules) {
    const mM1 = App.db.modules.find(m => m.code === "LISTENING_PHONETICS");
    const mM2 = App.db.modules.find(m => m.code === "LEXICO_GRAMMAR");
    const mM3 = App.db.modules.find(m => m.code === "READING_COMPREHENSION");
    const mM4 = App.db.modules.find(m => m.code === "WRITING_TRANSFORMATION");

    if (mM1 && DOM.pageModM1) DOM.pageModM1.textContent = `📖 Trang ${mM1.pdf_start_page || 1}`;
    if (mM2 && DOM.pageModM2) DOM.pageModM2.textContent = `📖 Trang ${mM2.pdf_start_page || 2}`;
    if (mM3 && DOM.pageModM3) DOM.pageModM3.textContent = `📖 Trang ${mM3.pdf_start_page || 3}`;
    if (mM4 && DOM.pageModM4) DOM.pageModM4.textContent = `📖 Trang ${mM4.pdf_start_page || 4}`;

    if (DOM.modulesSectionSubtitle) {
      const totalQ = App.db.total_questions || (App.db.questions ? App.db.questions.length : 105);
      const mins = App.db.time_minutes || test.time_minutes || 150;
      const city = App.db.city || "";
      DOM.modulesSectionSubtitle.textContent = `Đề thi gồm 4 phần (${totalQ} câu hỏi), tổng thời gian ${mins} phút${city ? ` — ${city}` : ""}.`;
    }

    if (DOM.homeModAudioBadge) {
      DOM.homeModAudioBadge.style.display = (test.has_audio === false) ? "none" : "inline-flex";
    }

    if (DOM.footerSourceLabel) {
      DOM.footerSourceLabel.textContent = `📚 Nguồn tài liệu: ${test.title}`;
    }

    App.db.modules.forEach(m => {
      const card = document.querySelector(`.module-card[data-module="${m.code}"]`);
      if (!card) return;
      const timeEl = card.querySelector(".mod-time");
      const titleEl = card.querySelector("h3");
      const descEl = card.querySelector("p");
      if (timeEl && m.time_minutes) timeEl.textContent = `⏱️ ${m.time_minutes} Phút`;
      if (titleEl && m.title) titleEl.textContent = m.title;
      if (descEl && m.home_desc) descEl.textContent = m.home_desc;
    });

    // Update Module Selector dropdown options
    if (DOM.selectModule) {
      const curMod = App.activeModuleCode || DOM.selectModule.value || "LISTENING_PHONETICS";
      DOM.selectModule.innerHTML = "";
      const optAll = document.createElement("option");
      optAll.value = "ALL";
      optAll.textContent = `Toàn Bộ Đề Thi (${App.db.total_questions || App.db.questions.length} Câu)`;
      DOM.selectModule.appendChild(optAll);

      App.db.modules.forEach(m => {
        const opt = document.createElement("option");
        opt.value = m.code;
        const startQ = m.question_ids && m.question_ids.length ? m.question_ids[0] : 1;
        const endQ = m.question_ids && m.question_ids.length ? m.question_ids[m.question_ids.length - 1] : m.question_count;
        opt.textContent = `${m.title} (Câu ${startQ} - ${endQ})`;
        if (m.code === curMod) opt.selected = true;
        DOM.selectModule.appendChild(opt);
      });
      DOM.selectModule.value = curMod;
    }
  }
}

function getExamCategory(test) {
  if (!test) return "hsg9";
  if (test.category === "tuyen10" || test.id === "26-cantho" || test.code === "26cantho" || test.id === "26-haiphong" || test.code === "26haiphong" || test.id === "26-phanboichau" || test.code === "26phanboichau") return "tuyen10";
  return "hsg9";
}

function populateGroupedDropdown(selectEl, manifest, formatLabel) {
  if (!selectEl) return;
  selectEl.innerHTML = "";
  const groups = [
    { key: "hsg9", label: "🏆 HSG 9" },
    { key: "tuyen10", label: "🎯 Tuyển 10" }
  ];
  groups.forEach(g => {
    const items = manifest.filter(t => getExamCategory(t) === g.key);
    if (!items.length) return;
    const og = document.createElement("optgroup");
    og.label = `${g.label} (${items.length} đề)`;
    items.forEach(test => {
      const opt = document.createElement("option");
      opt.value = test.id;
      opt.textContent = formatLabel(test);
      if (test.id === App.activeTestId || test.code === App.activeTestId) {
        opt.selected = true;
      }
      og.appendChild(opt);
    });
    selectEl.appendChild(og);
  });
}

function buildExamCardElement(test) {
  const isActive = (test.id === App.activeTestId || test.code === App.activeTestId);
  const cat = getExamCategory(test);
  const catLabel = test.category_label || (cat === "tuyen10" ? "Tuyển 10" : "HSG 9");

  let answeredCount = 0;
  const totalCount = test.total_questions || 98;
  try {
    const testKey = getStorageKeyForTest(test.id);
    let raw = localStorage.getItem(testKey);
    if (!raw && (test.id === "oct-2026" || test.code === "oct2026")) {
      raw = localStorage.getItem(LEGACY_STORAGE_KEY);
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.attempts) {
        Object.values(parsed.attempts).forEach(a => {
          if (a && a.status && a.status !== "unanswered") answeredCount++;
        });
      }
    }
  } catch (e) {}

  const pct = Math.round((answeredCount / totalCount) * 100);
  const card = document.createElement("div");
  card.className = `exam-card ${isActive ? "active" : ""}`;
  card.dataset.testId = test.id;
  card.dataset.category = cat;
  card.innerHTML = `
    <div class="exam-card-header">
      <div class="exam-card-badges-left">
        <span class="exam-group-pill ${cat === "tuyen10" ? "pill-tuyen10" : "pill-hsg9"}">${catLabel}</span>
        <span class="exam-badge-tag">${test.badge || "Chính thức"}</span>
      </div>
      ${isActive ? '<span class="exam-active-indicator">● Đang luyện tập</span>' : ""}
    </div>
    <h3 class="exam-card-title">${test.title}</h3>
    <p class="exam-card-desc">${test.description}</p>
    <div class="exam-card-meta">
      <span>📅 ${test.date || "2024"}</span>
      <span>•</span>
      <span>📝 ${test.total_questions || 105} Câu Hỏi (4 Modules)</span>
      <span>•</span>
      <span>⏱️ ${test.time_minutes || 120} Phút</span>
    </div>
    <div class="exam-progress-bar-wrap">
      <div class="exam-progress-label">
        <span>Tiến độ cá nhân:</span>
        <strong>${answeredCount}/${totalCount} câu (${pct}%)</strong>
      </div>
      <div class="exam-progress-bar">
        <div class="exam-progress-fill" style="width: ${pct}%"></div>
      </div>
    </div>
    <button type="button" class="btn-select-exam">
      ${isActive ? "✓ Đang Chọn Đề Này" : "Chọn Đề Này Để Luyện Tập ➔"}
    </button>
  `;
  card.addEventListener("click", () => {
    if (!isActive) switchTest(test.id);
  });
  return card;
}

function renderExamSelectors() {
  const manifest = App.testsManifest || [];

  // 1 & 2. Populate Nav & Practice Header dropdowns grouped into HSG 9 & Tuyển 10
  populateGroupedDropdown(DOM.selectActiveExam, manifest, t => `${t.short_title} (${t.badge || "Chính thức"})`);
  populateGroupedDropdown(DOM.selectPracticeExam, manifest, t => `🗓️ ${t.short_title}`);

  const hsg9Tests = manifest.filter(t => getExamCategory(t) === "hsg9");
  const tuyen10Tests = manifest.filter(t => getExamCategory(t) === "tuyen10");

  // Update tab counters & active states
  const cntAll = document.getElementById("tab-count-all");
  const cntHsg9 = document.getElementById("tab-count-hsg9");
  const cntTuyen10 = document.getElementById("tab-count-tuyen10");
  if (cntAll) cntAll.textContent = manifest.length;
  if (cntHsg9) cntHsg9.textContent = hsg9Tests.length;
  if (cntTuyen10) cntTuyen10.textContent = tuyen10Tests.length;

  if (DOM.examGroupTabs) {
    DOM.examGroupTabs.querySelectorAll(".exam-group-tab").forEach(btn => {
      const isAct = btn.dataset.group === (App.activeExamGroup || "all");
      btn.classList.toggle("active", isAct);
      btn.setAttribute("aria-selected", isAct ? "true" : "false");
    });
  }

  // 3. Render Grouped Exam Hub Blocks in Home
  if (DOM.examsGrid) {
    DOM.examsGrid.innerHTML = "";
    const groupDefs = [
      {
        key: "hsg9",
        badgeClass: "badge-hsg9",
        blockClass: "group-hsg9",
        pill: "🏆 HSG 9",
        title: "Nhóm 1: Đề Thi Học Sinh Giỏi Lớp 9 (HSG 9)",
        subtitle: "Các đề thi HSG Tiếng Anh Lớp 9 Cấp Tỉnh/Thành phố & Đề lọc B2",
        items: hsg9Tests
      },
      {
        key: "tuyen10",
        badgeClass: "badge-tuyen10",
        blockClass: "group-tuyen10",
        pill: "🎯 Tuyển 10",
        title: "Nhóm 2: Đề Thi Tuyển Sinh Vào Lớp 10 Chuyên (Tuyển 10)",
        subtitle: "Tuyển chọn đề thi chính thức vào THPT Chuyên các tỉnh/trường trọng điểm",
        items: tuyen10Tests
      }
    ];

    const filterGroup = App.activeExamGroup || "all";
    groupDefs.forEach(g => {
      if (filterGroup !== "all" && filterGroup !== g.key) return;
      const block = document.createElement("div");
      block.className = `exam-group-block ${g.blockClass}`;
      block.dataset.group = g.key;

      const header = document.createElement("div");
      header.className = "exam-group-header";
      header.innerHTML = `
        <div class="exam-group-title-wrap">
          <span class="exam-group-badge ${g.badgeClass}">${g.pill} • ${g.items.length} Đề</span>
          <h3 class="exam-group-title">${g.title}</h3>
        </div>
        <span class="exam-group-subtitle">${g.subtitle}</span>
      `;
      block.appendChild(header);

      const grid = document.createElement("div");
      grid.className = "exams-grid";
      g.items.forEach(test => grid.appendChild(buildExamCardElement(test)));
      block.appendChild(grid);

      DOM.examsGrid.appendChild(block);
    });
  }
}

async function switchTest(targetTestId) {
  if (targetTestId === App.activeTestId) return;

  // Save current test state before switching
  saveLocalState();
  pauseTimer();

  App.activeTestId = targetTestId;
  App.activeTest = getActiveTestMeta();

  // Save preference
  localStorage.setItem("hsg_selected_test_id", targetTestId);
  localStorage.setItem("bluebook_selected_test_id", targetTestId);

  // Update browser URL query param without page reload
  try {
    const url = new URL(window.location.href);
    url.searchParams.set("test", App.activeTest.code || App.activeTest.id);
    window.history.replaceState({}, "", url.toString());
  } catch (e) {}

  // Load new test state and database
  loadLocalState();
  await fetchDatabase(targetTestId);
  setupModuleQuestions();
  updateModuleCardStats();

  // If in practice view, re-render question immediately
  if (document.body.classList.contains("in-practice")) {
    renderCurrentQuestion();
    startModuleTimer();
  }
}

function setupModuleQuestions() {
  if (!App.db) return;

  const mod = App.activeModuleCode;
  if (mod === "ALL") {
    App.questions = App.db.questions;
  } else {
    App.questions = App.db.questions.filter(q => q.module_code === mod);
  }

  App.currentIndex = 0;
  DOM.navTotalLabel.textContent = App.questions.length;
  DOM.selectModule.value = mod;

  renderCurrentQuestion();
}

// ================= TIMER CONTROLS & AUTO-PAUSE LOGIC =================
function pauseTimer() {
  App.timerRunning = false;
  if (DOM.btnTimerPause) {
    DOM.btnTimerPause.textContent = "▶️";
    DOM.btnTimerPause.title = "Tiếp tục tính giờ";
  }
  if (DOM.timerDisplay) {
    DOM.timerDisplay.classList.add("timer-paused");
  }
  if (DOM.zenTimerDisplay) {
    DOM.zenTimerDisplay.classList.add("timer-paused");
  }
}

function resumeTimer() {
  if (App.manualPause) return; // Respect student's manual pause
  App.timerRunning = true;
  if (DOM.btnTimerPause) {
    DOM.btnTimerPause.textContent = "⏸️";
    DOM.btnTimerPause.title = "Tạm dừng";
  }
  if (DOM.timerDisplay) {
    DOM.timerDisplay.classList.remove("timer-paused");
  }
  if (DOM.zenTimerDisplay) {
    DOM.zenTimerDisplay.classList.remove("timer-paused");
  }
}

function shouldTimerRun() {
  if (App.manualPause) return false;

  // 1. Must be in practice view
  if (!DOM.viewPractice || DOM.viewPractice.classList.contains("hidden")) return false;

  // 2. Modals that suspend active practice (error notes, review, calculators, strategies, etc.)
  if (DOM.modalMandatoryReflection && !DOM.modalMandatoryReflection.classList.contains("hidden")) return false;
  if (DOM.modalErrorLog && !DOM.modalErrorLog.classList.contains("hidden")) return false;
  if (DOM.navigatorOverlay && !DOM.navigatorOverlay.classList.contains("hidden")) return false;
  if (DOM.modalStrategies && !DOM.modalStrategies.classList.contains("hidden")) return false;
  if (DOM.modalFinishTest && !DOM.modalFinishTest.classList.contains("hidden")) return false;
  if (DOM.modalSubmitSuccess && !DOM.modalSubmitSuccess.classList.contains("hidden")) return false;
  if (DOM.modalFeedback && !DOM.modalFeedback.classList.contains("hidden")) return false;
  if (DOM.modalAceSATVocab && !DOM.modalAceSATVocab.classList.contains("hidden")) return false;

  // 3. Question status check:
  // If the current question is already completed or just evaluated for review, pause the timer!
  const currentQ = App.currentQuestion || (App.questions ? App.questions[App.currentIndex] : null);
  if (!currentQ) return false;

  const qState = App.studentState.attempts[currentQ.id];
  if (qState) {
    const isFinished = (qState.status && (qState.status.startsWith("mastered") || qState.status === "missed"));
    if (isFinished) return false;
    if (qState.justChecked) return false;
  }

  return true;
}

function syncTimerState() {
  if (shouldTimerRun()) {
    resumeTimer();
  } else {
    pauseTimer();
  }
}

window.pauseTimer = pauseTimer;
window.resumeTimer = resumeTimer;
window.syncTimerState = syncTimerState;

// ================= TIMER =================
function startModuleTimer() {
  clearInterval(App.timerInterval);
  
  const updateDisplay = () => {
    let secs = App.studentState.timer_seconds[App.activeModuleCode] || 0;
    const mins = Math.floor(secs / 60);
    const remSecs = secs % 60;
    const timeStr = `${String(mins).padStart(2, "0")}:${String(remSecs).padStart(2, "0")}`;
    if (DOM.timerDisplay) DOM.timerDisplay.textContent = timeStr;
    if (DOM.zenTimerDisplay) DOM.zenTimerDisplay.textContent = timeStr;
  };

  updateDisplay();

  App.timerInterval = setInterval(() => {
    if (App.timerRunning) {
      if (App.studentState.timer_seconds[App.activeModuleCode] > 0) {
        App.studentState.timer_seconds[App.activeModuleCode]--;
        updateDisplay();
        // Save timer state periodically
        if (App.studentState.timer_seconds[App.activeModuleCode] % 5 === 0) {
          saveLocalState();
        }
      } else {
        if (DOM.timerDisplay) DOM.timerDisplay.textContent = "00:00";
        if (DOM.zenTimerDisplay) DOM.zenTimerDisplay.textContent = "00:00";
        pauseTimer();
      }
    }
  }, 1000);
}

// ================= QUESTION RENDERING =================
function renderCurrentQuestion() {
  const q = App.questions[App.currentIndex];
  if (!q) return;

  App.currentQuestion = q;
  App.selectedChoice = null;

  // Retrieve student's personal state for this question from localStorage
  const qState = App.studentState.attempts[q.id] || {
    attempts: [],
    status: "unanswered",
    efficiency: 0.0,
    marked: false,
    eliminated: []
  };

  // Question Number & Navigation Labels
  if (DOM.qNumberLabel) DOM.qNumberLabel.textContent = `Question ${App.currentIndex + 1} of ${App.questions.length}`;
  if (DOM.navCurrentLabel) DOM.navCurrentLabel.textContent = App.currentIndex + 1;
  if (DOM.qTopicBadge) {
    DOM.qTopicBadge.textContent = q.topic || "";
    DOM.qTopicBadge.title = `Chủ đề: ${q.topic || ""}`;
  }
  if (DOM.qDomainBadge) {
    DOM.qDomainBadge.textContent = q.section || "";
    DOM.qDomainBadge.title = `Phần thi: ${q.section || ""}`;
  }

  // Mark for review
  DOM.chkMarkReview.checked = !!qState.marked;
  DOM.markReviewLabel.classList.toggle("marked", !!qState.marked);

  // PDF Page Sync
  if (DOM.pdfSyncPageNum) DOM.pdfSyncPageNum.textContent = q.pdf_page || 1;
  if (DOM.inputPdfPage) DOM.inputPdfPage.value = q.pdf_page || 1;
  if (DOM.pdfFrame && q.pdf_page) {
    const currentTest = App.activeTest || getActiveTestMeta();
    if (currentTest && currentTest.pdfDriveId) {
      const drivePreview = currentTest.pdfPreviewUrl || `https://drive.google.com/file/d/${currentTest.pdfDriveId}/preview`;
      if (!DOM.pdfFrame.src || !DOM.pdfFrame.src.includes(currentTest.pdfDriveId)) {
        DOM.pdfFrame.src = drivePreview;
      }
    } else {
      const currentPdf = (currentTest && currentTest.pdfPath) ? currentTest.pdfPath : (App.db && App.db.pdf_path ? App.db.pdf_path : "pdf/24-hanoi-de-thi.pdf");
      const targetSrc = `${currentPdf}#page=${q.pdf_page}`;
      if (!DOM.pdfFrame.src || !DOM.pdfFrame.src.includes(`page=${q.pdf_page}`) || !DOM.pdfFrame.src.includes(currentPdf)) {
        DOM.pdfFrame.src = targetSrc;
      }
    }
  }

  // Audio Player Sync for Listening Questions
  if (typeof AudioController !== "undefined" && AudioController.syncForQuestion) {
    AudioController.syncForQuestion(q);
  }

  // Excerpt Accordion (optional)
  if (DOM.excerptPassage) DOM.excerptPassage.textContent = q.passage || "Xem văn bản trên trang đề thi PDF bên trái.";
  if (DOM.excerptPrompt) DOM.excerptPrompt.textContent = q.prompt || "";

  // Render Response Mode: Multiple-Choice or Grid-in
  const isFinished = (qState.status && (qState.status.startsWith("mastered") || qState.status === "missed")) || !!qState.reviewAllHints;

  // Question Header Instruction & Mark for Review visibility (Hidden after trial & error is completed)
  if (DOM.questionTopBar) {
    DOM.questionTopBar.classList.toggle("hidden", isFinished);
  }
  if (DOM.qActionRow) {
    DOM.qActionRow.classList.toggle("hidden", isFinished);
  }

  if (q.is_grid_in) {
    DOM.mcqResponseArea.classList.add("hidden");
    DOM.gridinResponseArea.classList.remove("hidden");
    if (DOM.gridinTitle) {
      DOM.gridinTitle.textContent = q.section || "Student-Produced Response (Điền từ / Biến đổi câu)";
    }
    if (DOM.gridinDesc) {
      DOM.gridinDesc.textContent = q.prompt || "Nhập câu trả lời hoặc câu viết lại vào ô bên dưới. Nhấn Check Answer hoặc phím Enter để chấm bài.";
    }
    DOM.gridinInput.placeholder = q.input_placeholder || "Nhập câu trả lời của em tại đây...";
    DOM.gridinInput.value = (qState.attempts && qState.attempts.length > 0) ? qState.attempts[qState.attempts.length - 1] : "";
    DOM.gridinInput.disabled = isFinished;
    renderGridInSolution(q, qState, isFinished);
  } else {
    DOM.gridinResponseArea.classList.add("hidden");
    DOM.mcqResponseArea.classList.remove("hidden");
    if (DOM.mcqPromptBox) {
      if (q.prompt && q.prompt.trim()) {
        DOM.mcqPromptBox.textContent = q.prompt;
        DOM.mcqPromptBox.classList.remove("hidden");
      } else {
        DOM.mcqPromptBox.textContent = "";
        DOM.mcqPromptBox.classList.add("hidden");
      }
    }
    renderOptions(q, qState, isFinished);
  }

  // Attempt tracker & Slots
  renderAttemptSlots(q, qState);

  // Progressive Hints
  renderHints(q, qState);

  // Visual Thinking Diagram (Mermaid) - Revealed when trial & error is finished
  renderMermaidDiagram(q, isFinished);

  // Math typesetting
  if (window.renderMathInElement) {
    window.renderMathInElement(document.getElementById("pane-content"), {
      delimiters: [
        {left: '$$', right: '$$', display: true},
        {left: '$', right: '$', display: false},
        {left: '\\(', right: '\\)', display: false},
        {left: '\\[', right: '\\]', display: true}
      ],
      throwOnError: false
    });
  }

  // Disable check button until selected
  DOM.btnCheckAnswer.disabled = true;

  // Auto-sync timer based on practice vs review mode
  syncTimerState();
}

function renderGridInSolution(q, qState, isFinished) {
  let solBox = document.getElementById("gridin-solution-box");
  if (!solBox) {
    solBox = document.createElement("div");
    solBox.id = "gridin-solution-box";
    DOM.gridinResponseArea.appendChild(solBox);
  }
  if (!isFinished) {
    solBox.className = "hidden";
    solBox.innerHTML = "";
    return;
  }
  solBox.className = "gridin-solution-card";
  const trapErrors = q.grid_in_explanation?.trap_errors || "Cẩn thận kiểm tra các bẫy đổi đơn vị, làm tròn số thập phân, hoặc điều kiện bài toán.";
  const steps = q.solution_steps || q.pooe_breakdown || "Xem lời giải chi tiết và các bước biến đổi trên bảng gợi ý.";
  
  solBox.innerHTML = `
    <div class="gridin-badge-line">
      <span class="gridin-correct-tag"><span class="badge-icon">✅</span> ĐÁP ÁN ĐÚNG CHUẨN: <strong>${escapeHtml(q.correct_answer)}</strong></span>
    </div>
    <div class="gridin-section">
      <div class="gridin-sec-header">💡 CÁCH GIẢI CHI TIẾT & BƯỚC TÍNH:</div>
      <div class="gridin-sec-body">${escapeHtml(steps)}</div>
    </div>
    <div class="gridin-section gridin-trap">
      <div class="gridin-sec-header trap-header">⚠️ TẠI SAO CÁC KẾT QUẢ KHÁC BỊ SAI / LỖI BẪY:</div>
      <div class="gridin-sec-body">${escapeHtml(trapErrors)}</div>
    </div>
  `;
}

function normalizeFreeText(txt) {
  return (txt || "")
    .trim()
    .toLowerCase()
    .replace(/[.,/#!$%^&*;:{}=\-_`~()?"'’‘“”]/g, "")
    .replace(/\s+/g, " ");
}

function isAnswerMatch(q, choice) {
  if (!q || !choice) return false;
  if (q.is_grid_in) {
    if (q.id === "24hanoi_q105" || q.is_essay || (q.correct_answer && q.correct_answer.startsWith("Model Essay"))) {
      return choice.trim().length >= 10;
    }
    const cleanUser = normalizeFreeText(choice);
    const cleanAns = normalizeFreeText(q.correct_answer);
    if (cleanUser === cleanAns) return true;
    if (Array.isArray(q.acceptable_answers) && q.acceptable_answers.some(acc => cleanUser === normalizeFreeText(acc))) {
      return true;
    }
    try {
      const uVal = evalFraction(choice.replace(/\s+/g, ""));
      const aVal = evalFraction((q.correct_answer || "").replace(/\s+/g, ""));
      if (uVal !== null && aVal !== null && Math.abs(uVal - aVal) < 0.0001) return true;
    } catch (e) {}
    return false;
  }
  const cleanKey = String(choice).trim().toUpperCase();
  if (q.correct_answer && cleanKey === String(q.correct_answer).trim().toUpperCase()) return true;
  if (Array.isArray(q.acceptable_answers) && q.acceptable_answers.length > 0) {
    return q.acceptable_answers.some(acc => cleanKey === String(acc).trim().toUpperCase());
  }
  return false;
}

function getDisplayCorrectAnswer(q) {
  if (!q) return "";
  if (!q.is_grid_in && Array.isArray(q.acceptable_answers) && q.acceptable_answers.length > 1) {
    return q.acceptable_answers.join(" / ");
  }
  return q.correct_answer || "";
}

function renderOptions(q, qState, isFinished) {
  DOM.optionsContainer.innerHTML = "";
  if (isFinished === undefined) {
    isFinished = (qState.status && (qState.status.startsWith("mastered") || qState.status === "missed")) || !!qState.reviewAllHints;
  }
  const eliminated = qState.eliminated || [];

  const defaultKeys = ["A", "B", "C", "D"];
  const opts = (q.options && q.options.length > 0)
    ? q.options
    : defaultKeys.map(k => ({ key: k, text: `Lựa chọn ${k}` }));

  opts.forEach(opt => {
    const row = document.createElement("div");
    row.className = "option-row";
    row.dataset.key = opt.key;

    if (eliminated.includes(opt.key)) {
      row.classList.add("eliminated");
    }

    const isCorrect = isAnswerMatch(q, opt.key);

    if (isFinished) {
      if (isCorrect) {
        row.classList.add("correct");
      } else if (qState.attempts && qState.attempts.includes(opt.key)) {
        row.classList.add("wrong");
      }
    } else if (qState.attempts && qState.attempts.includes(opt.key)) {
      row.classList.add("wrong");
    }

    const isEliminated = eliminated.includes(opt.key);
    const displayText = (opt.text && opt.text !== `Lựa chọn ${opt.key}`) ? opt.text : `Lựa chọn ${opt.key}`;
    row.innerHTML = `
      <div class="option-header-row">
        <div class="option-bubble">${opt.key}</div>
        <div class="option-text-wrap font-medium">${escapeHtml(displayText)}</div>
        ${!isFinished ? `<button type="button" class="btn-strike-option ${isEliminated ? 'is-eliminated' : ''}" title="${isEliminated ? 'Khôi phục phương án ' + opt.key : 'Gạch bỏ phương án ' + opt.key + ' (Eliminate)'}">⨉</button>` : ''}
      </div>
    `;

    // Render explanation for every option (why right / why wrong) when finished
    if (isFinished && q.option_explanations && q.option_explanations[opt.key]) {
      const expText = q.option_explanations[opt.key];
      const expDiv = document.createElement("div");
      expDiv.className = `option-explanation-card ${isCorrect ? 'exp-correct' : 'exp-wrong'}`;
      
      const badgeLabel = isCorrect ? "✅ ĐÁP ÁN ĐÚNG" : "❌ TẠI SAO SAI / BỊ LOẠI";
      
      expDiv.innerHTML = `
        <div class="exp-badge-line">
          <span class="exp-badge-tag ${isCorrect ? 'tag-correct' : 'tag-wrong'}">${badgeLabel}</span>
        </div>
        <div class="exp-text-content">${escapeHtml(expText)}</div>
      `;
      row.appendChild(expDiv);
    }

    // Click option to select
    row.addEventListener("click", (e) => {
      if (e.target.classList.contains("btn-strike-option")) return;
      if (isFinished) return;
      if (row.classList.contains("eliminated")) return;

      if (qState.justChecked) {
        qState.justChecked = false;
        saveLocalState();
        syncTimerState();
      }

      document.querySelectorAll(".option-row").forEach(r => r.classList.remove("selected"));
      row.classList.add("selected");
      App.selectedChoice = opt.key;
      DOM.btnCheckAnswer.disabled = false;
    });

    // Eliminator strike action (Directly integrated on options A, B, C, D)
    const btnStrike = row.querySelector(".btn-strike-option");
    if (btnStrike) {
      btnStrike.addEventListener("click", (e) => {
        e.stopPropagation();
        row.classList.toggle("eliminated");
        const nowEliminated = row.classList.contains("eliminated");
        btnStrike.classList.toggle("is-eliminated", nowEliminated);
        btnStrike.title = nowEliminated ? `Khôi phục phương án ${opt.key}` : `Gạch bỏ phương án ${opt.key} (Eliminate)`;

        if (nowEliminated) {
          if (row.classList.contains("selected")) {
            row.classList.remove("selected");
            App.selectedChoice = null;
            DOM.btnCheckAnswer.disabled = true;
          }
          if (!qState.eliminated) qState.eliminated = [];
          if (!qState.eliminated.includes(opt.key)) qState.eliminated.push(opt.key);
        } else {
          qState.eliminated = (qState.eliminated || []).filter(k => k !== opt.key);
        }
        App.studentState.attempts[q.id] = qState;
        saveLocalState();
      });
    }

    DOM.optionsContainer.appendChild(row);
  });
}

function renderAttemptSlots(q, qState) {
  const attempts = qState.attempts || [];
  const status = qState.status || "unanswered";
  const eff = qState.efficiency || 0;

  const setSlot = (slotEl, idx) => {
    const textEl = slotEl.querySelector(".slot-text");
    if (attempts.length > idx) {
      textEl.textContent = attempts[idx];
      if (status.startsWith("mastered") && idx === attempts.length - 1) {
        textEl.className = "slot-text correct";
      } else {
        textEl.className = "slot-text wrong";
      }
    } else {
      textEl.textContent = "-";
      textEl.className = "slot-text";
    }
  };

  setSlot(DOM.slotL1, 0);
  setSlot(DOM.slotL2, 1);
  setSlot(DOM.slotL3, 2);

  DOM.effVal.textContent = `${Math.round(eff * 100)}%`;

  // Status Alert
  if (status === "mastered_l1") {
    showAlert(true, "🎉 Chính xác! Em đã làm đúng ngay Lần 1 (Hiệu suất 100%).");
  } else if (status === "mastered_l2") {
    showAlert(true, "✅ Rất tốt! Em đã làm đúng ở Lần 2 (Hiệu suất 66.7%).");
  } else if (status === "mastered_l3") {
    showAlert(true, "✅ Đúng ở Lần 3 (Hiệu suất 33.3%). Xem lại gợi ý để nắm chắc kiến thức.");
  } else if (status === "missed") {
    showAlert(false, `❌ Chưa chính xác sau 3 lần. Đáp án đúng là [${getDisplayCorrectAnswer(q)}]. Hãy ghi lại vào Sổ thử sai.`);
  } else if (status.startsWith("retry")) {
    const left = 3 - attempts.length;
    showAlert(false, `⚠️ Chưa chính xác. Em còn ${left} lần thử. Đã mở gợi ý bên dưới!`);
  } else {
    DOM.statusAlert.className = "status-alert hidden";
  }
}

function showAlert(isSuccess, text) {
  DOM.statusAlert.className = `status-alert ${isSuccess ? "success" : "wrong"}`;
  DOM.alertIcon.textContent = isSuccess ? "✅" : "❌";
  DOM.alertText.textContent = text;
}

function renderHints(q, qState) {
  const attempts = qState.attempts || [];
  const isFinished = (qState.status.startsWith("mastered") || qState.status === "missed") || !!qState.reviewAllHints;

  // Tier 1: Định hướng bối cảnh & Tư duy tổng quan (Mở sau Lần 1 hoặc khi hoàn thành)
  if (attempts.length >= 1 || isFinished) {
    DOM.hintText1.innerHTML = q.tier1_hint || q.level1_tip || "Xác định từ khóa trọng tâm và logic ngữ cảnh của câu hỏi.";
    DOM.hintContent1.classList.remove("collapsed");
    DOM.hintCard1.classList.add("unlocked");
  } else {
    DOM.hintText1.textContent = "🔒 Thử sức Lần 1 để mở khóa gợi ý định hướng bối cảnh.";
    DOM.hintContent1.classList.add("collapsed");
    DOM.hintCard1.classList.remove("unlocked");
  }

  // Tier 2: Manh mối cấu trúc & Phân tích loại trừ (Mở sau Lần 2 hoặc khi hoàn thành)
  if (attempts.length >= 2 || isFinished) {
    DOM.hintText2.innerHTML = q.tier2_hint || q.level2_hint || "Áp dụng phương pháp loại trừ và phân tích cấu trúc đối chiếu.";
    DOM.hintContent2.classList.remove("collapsed");
    DOM.hintCard2.classList.add("unlocked");
  } else {
    DOM.hintText2.textContent = "🔒 Thử sức Lần 2 để mở khóa manh mối cấu trúc & loại trừ phương án sai.";
    DOM.hintContent2.classList.add("collapsed");
    DOM.hintCard2.classList.remove("unlocked");
  }

  // Tier 3: Chốt phương pháp & Lời giải chi tiết (Mở sau Lần 3 hoặc khi hoàn thành)
  if (attempts.length >= 3 || isFinished) {
    let sol = q.tier3_hint || q.level3_solution || "Chốt phương pháp: So sánh trực tiếp với giả thiết cốt lõi trong đề.";
    if (isFinished) {
      sol = `<strong>Đáp án đúng: <span class="correct-highlight">[${escapeHtml(getDisplayCorrectAnswer(q))}]</span></strong><br>${sol}`;
    }
    DOM.hintText3.innerHTML = sol;
    DOM.hintContent3.classList.remove("collapsed");
    DOM.hintCard3.classList.add("unlocked");
  } else {
    DOM.hintText3.textContent = "🔒 Mở khóa chốt phương pháp sau 3 lần thử hoặc khi làm đúng.";
    DOM.hintContent3.classList.add("collapsed");
    DOM.hintCard3.classList.remove("unlocked");
  }

  // Tier 4: Strategic Tip & Chiến thuật Chuyên Anh / HSG (Mở khi làm đúng hoặc hoàn thành)
  if (DOM.hintCard4) {
    if (isFinished) {
      let content = "";
      if (q.tier4_hint) {
        content += `<p style="margin-bottom: 8px;"><strong>🎯 Phân tích Chiến thuật Chuyên sâu:</strong> ${escapeHtml(q.tier4_hint)}</p>`;
      }
      if (q.princeton_strategy) {
        content += `<p style="margin-bottom: 8px;"><strong>🎯 Chiến thuật Phòng thi:</strong> ${escapeHtml(q.princeton_strategy)}</p>`;
      }
      if (q.target_clue) {
        content += `<p style="margin-bottom: 8px;"><strong>🔍 Phân tích Manh mối & Target:</strong> ${escapeHtml(q.target_clue)}</p>`;
      }
      if (q.pro_tip) {
        content += `<p style="margin-bottom: 8px;"><strong>💡 Mẹo độc quyền Pro-Tip:</strong> ${escapeHtml(q.pro_tip)}</p>`;
      }
      if (!content) {
        content = `<strong>✨ Chiến thuật Chuyên Anh & HSG:</strong><br>${escapeHtml(q.strategic_tip || "Nắm vững quy tắc ngữ pháp, collocation và kỹ năng tư duy phản biện.")}`;
      }
      DOM.hintText4.innerHTML = content;
      DOM.hintContent4.classList.remove("collapsed");
      DOM.hintCard4.classList.add("unlocked");
    } else {
      DOM.hintText4.textContent = "🔒 Hoàn thành câu hỏi để mở khóa phân tích chiến thuật & mẹo độc quyền cho học sinh giỏi.";
      DOM.hintContent4.classList.add("collapsed");
      DOM.hintCard4.classList.remove("unlocked");
    }
  }
}

// ================= MERMAID POP-UP MODAL & PAN-ZOOM CONTROLLER =================
const MermaidPanZoom = {
  baseW: 800,
  baseH: 600,
  panX: 0,
  panY: 0,
  scale: 1,
  fitScale: 1,
  minScale: 0.1,
  maxScale: 6.0,
  isDragging: false,
  isPinching: false,
  activePointers: new Map(),
  dragStart: { x: 0, y: 0 },
  panStart: { x: 0, y: 0 },
  initialPinchDist: 0,
  initialPinchMid: { x: 0, y: 0 },
  initialPinchScale: 1,
  initialPinchPan: { x: 0, y: 0 },
  transitionTimer: null,
  isInitialized: false,

  init() {
    if (this.isInitialized || !DOM.mermaidViewport || !DOM.mermaidCanvas) return;
    this.isInitialized = true;

    // Mouse wheel zooming centered at mouse pointer
    DOM.mermaidViewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const focusX = e.clientX - rect.left;
      const focusY = e.clientY - rect.top;
      const factor = e.deltaY < 0 ? 1.15 : (1 / 1.15);
      this.zoomBy(factor, focusX, focusY, false);
    }, { passive: false });

    // Pointer events (unifies Mouse drag and Touch pinch/pan on all devices)
    DOM.mermaidViewport.addEventListener("pointerdown", (e) => {
      try {
        DOM.mermaidViewport.setPointerCapture(e.pointerId);
      } catch (_) {}
      this.onPointerDown(e);
    });

    DOM.mermaidViewport.addEventListener("pointermove", (e) => {
      this.onPointerMove(e);
    });

    const pointerEnd = (e) => {
      try {
        if (DOM.mermaidViewport.hasPointerCapture(e.pointerId)) {
          DOM.mermaidViewport.releasePointerCapture(e.pointerId);
        }
      } catch (_) {}
      this.onPointerUp(e);
    };

    DOM.mermaidViewport.addEventListener("pointerup", pointerEnd);
    DOM.mermaidViewport.addEventListener("pointercancel", pointerEnd);

    // Safari iOS gesture prevention to avoid bouncing the whole page
    DOM.mermaidViewport.addEventListener("gesturestart", (e) => e.preventDefault());
    DOM.mermaidViewport.addEventListener("gesturechange", (e) => e.preventDefault());
    DOM.mermaidViewport.addEventListener("gestureend", (e) => e.preventDefault());

    // Double-click to toggle fit vs zoom in
    DOM.mermaidViewport.addEventListener("dblclick", (e) => {
      e.preventDefault();
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const focusX = e.clientX - rect.left;
      const focusY = e.clientY - rect.top;
      if (Math.abs(this.scale - this.fitScale) / (this.fitScale || 1) < 0.15) {
        this.zoomTo(this.fitScale * 1.8, focusX, focusY, true);
      } else {
        this.fitToView(true);
      }
    });

    // Toolbar controls
    if (DOM.btnMmZoomIn) {
      DOM.btnMmZoomIn.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = DOM.mermaidViewport.getBoundingClientRect();
        this.zoomBy(1.25, rect.width / 2, rect.height / 2, true);
      });
    }

    if (DOM.btnMmZoomOut) {
      DOM.btnMmZoomOut.addEventListener("click", (e) => {
        e.stopPropagation();
        const rect = DOM.mermaidViewport.getBoundingClientRect();
        this.zoomBy(1 / 1.25, rect.width / 2, rect.height / 2, true);
      });
    }

    if (DOM.btnMmZoomReset) {
      DOM.btnMmZoomReset.addEventListener("click", (e) => {
        e.stopPropagation();
        this.fitToView(true);
      });
    }

    // Auto re-fit on window resize if modal is visible
    window.addEventListener("resize", () => {
      if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
        this.fitToView(false);
      }
    });
  },

  initDiagram(baseW, baseH) {
    this.baseW = Math.max(100, baseW || 800);
    this.baseH = Math.max(100, baseH || 600);
    this.activePointers.clear();
    this.isDragging = false;
    this.isPinching = false;
    if (DOM.mermaidViewport) {
      DOM.mermaidViewport.classList.remove("is-dragging");
    }
    // Delay 1 frame to ensure DOM layout / modal visibility is ready
    requestAnimationFrame(() => {
      this.fitToView(false);
    });
  },

  fitToView(smooth = false) {
    if (!DOM.mermaidViewport || !DOM.mermaidCanvas) return;
    const vpW = DOM.mermaidViewport.clientWidth || 800;
    const vpH = DOM.mermaidViewport.clientHeight || 500;

    // 48px padding (24px each side) for comfortable breathing room
    const padding = 48;
    const availW = Math.max(100, vpW - padding);
    const availH = Math.max(100, vpH - padding);

    const scaleX = availW / this.baseW;
    const scaleY = availH / this.baseH;

    // Diagram fits 100% visible on screen; cap at 1.25x so tiny diagrams aren't blown up
    this.fitScale = Math.min(scaleX, scaleY, 1.25);
    this.scale = this.fitScale;

    // Set zoom boundaries
    this.minScale = Math.max(0.1, this.fitScale * 0.35);
    this.maxScale = Math.max(4.0, this.fitScale * 5.0);

    // Center in viewport
    const renderedW = this.baseW * this.scale;
    const renderedH = this.baseH * this.scale;
    this.panX = (vpW - renderedW) / 2;
    this.panY = (vpH - renderedH) / 2;

    this.applyTransform(smooth);
  },

  zoomBy(factor, focusX, focusY, smooth = false) {
    this.zoomTo(this.scale * factor, focusX, focusY, smooth);
  },

  zoomTo(targetScale, focusX, focusY, smooth = false) {
    const clampedScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
    if (Math.abs(clampedScale - this.scale) < 0.0001) return;

    const r = clampedScale / this.scale;
    this.panX = focusX - (focusX - this.panX) * r;
    this.panY = focusY - (focusY - this.panY) * r;
    this.scale = clampedScale;

    this.applyTransform(smooth);
  },

  applyTransform(smooth = false) {
    if (!DOM.mermaidCanvas) return;
    if (smooth) {
      DOM.mermaidCanvas.classList.add("smooth-transition");
      clearTimeout(this.transitionTimer);
      this.transitionTimer = setTimeout(() => {
        if (DOM.mermaidCanvas) {
          DOM.mermaidCanvas.classList.remove("smooth-transition");
        }
      }, 260);
    } else {
      DOM.mermaidCanvas.classList.remove("smooth-transition");
    }

    DOM.mermaidCanvas.style.transform = `translate3d(${this.panX.toFixed(2)}px, ${this.panY.toFixed(2)}px, 0) scale(${this.scale.toFixed(4)})`;
    this.updateZoomDisplay();
  },

  updateZoomDisplay() {
    if (!DOM.mmZoomLevel) return;
    const pct = Math.round((this.scale / (this.fitScale || 1)) * 100);
    DOM.mmZoomLevel.textContent = `${pct}%`;
  },

  onPointerDown(e) {
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (this.activePointers.size === 1) {
      this.isDragging = true;
      this.dragStart = { x: e.clientX, y: e.clientY };
      this.panStart = { x: this.panX, y: this.panY };
      if (DOM.mermaidViewport) DOM.mermaidViewport.classList.add("is-dragging");
    } else if (this.activePointers.size === 2) {
      this.isDragging = false;
      this.isPinching = true;
      const pts = Array.from(this.activePointers.values());
      this.initialPinchDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      this.initialPinchMid = {
        x: (pts[0].x + pts[1].x) / 2 - rect.left,
        y: (pts[0].y + pts[1].y) / 2 - rect.top
      };
      this.initialPinchScale = this.scale;
      this.initialPinchPan = { x: this.panX, y: this.panY };
    }
  },

  onPointerMove(e) {
    if (!this.activePointers.has(e.pointerId)) return;
    this.activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (this.isPinching && this.activePointers.size === 2) {
      const pts = Array.from(this.activePointers.values());
      const currentDist = Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
      const rect = DOM.mermaidViewport.getBoundingClientRect();
      const currentMid = {
        x: (pts[0].x + pts[1].x) / 2 - rect.left,
        y: (pts[0].y + pts[1].y) / 2 - rect.top
      };

      if (this.initialPinchDist > 5) {
        const pinchFactor = currentDist / this.initialPinchDist;
        let targetScale = this.initialPinchScale * pinchFactor;
        targetScale = Math.max(this.minScale, Math.min(this.maxScale, targetScale));
        const r = targetScale / this.initialPinchScale;
        this.scale = targetScale;
        this.panX = this.initialPinchMid.x - (this.initialPinchMid.x - this.initialPinchPan.x) * r + (currentMid.x - this.initialPinchMid.x);
        this.panY = this.initialPinchMid.y - (this.initialPinchMid.y - this.initialPinchPan.y) * r + (currentMid.y - this.initialPinchMid.y);
        this.applyTransform(false);
      }
    } else if (this.isDragging && this.activePointers.size === 1) {
      const dx = e.clientX - this.dragStart.x;
      const dy = e.clientY - this.dragStart.y;
      this.panX = this.panStart.x + dx;
      this.panY = this.panStart.y + dy;
      this.applyTransform(false);
    }
  },

  onPointerUp(e) {
    this.activePointers.delete(e.pointerId);
    if (this.activePointers.size === 0) {
      this.isDragging = false;
      this.isPinching = false;
      if (DOM.mermaidViewport) DOM.mermaidViewport.classList.remove("is-dragging");
    } else if (this.activePointers.size === 1) {
      this.isPinching = false;
      this.isDragging = true;
      const rem = Array.from(this.activePointers.values())[0];
      this.dragStart = { x: rem.x, y: rem.y };
      this.panStart = { x: this.panX, y: this.panY };
    }
  }
};

async function openMermaidModal() {
  const q = App.currentQuestion;
  if (!q || !q.mermaid_diagram || !q.mermaid_diagram.trim()) return;

  pauseTimer();

  const qIndex = App.currentIndex + 1;
  const modTitle = DOM.selectModule ? DOM.selectModule.options[DOM.selectModule.selectedIndex].text.split("(")[0].trim() : App.activeModuleCode;

  if (DOM.mermaidModalTitle) {
    DOM.mermaidModalTitle.textContent = `${modTitle} • Câu ${qIndex}: ${q.topic || 'Sơ đồ tư duy logic'}`;
  }

  if (DOM.modalMermaid) {
    DOM.modalMermaid.classList.remove("hidden");
  }

  MermaidPanZoom.init();
  await renderMermaidDiagramContent(q);
}

function closeMermaidModal() {
  if (DOM.modalMermaid) {
    DOM.modalMermaid.classList.add("hidden");
  }
}

async function renderMermaidDiagramContent(q) {
  if (!DOM.mermaidViewer) return;
  const rawCode = q.mermaid_diagram.trim();
  const targetQId = q.id;
  const renderId = `mermaid-svg-modal-${q.id || App.currentIndex}-${Date.now()}`;

  if (window.mermaid) {
    try {
      const { svg } = await mermaid.render(renderId, rawCode);
      if (App.currentQuestion && App.currentQuestion.id === targetQId) {
        DOM.mermaidViewer.innerHTML = svg;
        prepareMermaidSvg();
      }
    } catch (err) {
      console.warn("Mermaid render error for Q" + q.id, err);
      if (App.currentQuestion && App.currentQuestion.id === targetQId) {
        DOM.mermaidViewer.innerHTML = `<pre class="mermaid-raw-fallback">${escapeHtml(rawCode)}</pre>`;
        MermaidPanZoom.initDiagram(700, 400);
      }
    }
  } else {
    DOM.mermaidViewer.innerHTML = `<pre class="mermaid-raw-fallback">${escapeHtml(rawCode)}</pre>`;
    MermaidPanZoom.initDiagram(700, 400);
  }
}

function prepareMermaidSvg() {
  if (!DOM.mermaidViewer) return;
  const svgEl = DOM.mermaidViewer.querySelector("svg");
  if (!svgEl) return;

  // Extract base natural dimensions
  let baseW = 0;
  let baseH = 0;

  const vb = svgEl.getAttribute("viewBox");
  if (vb) {
    const parts = vb.trim().split(/[\s,]+/).map(Number);
    if (parts.length === 4 && parts[2] > 0 && parts[3] > 0) {
      baseW = parts[2];
      baseH = parts[3];
    }
  }

  if (!baseW || !baseH) {
    try {
      const bbox = svgEl.getBBox();
      if (bbox && bbox.width > 0 && bbox.height > 0) {
        baseW = bbox.width + (bbox.x > 0 ? bbox.x * 2 : 20);
        baseH = bbox.height + (bbox.y > 0 ? bbox.y * 2 : 20);
      }
    } catch (_) {}
  }

  if (!baseW || !baseH) {
    baseW = parseFloat(svgEl.getAttribute("width")) || svgEl.clientWidth || 900;
    baseH = parseFloat(svgEl.getAttribute("height")) || svgEl.clientHeight || 600;
  }

  // Ensure viewBox is properly defined so SVG scales cleanly
  if (!svgEl.getAttribute("viewBox") && baseW > 0 && baseH > 0) {
    svgEl.setAttribute("viewBox", `0 0 ${baseW} ${baseH}`);
  }

  // Set explicit base dimensions on SVG and remove inline max-width
  svgEl.removeAttribute("width");
  svgEl.removeAttribute("height");
  svgEl.style.width = `${baseW}px`;
  svgEl.style.height = `${baseH}px`;
  svgEl.style.maxWidth = "none";
  svgEl.style.maxHeight = "none";
  svgEl.style.display = "block";

  MermaidPanZoom.initDiagram(baseW, baseH);
}

function renderMermaidDiagram(q, isFinished) {
  const hasMermaid = isFinished && q.mermaid_diagram && q.mermaid_diagram.trim().length > 0;

  if (DOM.btnQMermaid) {
    DOM.btnQMermaid.classList.toggle("hidden", !hasMermaid);
  }

  if (DOM.mermaidTriggerBanner) {
    DOM.mermaidTriggerBanner.classList.toggle("hidden", !hasMermaid);
  }

  // If modal is currently open and user changed questions, sync or close
  if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
    if (hasMermaid) {
      openMermaidModal();
    } else {
      closeMermaidModal();
    }
  }
}

// ================= SUBMIT / CHECK ANSWER (100% LOCALSTORAGE) =================
function checkAnswer() {
  const q = App.currentQuestion;
  if (!q) return;

  let choice = App.selectedChoice;
  if (q.is_grid_in) {
    choice = DOM.gridinInput.value.trim();
  }

  if (!choice) return;

  const qState = App.studentState.attempts[q.id] || {
    attempts: [],
    status: "unanswered",
    efficiency: 0.0,
    marked: false,
    eliminated: []
  };

  qState.attempts = qState.attempts || [];
  qState.attempts.push(choice);
  const attemptCount = qState.attempts.length;

  // Evaluation via shared answer matcher (supports variants, fractions & multi-key MCQ)
  const isCorrect = isAnswerMatch(q, choice);

  // Scoring & Error Tracking
  if (isCorrect) {
    if (attemptCount === 1) {
      qState.status = "mastered_l1";
      qState.efficiency = 1.0;
    } else if (attemptCount === 2) {
      qState.status = "mastered_l2";
      qState.efficiency = 0.667;
    } else {
      qState.status = "mastered_l3";
      qState.efficiency = 0.333;
    }

    // Did the student make any mistake prior to getting it right?
    if (qState.had_mistake || attemptCount > 1) {
      if (!qState.error_logged) {
        qState.needs_error_log = true;
      }
    }
  } else {
    qState.had_mistake = true;
    if (attemptCount >= 3) {
      qState.status = "missed";
      qState.efficiency = 0.0;
      if (!qState.error_logged) {
        qState.needs_error_log = true;
      }
    } else {
      qState.status = `retry_l${attemptCount + 1}`;
      qState.efficiency = 0.0;
    }
  }

  // Save to Student's LocalStorage
  App.studentState.attempts[q.id] = qState;
  saveLocalState();

  // Pause timer so student can review explanations, hints, or record reflection without penalty
  pauseTimer();

  // Re-render UI
  renderCurrentQuestion();

  // If question is completed (correct or 3 attempts) and has unlogged mistake, show mandatory reflection modal!
  if ((isCorrect || attemptCount >= 3) && qState.needs_error_log && !qState.error_logged) {
    setTimeout(() => {
      openMandatoryReflectionModal(q, qState);
    }, 400);
  }
}

function evalFraction(str) {
  if (str.includes('/')) {
    const parts = str.split('/');
    if (parts.length === 2) {
      const num = parseFloat(parts[0]);
      const den = parseFloat(parts[1]);
      if (den !== 0) return num / den;
    }
  }
  const val = parseFloat(str);
  return isNaN(val) ? null : val;
}

// ================= BLUEBOOK QUESTION NAVIGATOR POPUP =================
function renderNavigatorTiles() {
  DOM.navTilesGrid.innerHTML = "";
  DOM.navModalModuleTitle.textContent = `${DOM.selectModule.options[DOM.selectModule.selectedIndex].text}`;

  App.questions.forEach((q, idx) => {
    const qState = App.studentState.attempts[q.id] || { status: "unanswered", attempts: [], marked: false };
    const tile = document.createElement("div");
    tile.className = "nav-tile";
    tile.textContent = idx + 1;

    if (idx === App.currentIndex) tile.classList.add("current");
    if (qState.attempts && qState.attempts.length > 0) tile.classList.add("answered");
    if (qState.marked) tile.classList.add("marked");

    tile.addEventListener("click", () => {
      if (idx !== App.currentIndex && !checkCanNavigate()) return;
      if (idx !== App.currentIndex) {
        App.currentIndex = idx;
        renderCurrentQuestion();
      }
      DOM.navigatorOverlay.classList.add("hidden");
    });

    DOM.navTilesGrid.appendChild(tile);
  });
}

// ================= PDF NAVIGATION (GOOGLE DRIVE OFFICIAL) =================
function navigatePdf(page, zoom = null) {
  const p = Math.max(1, Math.min(44, parseInt(page) || 1));
  if (DOM.pdfSyncPageNum) DOM.pdfSyncPageNum.textContent = p;
}

// ================= ERROR LOG & NOTEBOOK UTILS =================
function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function formatVocabHtml(vocabText) {
  if (!vocabText) return "";
  const lines = vocabText.split(/[\n;]+/).map(s => s.trim()).filter(Boolean);
  if (lines.length > 1) {
    return `<div style="display: flex; flex-direction: column; gap: 4px; margin-top: 4px;">` +
      lines.map(line => {
        const parts = line.split(/[:=–-]/);
        if (parts.length >= 2) {
          const word = parts[0].trim();
          const def = parts.slice(1).join("=").trim();
          return `<div><span class="vocab-tag-highlight">${escapeHtml(word)}</span>: ${escapeHtml(def)}</div>`;
        }
        return `<div>• ${escapeHtml(line)}</div>`;
      }).join("") + `</div>`;
  }
  return `<span>${escapeHtml(vocabText)}</span>`;
}

// ================= SMART VOCABULARY & ERROR NOTEBOOK CONTROLLER =================
function speakWord(text) {
  if (!text || !window.speechSynthesis) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = 0.9;
    window.speechSynthesis.speak(u);
  } catch (e) {
    console.warn("SpeechSynthesis error:", e);
  }
}

function jumpToQuestionById(qId) {
  if (!qId || !App.questions) return;
  const idx = App.questions.findIndex(q => String(q.id) === String(qId) || q.master_id === qId);
  if (idx !== -1) {
    App.currentIndex = idx;
    renderCurrentQuestion();
    showView("practice");
  }
}

function updateTotalNotebookBadge() {
  const errList = App.studentState.error_logs || [];
  const vocabList = App.studentState.vocab_notes || [];
  const totalNotes = errList.length + vocabList.length;

  if (DOM.badgeErrorCount) DOM.badgeErrorCount.textContent = totalNotes;
  if (DOM.badgeNotebookCount) {
    DOM.badgeNotebookCount.textContent = `${vocabList.length} từ vựng • ${errList.length} bẫy sai`;
  }
  if (DOM.badgeTabVocabCount) {
    DOM.badgeTabVocabCount.textContent = vocabList.length;
  }
  if (DOM.badgeTabTrapsCount) {
    DOM.badgeTabTrapsCount.textContent = errList.length;
  }
}

function updateErrorBadge() {
  updateTotalNotebookBadge();
}

function switchNotebookTab(tabName) {
  App.activeNotebookTab = tabName;
  if (DOM.nbTabBtnVocab) DOM.nbTabBtnVocab.classList.toggle("active", tabName === "vocab");
  if (DOM.nbTabBtnTraps) DOM.nbTabBtnTraps.classList.toggle("active", tabName === "traps");
  if (DOM.nbPaneVocab) DOM.nbPaneVocab.classList.toggle("hidden", tabName !== "vocab");
  if (DOM.nbPaneTraps) DOM.nbPaneTraps.classList.toggle("hidden", tabName !== "traps");

  if (tabName === "vocab") {
    renderVocabNotes();
  } else {
    renderErrorLogs();
  }
}

function renderVocabNotes() {
  const list = App.studentState.vocab_notes || [];
  const total = list.length;
  const learning = list.filter(v => v.status !== "mastered").length;
  const mastered = list.filter(v => v.status === "mastered").length;
  const idioms = list.filter(v => v.type === "idiom" || v.type === "phrasal").length;

  if (DOM.countVocabAll) DOM.countVocabAll.textContent = total;
  if (DOM.countVocabLearning) DOM.countVocabLearning.textContent = learning;
  if (DOM.countVocabMastered) DOM.countVocabMastered.textContent = mastered;
  if (DOM.countVocabIdioms) DOM.countVocabIdioms.textContent = idioms;

  updateTotalNotebookBadge();

  if (!DOM.vocabLogList) return;
  DOM.vocabLogList.innerHTML = "";

  const qLower = (App.vocabSearchQuery || "").toLowerCase();
  const filtered = list.filter(item => {
    if (App.vocabFilterStatus === "learning" && item.status === "mastered") return false;
    if (App.vocabFilterStatus === "mastered" && item.status !== "mastered") return false;
    if (App.vocabFilterStatus === "idiom_phrasal" && item.type !== "idiom" && item.type !== "phrasal") return false;

    if (!qLower) return true;
    const target = [item.word, item.meaning, item.type, item.ipa, item.example, item.collocations, item.q_label].filter(Boolean).join(" ").toLowerCase();
    return target.includes(qLower);
  });

  if (filtered.length === 0) {
    DOM.vocabLogList.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px 16px; color: #64748b;">
        <div style="font-size: 36px; margin-bottom: 8px;">📖</div>
        <div style="font-weight: 700; font-size: 15px; color: #1e293b;">Chưa có từ vựng nào trong mục này</div>
        <div style="font-size: 13px; margin-top: 4px;">
          ${qLower ? `Không tìm thấy từ khớp với "${escapeHtml(qLower)}".` : `Em có thể bấm <strong>+ Thêm từ mới</strong> hoặc bấm <strong>📖 + Ghi từ mới (phím V)</strong> khi làm bài!`}
        </div>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    const card = document.createElement("div");
    card.className = `vocab-entry-card ${item.status === "mastered" ? "is-mastered" : ""}`;
    card.setAttribute("data-id", item.id);

    const typeLabels = {
      adjective: "adj",
      noun: "n",
      verb: "v",
      adverb: "adv",
      idiom: "idiom",
      phrasal: "phrasal",
      collocation: "colloc",
      other: "word"
    };
    const typeShort = typeLabels[item.type] || item.type || "word";

    card.innerHTML = `
      <div class="v-card-top">
        <div class="v-card-word-group">
          <span class="v-card-word">${escapeHtml(item.word)}</span>
          <span class="v-card-type">[${escapeHtml(typeShort)}]</span>
          <button type="button" class="btn-v-speak" title="Nghe phát âm">🔊</button>
          ${item.ipa ? `<span class="v-card-ipa">${escapeHtml(item.ipa)}</span>` : ""}
        </div>
        <div class="v-card-badges">
          ${item.q_label ? `<span class="v-badge-q" title="Bấm để nhảy tới câu hỏi">${escapeHtml(item.q_label)}</span>` : ""}
          <button type="button" class="v-status-toggle ${item.status === "mastered" ? "mastered" : ""}">
            ${item.status === "mastered" ? "✅ Đã thuộc" : "🔄 Đang học"}
          </button>
        </div>
      </div>
      <div class="v-card-meaning">
        <strong>Nghĩa:</strong> ${escapeHtml(item.meaning || "")}
      </div>
      ${item.example ? `
        <div class="v-card-example">
          <strong>Ví dụ:</strong> ${escapeHtml(item.example)}
        </div>
      ` : ""}
      ${item.collocations ? `
        <div class="v-card-collocations">
          <strong>Cụm đi kèm:</strong> ${escapeHtml(item.collocations)}
        </div>
      ` : ""}
      <div class="v-card-actions">
        <button type="button" class="btn-v-edit">✏️ Sửa</button>
        <button type="button" class="btn-v-delete">🗑️ Xóa</button>
      </div>
    `;

    card.querySelector(".btn-v-speak").addEventListener("click", () => {
      speakWord(item.word);
    });

    const qBadge = card.querySelector(".v-badge-q");
    if (qBadge && item.question_id) {
      qBadge.addEventListener("click", () => {
        jumpToQuestionById(item.question_id);
        if (DOM.modalErrorLog) DOM.modalErrorLog.classList.add("hidden");
      });
    }

    card.querySelector(".v-status-toggle").addEventListener("click", () => {
      item.status = (item.status === "mastered") ? "learning" : "mastered";
      saveLocalState();
      renderVocabNotes();
    });

    card.querySelector(".btn-v-edit").addEventListener("click", () => {
      openEditVocabPrompt(item);
    });

    card.querySelector(".btn-v-delete").addEventListener("click", () => {
      if (confirm(`Em có chắc muốn xóa từ "${item.word}" khỏi sổ tay không?`)) {
        App.studentState.vocab_notes = (App.studentState.vocab_notes || []).filter(v => v.id !== item.id);
        saveLocalState();
        renderVocabNotes();
      }
    });

    DOM.vocabLogList.appendChild(card);
  });
}

function openEditVocabPrompt(item) {
  const newWord = prompt("Từ vựng / Cụm từ:", item.word);
  if (!newWord || !newWord.trim()) return;
  const newMeaning = prompt("Nghĩa tiếng Việt:", item.meaning || "");
  if (!newMeaning || !newMeaning.trim()) return;
  const newExample = prompt("Câu ví dụ / Ngữ cảnh:", item.example || "");

  item.word = newWord.trim();
  item.meaning = newMeaning.trim();
  item.example = newExample ? newExample.trim() : "";
  saveLocalState();
  renderVocabNotes();
}

function openQuickVocabModal(prefillWord = "", prefillExample = "") {
  pauseTimer();
  const curQ = App.currentQuestion;
  const qLabel = curQ ? (curQ.q_label || `Câu ${curQ.id}`) : "Chung";

  if (DOM.qvQContextBadge) {
    DOM.qvQContextBadge.textContent = curQ ? `${qLabel} (${curQ.section || curQ.module_code || ""})` : "Ghi chép tự do";
  }

  // Pre-fill word from selection if any
  let sel = "";
  try {
    sel = window.getSelection().toString().trim();
  } catch (e) {}
  const wordToUse = prefillWord || (sel && sel.length < 60 ? sel : "");

  if (DOM.qvInputWord) DOM.qvInputWord.value = wordToUse;
  if (DOM.qvInputMeaning) DOM.qvInputMeaning.value = "";
  if (DOM.qvInputIpa) DOM.qvInputIpa.value = "";
  if (DOM.qvInputCollocations) DOM.qvInputCollocations.value = "";

  // Pre-fill example
  let exampleText = prefillExample;
  if (!exampleText && curQ) {
    exampleText = curQ.prompt || curQ.passage || "";
  }
  if (DOM.qvInputExample) DOM.qvInputExample.value = exampleText;

  if (DOM.qvMoreFields) DOM.qvMoreFields.classList.add("hidden");

  if (DOM.modalQuickVocab) {
    DOM.modalQuickVocab.classList.remove("hidden");
    setTimeout(() => {
      if (wordToUse && DOM.qvInputMeaning) {
        DOM.qvInputMeaning.focus();
      } else if (DOM.qvInputWord) {
        DOM.qvInputWord.focus();
      }
    }, 150);
  }
}

function closeQuickVocabModal() {
  if (DOM.modalQuickVocab) DOM.modalQuickVocab.classList.add("hidden");
  syncTimerState();
}

function handleSaveQuickVocab() {
  const word = DOM.qvInputWord ? DOM.qvInputWord.value.trim() : "";
  const meaning = DOM.qvInputMeaning ? DOM.qvInputMeaning.value.trim() : "";
  if (!word || !meaning) {
    alert("Vui lòng điền ít nhất Từ vựng và Nghĩa tiếng Việt!");
    return;
  }

  const curQ = App.currentQuestion;
  const newEntry = {
    id: "voc_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
    word: word,
    type: DOM.qvSelectType ? DOM.qvSelectType.value : "adjective",
    meaning: meaning,
    ipa: DOM.qvInputIpa ? DOM.qvInputIpa.value.trim() : "",
    collocations: DOM.qvInputCollocations ? DOM.qvInputCollocations.value.trim() : "",
    example: DOM.qvInputExample ? DOM.qvInputExample.value.trim() : "",
    question_id: curQ ? curQ.id : null,
    q_label: curQ ? (curQ.q_label || `Câu ${curQ.id}`) : "",
    module: curQ ? curQ.module_code : "",
    status: "learning",
    created_at: new Date().toISOString()
  };

  if (!App.studentState.vocab_notes) App.studentState.vocab_notes = [];
  App.studentState.vocab_notes.unshift(newEntry);
  saveLocalState();
  renderVocabNotes();
  closeQuickVocabModal();

  showAlert(true, `✨ Đã lưu từ "${word}" vào Sổ tay từ vựng!`);
}

// Personal Flashcard Mode
function openPersonalFlashcardModal() {
  const list = App.studentState.vocab_notes || [];
  if (list.length === 0) {
    alert("Em chưa lưu từ vựng nào vào sổ tay! Hãy ghi lại một vài từ mới trước khi ôn tập nhé.");
    return;
  }
  App.personalFcList = [...list];
  App.personalFcIndex = 0;
  renderPersonalFlashcardCard();
  if (DOM.modalPersonalFc) DOM.modalPersonalFc.classList.remove("hidden");
}

function renderPersonalFlashcardCard() {
  const list = App.personalFcList || [];
  if (list.length === 0) return;
  const idx = App.personalFcIndex;
  const item = list[idx];
  if (!item) return;

  if (DOM.pfcCounter) DOM.pfcCounter.textContent = `Thẻ ${idx + 1} / ${list.length}`;
  if (DOM.pfcStatusBadge) {
    DOM.pfcStatusBadge.textContent = item.status === "mastered" ? "✅ Đã thuộc" : "🔄 Đang học";
    DOM.pfcStatusBadge.className = `pfc-status-badge ${item.status === "mastered" ? "mastered" : ""}`;
  }
  if (DOM.pfcCardType) DOM.pfcCardType.textContent = `[${item.type || "word"}]`;
  if (DOM.pfcCardWord) DOM.pfcCardWord.textContent = item.word;
  if (DOM.pfcCardIpa) DOM.pfcCardIpa.textContent = item.ipa || "";
  if (DOM.pfcCardMeaning) DOM.pfcCardMeaning.textContent = item.meaning;
  if (DOM.pfcCardExample) {
    DOM.pfcCardExample.innerHTML = item.example ? `<strong>Ví dụ:</strong> "${escapeHtml(item.example)}"` : "<em>Chưa có ví dụ</em>";
  }
  if (DOM.pfcCardCollocations) {
    DOM.pfcCardCollocations.style.display = item.collocations ? "block" : "none";
    DOM.pfcCardCollocations.innerHTML = `<strong>Cụm đi kèm:</strong> ${escapeHtml(item.collocations || "")}`;
  }
  if (DOM.pfcCardQOrigin) {
    DOM.pfcCardQOrigin.textContent = item.q_label ? `📘 Nguồn: ${item.q_label}` : "";
  }

  if (DOM.pfcCardInner) DOM.pfcCardInner.classList.remove("flipped");

  if (DOM.pfcMasterText) {
    DOM.pfcMasterText.textContent = item.status === "mastered" ? "Đánh dấu Đang học" : "Đánh dấu Đã thuộc";
  }
  if (DOM.pfcMasterIcon) {
    DOM.pfcMasterIcon.textContent = item.status === "mastered" ? "🔄" : "✅";
  }
}

function exportVocabToExcel() {
  const list = App.studentState.vocab_notes || [];
  if (list.length === 0) {
    alert("Chưa có từ vựng nào để xuất file!");
    return;
  }
  if (!window.XLSX) {
    alert("Thư viện Excel đang tải, vui lòng thử lại sau giây lát.");
    return;
  }

  const rows = [
    ["STT", "Từ vựng / Cụm từ", "Từ loại", "Phiên âm", "Nghĩa tiếng Việt", "Collocations / Đồng nghĩa", "Ví dụ / Ngữ cảnh", "Câu hỏi nguồn", "Tình trạng"]
  ];

  list.forEach((item, i) => {
    rows.push([
      i + 1,
      item.word || "",
      item.type || "",
      item.ipa || "",
      item.meaning || "",
      item.collocations || "",
      item.example || "",
      item.q_label || "",
      item.status === "mastered" ? "Đã thuộc" : "Đang học"
    ]);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, "So_Tay_Tu_Vung");

  const studentName = (App.studentState.student_name || "Hoc_Sinh").replace(/\s+/g, '_');
  XLSX.writeFile(wb, `So_Tay_Tu_Vung_${studentName}.xlsx`);
}

function copyVocabToAnki() {
  const list = App.studentState.vocab_notes || [];
  if (list.length === 0) {
    alert("Chưa có từ vựng nào để sao chép!");
    return;
  }

  const lines = list.map(item => {
    const front = `${item.word} [${item.type || ""}] ${item.ipa || ""}`.trim();
    const back = `${item.meaning}${item.example ? " | Ví dụ: " + item.example : ""}`.trim();
    return `${front}\t${back}`;
  });

  const text = lines.join("\n");
  navigator.clipboard.writeText(text).then(() => {
    alert(`📋 Đã sao chép ${list.length} từ vựng vào bộ nhớ đệm!\nEm có thể dán (Paste) trực tiếp vào Anki hoặc Quizlet.`);
  }).catch(() => {
    prompt("Sao chép danh sách từ vựng bên dưới:", text);
  });
}

function renderErrorLogs() {
  const list = App.studentState.error_logs || [];
  const total = list.length;
  const pending = list.filter(l => l.status === "Chưa xử lý").length;
  const tracking = list.filter(l => l.status === "Đang theo dõi").length;
  const resolved = list.filter(l => l.status === "Đã triệt tiêu").length;
  const vocabCount = list.filter(l => l.vocabulary && l.vocabulary.trim()).length;

  if (DOM.countChipAll) DOM.countChipAll.textContent = total;
  if (DOM.countChipPending) DOM.countChipPending.textContent = pending;
  if (DOM.countChipTracking) DOM.countChipTracking.textContent = tracking;
  if (DOM.countChipResolved) DOM.countChipResolved.textContent = resolved;
  if (DOM.badgeNotebookCount) {
    DOM.badgeNotebookCount.textContent = `${total} ghi chép • ${vocabCount} từ mới`;
  }

  DOM.errorLogList.innerHTML = "";

  const qLower = (App.notebookSearchQuery || "").toLowerCase();
  const filtered = list.filter(item => {
    const matchStatus = (App.notebookFilterStatus === "all" || item.status === App.notebookFilterStatus);
    if (!matchStatus) return false;
    if (!qLower) return true;
    const searchTarget = [
      item.q_label,
      item.question_id,
      item.module,
      item.skill,
      item.root_cause,
      item.trap_detail,
      item.student_notes,
      item.vocabulary
    ].filter(Boolean).join(" ").toLowerCase();
    return searchTarget.includes(qLower);
  });

  if (filtered.length === 0) {
    DOM.errorLogList.innerHTML = `
      <div style="text-align: center; padding: 36px 16px; color: #5f6368;">
        <div style="font-size: 32px; margin-bottom: 8px;">📭</div>
        <div style="font-weight: 600; font-size: 14px; color: #202124;">Không tìm thấy ghi chép nào</div>
        <div style="font-size: 12.5px; margin-top: 4px;">
          ${qLower ? `Không có kết quả khớp với từ khóa "${escapeHtml(qLower)}".` : `Em chưa có ghi chép thử sai hoặc từ vựng nào trong mục này.`}
        </div>
      </div>
    `;
    return;
  }

  filtered.forEach(item => {
    if (App.editingLogId === item.id) {
      // INLINE EDIT FORM (Google Material 3)
      const editCard = document.createElement("div");
      editCard.className = "g-inline-edit";
      editCard.innerHTML = `
        <div style="font-size: 13px; font-weight: 700; color: #1a73e8; margin-bottom: 10px;">
          ✏️ Đang chỉnh sửa: ${escapeHtml(item.module || "SAT")} • Câu ${escapeHtml(item.q_label || item.question_id || "")}
        </div>
        <div class="inline-edit-grid">
          <div>
            <label>Tình trạng xử lý:</label>
            <select class="g-select edit-status">
              <option value="Chưa xử lý" ${item.status === "Chưa xử lý" ? "selected" : ""}>⏳ Chưa xử lý</option>
              <option value="Đang theo dõi" ${item.status === "Đang theo dõi" ? "selected" : ""}>🔄 Đang theo dõi</option>
              <option value="Đã triệt tiêu" ${item.status === "Đã triệt tiêu" ? "selected" : ""}>✅ Đã triệt tiêu</option>
            </select>
          </div>
          <div>
            <label>Lỗi sai / Nhóm bẫy HSG:</label>
            <select class="g-select edit-trap">
              <option value="Bẫy Đảo ngữ & Cấu trúc nhấn mạnh (Inversion / Cleft Sentences)" ${item.root_cause?.includes("Đảo ngữ") ? "selected" : ""}>⚡ Bẫy Đảo ngữ & Cấu trúc nhấn mạnh (Inversion / Cleft Sentences)</option>
              <option value="Bẫy Collocations & Giới từ cố định (Fixed Prepositions & Collocations)" ${item.root_cause?.includes("Collocations") ? "selected" : ""}>📖 Bẫy Collocations & Giới từ cố định (Fixed Prepositions & Collocations)</option>
              <option value="Bẫy Cấu tạo từ & Tiền/Hậu tố phủ định (Word Formation & Negative Affixes)" ${item.root_cause?.includes("Cấu tạo từ") ? "selected" : ""}>🔤 Bẫy Cấu tạo từ & Tiền/Hậu tố phủ định (Word Formation & Negative Affixes)</option>
              <option value="Bẫy Thì, Thể giả định & Câu điều kiện (Subjunctive & Conditionals)" ${item.root_cause?.includes("giả định") ? "selected" : ""}>💡 Bẫy Thì, Thể giả định & Câu điều kiện (Subjunctive & Conditionals)</option>
              <option value="Bẫy Mệnh đề quan hệ & Rút gọn phân từ (Reduced Clauses & Participles)" ${item.root_cause?.includes("Mệnh đề") ? "selected" : ""}>🧩 Bẫy Mệnh đề quan hệ & Rút gọn phân từ (Reduced Clauses & Participles)</option>
              <option value="Bẫy Cụm động từ & Thành ngữ đa nghĩa (Phrasal Verbs & Idioms)" ${item.root_cause?.includes("Cụm động từ") ? "selected" : ""}>🎭 Bẫy Cụm động từ & Thành ngữ đa nghĩa (Phrasal Verbs & Idioms)</option>
              <option value="Bẫy Từ đồng nghĩa tinh tế & Sắc thái ngữ cảnh (Nuances & Context)" ${item.root_cause?.includes("Từ đồng nghĩa") ? "selected" : ""}>🔍 Bẫy Từ đồng nghĩa tinh tế & Sắc thái ngữ cảnh (Nuances & Context)</option>
              <option value="Bẫy Nghe nhiễu & Bắt từ tương đồng sai ngữ cảnh (Listening Distractors)" ${item.root_cause?.includes("Nghe nhiễu") ? "selected" : ""}>🎧 Bẫy Nghe nhiễu & Bắt từ tương đồng sai ngữ cảnh (Listening Distractors)</option>
              <option value="Bẫy Đọc suy diễn quá xa / Lạc đề / Khẳng định cực đoan (Out of Scope / Overgeneralization)" ${item.root_cause?.includes("suy diễn") ? "selected" : ""}>🎯 Bẫy Đọc suy diễn quá xa / Lạc đề / Khẳng định cực đoan (Out of Scope / Overgeneralization)</option>
              <option value="Bẫy Đọc lướt ẩu / Sót từ khóa phủ định (Careless Reading: barely, seldom, not...)" ${item.root_cause?.includes("Đọc lướt") ? "selected" : ""}>👀 Bẫy Đọc lướt ẩu / Sót từ khóa phủ định (Careless Reading: barely, seldom, not...)</option>
              <option value="Bẫy Biến đổi câu / Sót từ khóa bắt buộc (Key Word Transformation)" ${item.root_cause?.includes("Biến đổi câu") ? "selected" : ""}>✏️ Bẫy Biến đổi câu / Sót từ khóa bắt buộc (Key Word Transformation)</option>
              <option value="Bẫy Điền từ đoạn văn & Liên từ logic (Cloze Test & Discourse Markers)" ${item.root_cause?.includes("Điền từ") ? "selected" : ""}>✍️ Bẫy Điền từ đoạn văn & Liên từ logic (Cloze Test & Discourse Markers)</option>
              <option value="Chưa nắm chắc cấu trúc / hiện tượng ngữ pháp cốt lõi" ${item.root_cause?.includes("cấu trúc") || item.root_cause?.includes("công thức") ? "selected" : ""}>📚 Chưa nắm chắc cấu trúc / hiện tượng ngữ pháp cốt lõi</option>
              <option value="Lỗi sai / Bẫy khác" ${item.root_cause === "Lỗi sai / Bẫy khác" || item.root_cause === "Khác" ? "selected" : ""}>💡 Lỗi sai / Bẫy đề thi khác...</option>
            </select>
          </div>
          <div class="full-width">
            <label>Phân tích nguyên nhân thử sai & Bài học rút ra:</label>
            <textarea class="g-textarea edit-detail" rows="2">${escapeHtml(item.trap_detail || "")}</textarea>
          </div>
          <div class="full-width">
            <label>📝 Ghi chú tư duy cá nhân (Mẹo nhớ nhanh):</label>
            <textarea class="g-textarea edit-notes" rows="2" placeholder="Ví dụ: Quy tắc gạch chân từ khóa, cách giải nhanh...">${escapeHtml(item.student_notes || "")}</textarea>
          </div>
          <div class="full-width">
            <label>📖 Từ mới & Thuật ngữ tiếng Anh:</label>
            <textarea class="g-textarea edit-vocab" rows="2" placeholder="Ví dụ: repudiate = bác bỏ; ephemeral = ngắn ngủi...">${escapeHtml(item.vocabulary || "")}</textarea>
          </div>
        </div>
        <div class="inline-edit-actions">
          <button class="btn-subtle btn-cancel-edit">✕ Hủy</button>
          <button class="btn-primary-g btn-save-edit">💾 Lưu thay đổi</button>
        </div>
      `;

      editCard.querySelector(".btn-cancel-edit").addEventListener("click", () => {
        App.editingLogId = null;
        renderErrorLogs();
      });

      editCard.querySelector(".btn-save-edit").addEventListener("click", () => {
        const newDetail = editCard.querySelector(".edit-detail").value.trim();
        if (!newDetail) {
          alert("Vui lòng không để trống phần phân tích thử sai!");
          return;
        }
        item.status = editCard.querySelector(".edit-status").value;
        item.root_cause = editCard.querySelector(".edit-trap").value;
        item.trap_detail = newDetail;
        item.student_notes = editCard.querySelector(".edit-notes").value.trim();
        item.vocabulary = editCard.querySelector(".edit-vocab").value.trim();

        saveLocalState();
        App.editingLogId = null;
        updateErrorBadge();
        renderErrorLogs();
      });

      DOM.errorLogList.appendChild(editCard);
      return;
    }

    // READ CARD (Material 3 Minimalist)
    const card = document.createElement("div");
    card.className = "g-notebook-card";

    let statusClass = "status-tracking";
    let statusText = "🔄 Đang theo dõi";
    if (item.status === "Chưa xử lý") {
      statusClass = "status-pending";
      statusText = "⏳ Chưa xử lý";
    } else if (item.status === "Đã triệt tiêu") {
      statusClass = "status-resolved";
      statusText = "✅ Đã triệt tiêu";
    }

    const notesHtml = item.student_notes ? `
      <div class="card-notes-box">
        <strong>📝 Ghi chú tư duy:</strong> ${escapeHtml(item.student_notes)}
      </div>
    ` : "";

    const vocabHtml = item.vocabulary ? `
      <div class="card-vocab-box">
        <strong>📖 Từ mới / Thuật ngữ:</strong>
        ${formatVocabHtml(item.vocabulary)}
      </div>
    ` : "";

    const quickToggleBtn = (item.status === "Đã triệt tiêu") ?
      `<button class="btn-quick-toggle-status" title="Chuyển về trạng thái đang theo dõi">🔄 Đưa về theo dõi</button>` :
      `<button class="btn-quick-toggle-status" title="Đánh dấu em đã nắm vững kiến thức này">✅ Đã triệt tiêu</button>`;

    card.innerHTML = `
      <div class="card-top-row">
        <div class="card-top-left">
          <span class="card-q-tag">📘 ${escapeHtml(item.module || "SAT")} • Câu ${escapeHtml(item.q_label || item.question_id || "")}</span>
          <span class="card-status-badge ${statusClass}">${statusText}</span>
        </div>
        <div class="card-top-right">
          <button class="btn-card-action btn-edit-card" title="Chỉnh sửa ghi chép này">✏️ Sửa</button>
          <button class="btn-card-action btn-del-card" title="Xóa ghi chép này">✕</button>
        </div>
      </div>

      <div class="card-trap-content">
        <span class="card-trap-tag">${escapeHtml(item.root_cause || "Bẫy đề thi HSG")}</span>
        <span>${escapeHtml(item.trap_detail || "")}</span>
      </div>

      ${notesHtml}
      ${vocabHtml}

      <div class="card-footer">
        <span>🕒 ${escapeHtml(item.date || "Ghi chép")} ${item.skill ? `• ${escapeHtml(item.skill)}` : ""}</span>
        <div>${quickToggleBtn}</div>
      </div>
    `;

    // Edit button
    card.querySelector(".btn-edit-card").addEventListener("click", () => {
      App.editingLogId = item.id;
      renderErrorLogs();
    });

    // Delete button
    card.querySelector(".btn-del-card").addEventListener("click", () => {
      if (confirm(`Em có chắc chắn muốn xóa ghi chép thử sai câu ${item.q_label || item.question_id} này không?`)) {
        App.studentState.error_logs = App.studentState.error_logs.filter(x => x.id !== item.id);
        saveLocalState();
        updateErrorBadge();
        renderErrorLogs();
      }
    });

    // Quick status toggle
    const toggleBtn = card.querySelector(".btn-quick-toggle-status");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        item.status = (item.status === "Đã triệt tiêu") ? "Đang theo dõi" : "Đã triệt tiêu";
        saveLocalState();
        updateErrorBadge();
        renderErrorLogs();
      });
    }

    DOM.errorLogList.appendChild(card);
  });
}

function renderStrategiesModal() {
  if (!App.db || !App.db.strategies) return;
  DOM.strategiesContent.innerHTML = "";

  App.db.strategies.forEach(s => {
    const box = document.createElement("div");
    box.style.cssText = "background: var(--bb-bg-surface-elevated); border: 1px solid var(--bb-border); border-radius: 8px; padding: 16px; margin-bottom: 14px;";
    box.innerHTML = `
      <h4 style="color: #0369a1; font-size: 15px; font-weight: 800; margin-bottom: 6px;">${s.domain} (${s.category})</h4>
      <div style="font-size: 13px; line-height: 1.6; margin-bottom: 8px;"><strong>📚 Chiến thuật cốt lõi:</strong><br>${s.core_rules.replace(/\n/g, '<br>')}</div>
      <div style="font-size: 13px; line-height: 1.6; background: #fffbeb; border-left: 3px solid #d97706; padding: 8px 12px; border-radius: 4px;"><strong>⚠️ Bẫy SAT thường gặp:</strong><br>${s.traps.replace(/\n/g, '<br>')}</div>
    `;
    DOM.strategiesContent.appendChild(box);
  });
}

// ================= PRACTICE GUIDE MODAL =================
function initOnboarding() {
  const hasProfile = App.studentState.student_name && App.studentState.student_email;
  // Landing page contains profile form, keep guide modal hidden initially
  if (DOM.modalOnboarding) {
    DOM.modalOnboarding.classList.add("hidden");
    DOM.modalOnboarding.style.display = "none";
  }

  if (hasProfile) {
    if (DOM.headerStudentName) DOM.headerStudentName.textContent = App.studentState.student_name;
    if (DOM.inputStudentName) DOM.inputStudentName.value = App.studentState.student_name;
    if (DOM.homeStudentNameChip) DOM.homeStudentNameChip.textContent = App.studentState.student_name;
  }

  // Start Practice from Guide Modal
  if (DOM.btnObStart) {
    DOM.btnObStart.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
      startPracticeFromHome();
    });
  }

  // Dismiss Guide Modal
  if (DOM.btnGuideDismiss) {
    DOM.btnGuideDismiss.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Close Guide Modal (X button)
  if (DOM.btnCloseOnboarding) {
    DOM.btnCloseOnboarding.addEventListener("click", () => {
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Backdrop click closes Guide Modal
  if (DOM.modalOnboarding) {
    DOM.modalOnboarding.addEventListener("click", (e) => {
      if (e.target === DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.add("hidden");
        DOM.modalOnboarding.style.display = "none";
      }
    });
  }

  // Edit Profile from Practice Header
  if (DOM.headerStudentBadge) {
    DOM.headerStudentBadge.addEventListener("click", () => {
      const current = App.studentState.student_name || "";
      const updated = prompt("Chỉnh sửa Họ và tên thí sinh:", current);
      if (updated && updated.trim()) {
        App.studentState.student_name = updated.trim();
        saveLocalState();
        syncHomeProfile();
        if (DOM.headerStudentName) DOM.headerStudentName.textContent = updated.trim();
      }
    });
  }
}

function handleHomeClick() {
  showView("home");
}

function handleResetConfirm() {
  // 1. Reset answers & attempts
  App.studentState.attempts = {};

  // 2. Reset timer if checked
  if (DOM.chkResetTimer && DOM.chkResetTimer.checked) {
    App.studentState.timer_seconds = {
      "LISTENING_PHONETICS": 30 * 60,
      "LEXICO_GRAMMAR": 45 * 60,
      "READING_COMPREHENSION": 45 * 60,
      "WRITING_TRANSFORMATION": 30 * 60,
      "ALL": 150 * 60
    };
  }

  // 3. Reset error logs if checked
  if (DOM.chkResetErrors && DOM.chkResetErrors.checked) {
    App.studentState.error_logs = [];
  }

  // 4. Reset navigation to Question 1 of Module 1
  App.activeModuleCode = "LISTENING_PHONETICS";
  DOM.selectModule.value = "LISTENING_PHONETICS";
  App.currentIndex = 0;
  App.studentState.active_module = "LISTENING_PHONETICS";
  App.studentState.active_q_index = 0;

  // 5. Persist and Re-render
  saveLocalState();
  setupModuleQuestions();
  startModuleTimer();
  updateErrorBadge();
  renderCurrentQuestion();

  DOM.modalResetConfirm.classList.add("hidden");
  alert("✨ Đã đặt lại bài thi thành công! Chúc em luyện tập thật tốt!");
}

// ================= TEST COMPLETION & SUBMISSION =================
function calculateTestSummary() {
  const allQs = (App.db && App.db.questions) ? App.db.questions : [];
  const total = allQs.length || 98;
  const attempts = App.studentState.attempts || {};

  let answered = 0;
  let l1Correct = 0;
  let l2Correct = 0;
  let l3Correct = 0;
  let earnedWeight = 0;

  allQs.forEach(q => {
    const st = attempts[q.id];
    if (st && st.attempts && st.attempts.length > 0) {
      answered++;
      const eff = parseFloat(st.efficiency) || 0;
      earnedWeight += eff;
      if (eff >= 0.99) l1Correct++;
      else if (eff >= 0.60) l2Correct++;
      else if (eff >= 0.30) l3Correct++;
    }
  });

  const scorePct = total > 0 ? Math.round((earnedWeight / total) * 100) : 0;
  const unanswered = Math.max(0, total - answered);

  return {
    total,
    answered,
    unanswered,
    l1Correct,
    l2Correct,
    l3Correct,
    scorePct,
    timeSpent: "Hoàn tất các Module"
  };
}

function openFinishModal() {
  if (!App.studentState.student_name || !App.studentState.student_email) {
    alert("Vui lòng nhập họ tên và email trước khi nộp bài!");
    initOnboarding();
    return;
  }

  const s = calculateTestSummary();
  DOM.finishStudentName.textContent = App.studentState.student_name;
  DOM.finishStudentEmail.textContent = App.studentState.student_email;
  DOM.noticeStudentEmail.textContent = App.studentState.student_email;

  DOM.statAnswered.textContent = `${s.answered} / ${s.total}`;
  DOM.statScorePct.textContent = `${s.scorePct}%`;
  DOM.statL1Correct.textContent = s.l1Correct;
  DOM.statL2Correct.textContent = s.l2Correct;

  if (s.unanswered > 0) {
    DOM.unansweredAlert.classList.remove("hidden");
    DOM.unansweredCount.textContent = s.unanswered;
  } else {
    DOM.unansweredAlert.classList.add("hidden");
  }

  DOM.modalFinishTest.classList.remove("hidden");
}

// ================= MANDATORY ERROR REFLECTION =================
function checkCanNavigate() {
  const currentQ = App.currentQuestion;
  if (!currentQ) return true;
  const qState = App.studentState.attempts[currentQ.id];
  if (qState && qState.needs_error_log && !qState.error_logged) {
    alert("⚠️ Em cần hoàn thành ghi chép sổ thử sai cho câu này trước khi chuyển sang câu tiếp theo!");
    openMandatoryReflectionModal(currentQ, qState);
    return false;
  }
  return true;
}

function openMandatoryReflectionModal(q, qState) {
  // Always pause timer during error notebook reflection
  pauseTimer();

  if (!q) q = App.currentQuestion;
  if (!qState) qState = App.studentState.attempts[q.id];
  if (!q || !qState) return;

  DOM.reflQLabel.textContent = `Câu ${q.q_label}`;
  DOM.reflQTopic.textContent = q.topic;
  DOM.reflQModule.textContent = q.module_title;
  DOM.reflCorrectAns.textContent = getDisplayCorrectAnswer(q);

  const wrongs = (qState.attempts || []).filter(a => !isAnswerMatch(q, a));
  DOM.reflWrongPicks.textContent = wrongs.length > 0
    ? wrongs.map((w, idx) => `Lần ${idx + 1}: [${w}]`).join("  •  ")
    : "Có lần thử trước đó chưa chính xác";

  const hint1 = q.tier1_hint || q.level1_tip || "Đọc kỹ từ khóa, ngữ cảnh và xác định lỗi sai phổ biến / cạm bẫy câu hỏi.";
  const hint2 = q.tier2_hint || q.level2_hint || "";
  DOM.reflHintBox.innerHTML = `<strong>💡 Gợi ý Tầng 1:</strong> ${hint1}${hint2 ? `<br><strong style="margin-top: 6px; display: inline-block;">🔍 Manh mối Tầng 2:</strong> ${hint2}` : ""}`;

  DOM.selectReflTrap.value = "";
  DOM.inputReflDetail.value = "";
  if (DOM.inputReflNotes) DOM.inputReflNotes.value = "";
  if (DOM.inputReflVocab) DOM.inputReflVocab.value = "";

  DOM.modalMandatoryReflection.classList.remove("hidden");
}

function saveMandatoryReflection(advanceToNext = true) {
  const q = App.currentQuestion;
  if (!q) return;
  const qState = App.studentState.attempts[q.id];
  if (!qState) return;

  const trap = DOM.selectReflTrap.value;
  const detail = DOM.inputReflDetail.value.trim();
  const notes = DOM.inputReflNotes ? DOM.inputReflNotes.value.trim() : "";
  const vocab = DOM.inputReflVocab ? DOM.inputReflVocab.value.trim() : "";

  if (!trap) {
    alert("Vui lòng chọn lỗi sai phổ biến / nhóm bẫy đề thi HSG em đã gặp phải!");
    DOM.selectReflTrap.focus();
    return;
  }

  if (!detail || detail.length < 5) {
    alert("Vui lòng nhập phân tích nguyên nhân thử sai và bài học rút ra (tối thiểu 5 ký tự)!");
    DOM.inputReflDetail.focus();
    return;
  }

  const newLog = {
    id: `err_${q.id}_${Date.now()}`,
    question_id: q.id,
    q_label: q.q_label,
    module: q.module_title,
    skill: q.topic,
    date: new Date().toLocaleDateString("vi-VN"),
    wrong_attempts: (qState.attempts || []).filter(a => !isAnswerMatch(q, a)),
    correct_answer: getDisplayCorrectAnswer(q),
    root_cause: trap,
    trap_detail: detail,
    student_notes: notes,
    vocabulary: vocab,
    socratic_analysis: q.level1_tip || "",
    status: "Đang theo dõi"
  };

  if (!App.studentState.error_logs) App.studentState.error_logs = [];
  App.studentState.error_logs.unshift(newLog);

  qState.error_logged = true;
  qState.needs_error_log = false;
  qState.reviewAllHints = true;
  App.studentState.attempts[q.id] = qState;

  saveLocalState();
  updateErrorBadge();
  renderErrorLogs();

  DOM.modalMandatoryReflection.classList.add("hidden");

  if (advanceToNext) {
    // Show a brief success alert & auto advance
    alert("✅ Ghi chép sổ thử sai thành công! Em đã mở khóa và có thể tiếp tục làm câu tiếp theo.");
    if (App.currentIndex < App.questions.length - 1) {
      App.currentIndex++;
      renderCurrentQuestion();
    } else {
      renderCurrentQuestion();
      syncTimerState();
    }
  } else {
    // Stay on current question with all hints unlocked and expanded
    renderCurrentQuestion();

    if (DOM.hintContent1) DOM.hintContent1.classList.remove("collapsed");
    if (DOM.hintContent2) DOM.hintContent2.classList.remove("collapsed");
    if (DOM.hintContent3) DOM.hintContent3.classList.remove("collapsed");
    if (DOM.hintContent4) DOM.hintContent4.classList.remove("collapsed");

    pauseTimer();

    const hintSec = document.getElementById("hint-card-1") || DOM.hintsContainer;
    if (hintSec) {
      hintSec.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    alert("💡 Đã lưu vào Sổ Thử Sai! Tất cả các tầng gợi ý & chiến thuật của câu này đã được mở khóa hoàn toàn để em nghiên cứu kỹ lưỡng.");
  }
}

// ================= CLIENT-SIDE EXCEL GENERATOR (MATCHES MASTER TEMPLATE - OCTOBER 2026) =================
async function generateClientExcelBlob(studentName, summary) {
  if (typeof XLSX === "undefined") return null;

  try {
    let wb = null;
    // 1. Try to load the master template.xlsx
    try {
      const res = await fetch("template.xlsx");
      if (res.ok) {
        const ab = await res.arrayBuffer();
        wb = XLSX.read(ab, { type: "array", cellStyles: true });
      }
    } catch (e) {
      console.warn("Could not fetch template.xlsx:", e);
    }

    if (wb && wb.SheetNames && wb.SheetNames.includes("RW_Module1")) {
      const attempts = App.studentState.attempts || {};
      const questions = (App.db && App.db.questions) ? App.db.questions : (App.questions || []);

      // 1. Populate Overview_Strategies with Tong_Quan structure
      if (wb.Sheets["Overview_Strategies"]) {
        const wsOv = wb.Sheets["Overview_Strategies"];
        wsOv["A1"] = { t: "s", v: "BÁO CÁO KẾT QUẢ DIGITAL SAT BLUEBOOK" };
        wsOv["A2"] = { t: "s", v: "Đề thi" };
        wsOv["B2"] = { t: "s", v: App.db ? App.db.test_title : "Digital SAT Practice Test — October 2026 (INT-B)" };
        wsOv["A3"] = { t: "s", v: "Học sinh" };
        wsOv["B3"] = { t: "s", v: studentName };
        wsOv["A4"] = { t: "s", v: "Email học sinh" };
        wsOv["B4"] = { t: "s", v: App.studentState.student_email || "Chưa cung cấp" };
        wsOv["A5"] = { t: "s", v: "Mục tiêu điểm" };
        wsOv["B5"] = { t: "s", v: App.studentState.student_target || "1400+" };
        wsOv["A6"] = { t: "s", v: "Thời gian nộp" };
        wsOv["B6"] = { t: "s", v: new Date().toLocaleString("vi-VN") };
        wsOv["A7"] = { t: "s", v: "Giáo viên phụ trách" };
        wsOv["B7"] = { t: "s", v: "Mike Pham Bá Hong Son (Google for Education Innovator: https://edudirectory.withgoogle.com/profiles/5087615831769088) - mikepham358@gmail.com" };
        wsOv["A8"] = { t: "s", v: "Nguồn tài liệu" };
        wsOv["B8"] = { t: "s", v: "Tham khảo từ hocsat.com" };

        wsOv["A10"] = { t: "s", v: "BẢNG TỔNG KẾT ĐIỂM SỐ" };
        wsOv["A11"] = { t: "s", v: "Tổng số câu" };
        wsOv["B11"] = { t: "n", v: summary ? summary.total : 98 };
        wsOv["A12"] = { t: "s", v: "Số câu đã làm" };
        wsOv["B12"] = { t: "n", v: summary ? summary.answered : 0 };
        wsOv["A13"] = { t: "s", v: "Số câu đúng Lần 1 (100%)" };
        wsOv["B13"] = { t: "n", v: summary ? summary.l1Correct : 0 };
        wsOv["A14"] = { t: "s", v: "Số câu đúng Lần 2 (66.7%)" };
        wsOv["B14"] = { t: "n", v: summary ? summary.l2Correct : 0 };
        wsOv["A15"] = { t: "s", v: "Số câu đúng Lần 3 (33.3%)" };
        wsOv["B15"] = { t: "n", v: summary ? summary.l3Correct : 0 };
        wsOv["A16"] = { t: "s", v: "Hiệu suất điểm" };
        wsOv["B16"] = { t: "s", v: summary ? `${summary.scorePct}%` : "0%" };
        wsOv["A17"] = { t: "s", v: "Điểm ước tính" };
        wsOv["B17"] = { t: "s", v: `${summary ? (summary.estimatedScore || Math.round(400 + (summary.scorePct / 100) * 1200)) : 400} / 1600` };
        wsOv["A18"] = { t: "s", v: "Số lần thử sai ghi sổ" };
        wsOv["B18"] = { t: "n", v: (App.studentState.error_logs || []).length };
      }

      // 2. Personalize Performance_Summary header
      if (wb.Sheets["Performance_Summary"]) {
        const wsPerf = wb.Sheets["Performance_Summary"];
        wsPerf["A1"] = { t: "s", v: `BẢNG TỔNG HỢP KẾT QUẢ: ${studentName.toUpperCase()} (OCTOBER 2026 TEST)` };
        wsPerf["A3"] = { t: "s", v: `Học sinh: ${studentName} | Thời gian làm bài: ${new Date().toLocaleString("vi-VN")}` };
      }

      // 3. Clear old attempt values from Module sheets & Master sheet
      const modSheets = ["RW_Module1", "RW_Module2", "Math_Module1", "Math_Module2"];
      modSheets.forEach(mName => {
        const ws = wb.Sheets[mName];
        if (ws) {
          for (let r = 5; r <= 35; r++) {
            delete ws[`F${r}`];
            delete ws[`H${r}`];
            delete ws[`J${r}`];
          }
        }
      });

      const wsMaster = wb.Sheets["Master_All_98_Questions"];
      if (wsMaster) {
        for (let r = 5; r <= 105; r++) {
          delete wsMaster[`G${r}`];
          delete wsMaster[`I${r}`];
          delete wsMaster[`K${r}`];
        }
      }

      // 4. Populate student attempts into Module sheets & Master sheet
      questions.forEach(q => {
        const qState = attempts[q.id];
        if (!qState) return;

        let attList = qState.attempts || [];
        if (!Array.isArray(attList)) attList = [attList];

        const att1 = attList[0] ? String(attList[0]).trim().toUpperCase() : "";
        const att2 = attList[1] ? String(attList[1]).trim().toUpperCase() : "";
        const att3 = attList[2] ? String(attList[2]).trim().toUpperCase() : "";

        // Module Sheet
        const ws = wb.Sheets[q.module_code];
        if (ws) {
          for (let r = 5; r <= 35; r++) {
            const cellA = ws[`A${r}`];
            if (cellA && String(cellA.v).trim() === String(q.q_label).trim()) {
              if (att1) ws[`F${r}`] = { t: "s", v: att1 };
              if (att2) ws[`H${r}`] = { t: "s", v: att2 };
              if (att3) ws[`J${r}`] = { t: "s", v: att3 };
              break;
            }
          }
        }

        // Master Sheet
        if (wsMaster) {
          const r = q.id + 4;
          if (att1) wsMaster[`G${r}`] = { t: "s", v: att1 };
          if (att2) wsMaster[`I${r}`] = { t: "s", v: att2 };
          if (att3) wsMaster[`K${r}`] = { t: "s", v: att3 };
        }
      });

      // 5. Populate SAT_Error_Log_Tracker with So_Tay_Loi_Sai_Tu_Vung structure
      const wsErr = wb.Sheets["SAT_Error_Log_Tracker"];
      if (wsErr) {
        // Headers in Row 1
        const headers = [
          "STT", "Mã câu", "Module", "Chủ đề / Kỹ năng", "Lỗi sai / Nhóm bẫy HSG",
          "Phân tích nguyên nhân & Bài học", "Ghi chú tư duy", "Từ mới / Thuật ngữ",
          "Tình trạng", "Thời gian"
        ];
        const cols = ["A","B","C","D","E","F","G","H","I","J"];
        headers.forEach((h, i) => {
          wsErr[`${cols[i]}1`] = { t: "s", v: h };
        });

        // Clear old rows 2 to 60
        for (let r = 2; r <= 60; r++) {
          for (let col of cols) {
            delete wsErr[`${col}${r}`];
          }
        }

        // Write student error logs
        const errList = App.studentState.error_logs || [];
        errList.forEach((e, idx) => {
          const r = 2 + idx;
          wsErr[`A${r}`] = { t: "n", v: idx + 1 };
          wsErr[`B${r}`] = { t: "s", v: String(e.q_label || `Q${e.question_id || ""}`) };
          wsErr[`C${r}`] = { t: "s", v: String(e.module || "") };
          wsErr[`D${r}`] = { t: "s", v: String(e.skill || "") };
          wsErr[`E${r}`] = { t: "s", v: String(e.root_cause || "Bẫy đề thi HSG") };
          wsErr[`F${r}`] = { t: "s", v: String(e.trap_detail || "") };
          wsErr[`G${r}`] = { t: "s", v: String(e.student_notes || "") };
          wsErr[`H${r}`] = { t: "s", v: String(e.vocabulary || "") };
          wsErr[`I${r}`] = { t: "s", v: String(e.status || "Đang theo dõi") };
          wsErr[`J${r}`] = { t: "s", v: String(e.date || new Date().toLocaleDateString("vi-VN")) };
        });
      }

      const wbout = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      return new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    }

    // Fallback: minimal workbook if template.xlsx is unreachable
    const fallbackWb = XLSX.utils.book_new();
    const overviewData = [
      ["BÁO CÁO KẾT QUẢ DIGITAL SAT BLUEBOOK"],
      ["Học sinh", studentName],
      ["Email", App.studentState.student_email || "N/A"],
      ["Hiệu suất", summary ? `${summary.scorePct}%` : "0%"]
    ];
    XLSX.utils.book_append_sheet(fallbackWb, XLSX.utils.aoa_to_sheet(overviewData), "Tong_Quan");
    const wbout = XLSX.write(fallbackWb, { bookType: "xlsx", type: "array" });
    return new Blob([wbout], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
  } catch (e) {
    console.error("Client Excel generation failed:", e);
    return null;
  }
}

async function submitTestFinal() {
  const s = calculateTestSummary();
  DOM.btnSubmitTestConfirm.disabled = true;
  DOM.submitSpinner.classList.remove("hidden");
  DOM.btnSubmitText.textContent = "Đang chuẩn bị báo cáo...";

  const studentEmail = App.studentState.student_email || "";
  const studentName = App.studentState.student_name || "Hoc_Sinh";
  const teacherEmail = "mikepham358@gmail.com";
  const errCount = (App.studentState.error_logs || []).length;

  const payload = {
    student_name: studentName,
    student_email: studentEmail,
    summary: {
      answered: s.answered,
      total: s.total,
      l1_correct: s.l1Correct,
      l2_correct: s.l2Correct,
      l3_correct: s.l3Correct,
      score_pct: s.scorePct,
      time_spent: s.timeSpent
    },
    attempts: App.studentState.attempts,
    error_logs: App.studentState.error_logs || []
  };

  let serverData = null;
  try {
    const res = await fetch("/api/submit-test", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      serverData = await res.json();
    }
  } catch (err) {
    // Expected on static hosting (GitHub Pages)
  }

  // Determine file & download URL
  const defaultFilename = `October_2026_SAT_${studentName.replace(/\s+/g, '_')}_${Date.now()}.xlsx`;
  const filename = (serverData && serverData.filename) ? serverData.filename : defaultFilename;
  let fileBlobUrl = null;

  if (serverData && serverData.download_url) {
    fileBlobUrl = serverData.download_url;
  } else {
    const clientBlob = await generateClientExcelBlob(studentName, s);
    if (clientBlob) {
      fileBlobUrl = window.URL.createObjectURL(clientBlob);
    }
  }

  // Close finish modal
  DOM.modalFinishTest.classList.add("hidden");

  // Construct Mailto URL
  const testTitle = (App.activeTest && App.activeTest.title) || (App.db && App.db.test_title) || "Digital SAT Real Test";
  const testShort = (App.activeTest && App.activeTest.short_title) || "Real Test";
  const subject = `[Digital SAT ${testShort}] Báo cáo kết quả bài làm: ${studentName} - Điểm: ${s.scorePct}%`;
  const bodyText = `Kính gửi Thầy Mike Pham Bá Hong Son (Google for Education Innovator),

Em xin gửi kết quả bài làm đề thi ${testTitle}:

- Họ và tên học sinh: ${studentName}
- Email học sinh: ${studentEmail}
- Thời gian nộp bài: ${new Date().toLocaleString("vi-VN")}
- Tổng số câu đã làm: ${s.answered} / ${s.total}
- Hiệu suất điểm toàn bài: ${s.scorePct}%
- Điểm ước tính: ${s.estimatedScore || Math.round(400 + (s.scorePct / 100) * 1200)} / 1600
- Số câu đúng ngay Lần 1 (100%): ${s.l1Correct} câu
- Số câu đúng Lần 2 (66.7%): ${s.l2Correct} câu
- Số câu đúng Lần 3 (33.3%): ${s.l3Correct} câu
- Số lần thử sai đã ghi chép vào sổ thử sai: ${errCount} câu

(File Excel bài làm chi tiết: ${filename} đã được tải về thiết bị của em và đính kèm cùng email này).

Em cảm ơn Thầy!`;

  const mailtoUrl = `mailto:${teacherEmail}?cc=${encodeURIComponent(studentEmail)}&subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`;
  App.lastMailtoUrl = mailtoUrl;

  // 1. Download file automatically
  if (fileBlobUrl) {
    const a = document.createElement("a");
    a.href = fileBlobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  // 2. Launch Mail client on student's personal device
  setTimeout(() => {
    window.location.href = mailtoUrl;
  }, 600);

  // 3. Populate and show instructional Success Modal
  DOM.successFilename.textContent = filename;
  if (fileBlobUrl) {
    DOM.btnDownloadSubmittedFile.href = fileBlobUrl;
    DOM.btnDownloadSubmittedFile.setAttribute("download", filename);
  }
  DOM.modalSubmitSuccess.classList.remove("hidden");

  DOM.btnSubmitTestConfirm.disabled = false;
  DOM.submitSpinner.classList.add("hidden");
  DOM.btnSubmitText.textContent = "📤 Xác Nhận Hoàn Thành & Gửi Báo Cáo Email";
}

// ================= EXPORT EXCEL (SENDS STUDENT'S LOCALSTORAGE) =================
async function exportExcelPersonalized() {
  const studentName = DOM.inputStudentName.value.trim() || prompt("Nhập họ và tên của em để xuất phiếu làm bài:") || "Hoc_Sinh";
  DOM.inputStudentName.value = studentName;
  App.studentState.student_name = studentName;
  saveLocalState();

  const payload = {
    student_name: studentName,
    attempts: App.studentState.attempts,
    error_logs: App.studentState.error_logs || []
  };

  let downloaded = false;
  try {
    const res = await fetch("/api/export-excel", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `SAT_October_2026_${studentName.replace(/\s+/g, '_')}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      downloaded = true;
    }
  } catch (e) {}

  // Fallback to client-side SheetJS generation (for GitHub Pages)
  if (!downloaded) {
    const s = calculateTestSummary();
    const blob = await generateClientExcelBlob(studentName, s);
    if (blob) {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `SAT_October_2026_${studentName.replace(/\s+/g, '_')}.xlsx`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else {
      alert("Không thể tạo file Excel. Vui lòng tải lại trang.");
    }
  }
}

// ================= HSG AUDIO PLAYER CONTROLLER =================
function formatAudioTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return "00:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
}

const AudioController = {
  init() {
    if (!DOM.listeningAudio) return;

    // Play/Pause button in Audio Bar
    if (DOM.btnAudioPlayPause) {
      DOM.btnAudioPlayPause.addEventListener("click", () => {
        AudioController.togglePlay();
      });
    }

    // Play/Pause button in Header Tools
    if (DOM.btnHeaderAudio) {
      DOM.btnHeaderAudio.addEventListener("click", () => {
        AudioController.togglePlay();
      });
    }

    DOM.listeningAudio.addEventListener("play", () => {
      if (DOM.audioPlayIcon) DOM.audioPlayIcon.textContent = "⏸";
      if (DOM.btnAudioPlayPause) DOM.btnAudioPlayPause.classList.add("playing");
      if (DOM.btnHeaderAudio) {
        DOM.btnHeaderAudio.classList.add("playing");
        if (DOM.headerAudioIcon) DOM.headerAudioIcon.textContent = "⏸";
        if (DOM.headerAudioText) DOM.headerAudioText.textContent = "Đang phát";
      }
    });

    DOM.listeningAudio.addEventListener("pause", () => {
      if (DOM.audioPlayIcon) DOM.audioPlayIcon.textContent = "▶";
      if (DOM.btnAudioPlayPause) DOM.btnAudioPlayPause.classList.remove("playing");
      if (DOM.btnHeaderAudio) {
        DOM.btnHeaderAudio.classList.remove("playing");
        if (DOM.headerAudioIcon) DOM.headerAudioIcon.textContent = "🎧";
        if (DOM.headerAudioText) DOM.headerAudioText.textContent = "Audio";
      }
    });

    DOM.listeningAudio.addEventListener("timeupdate", () => {
      const cur = DOM.listeningAudio.currentTime || 0;
      const dur = DOM.listeningAudio.duration || 0;
      if (DOM.audioCurrentTime) DOM.audioCurrentTime.textContent = formatAudioTime(cur);
      if (DOM.audioDuration && dur > 0) DOM.audioDuration.textContent = formatAudioTime(dur);
      if (DOM.audioScrubber && dur > 0) {
        DOM.audioScrubber.value = (cur / dur) * 100;
      }
    });

    DOM.listeningAudio.addEventListener("loadedmetadata", () => {
      const dur = DOM.listeningAudio.duration || 0;
      if (DOM.audioDuration && dur > 0) DOM.audioDuration.textContent = formatAudioTime(dur);
    });

    if (DOM.audioScrubber) {
      DOM.audioScrubber.addEventListener("input", (e) => {
        const dur = DOM.listeningAudio.duration || 0;
        if (dur > 0) {
          DOM.listeningAudio.currentTime = (e.target.value / 100) * dur;
        }
      });
    }

    if (DOM.audioSpeedSelect) {
      DOM.audioSpeedSelect.addEventListener("change", (e) => {
        DOM.listeningAudio.playbackRate = parseFloat(e.target.value) || 1.0;
      });
    }

    if (DOM.btnToggleAudioscript) {
      DOM.btnToggleAudioscript.addEventListener("click", () => {
        if (DOM.audioscriptPanel) {
          DOM.audioscriptPanel.classList.toggle("hidden");
        }
      });
    }

    if (DOM.btnCloseAudioscript) {
      DOM.btnCloseAudioscript.addEventListener("click", () => {
        if (DOM.audioscriptPanel) {
          DOM.audioscriptPanel.classList.add("hidden");
        }
      });
    }
  },

  togglePlay() {
    if (!DOM.listeningAudio) return;
    if (DOM.listeningAudio.paused) {
      DOM.listeningAudio.play().catch(e => console.warn("Audio play prevented:", e));
    } else {
      DOM.listeningAudio.pause();
    }
  },

  syncForQuestion(q) {
    if (!DOM.audioPlayerBar) return;
    const audioSrc = q ? (q.audio_track || q.audio_file || (q.has_audio ? "audio/part1.mp3" : null)) : null;
    const transcriptText = q ? (q.audioscript || q.transcript || "") : "";
    const audioTitle = q ? (q.audio_title || (audioSrc && audioSrc.includes("part2") ? "Phần 2: Nghe bài giảng English as a Global Language (Câu 7 - 15)" : "Phần 1: Nghe hội thoại 3 đoạn trích (Câu 1 - 6)")) : "";

    if (audioSrc) {
      DOM.audioPlayerBar.classList.remove("hidden");
      if (DOM.btnHeaderAudio) DOM.btnHeaderAudio.classList.remove("hidden");
      if (DOM.audioTrackTitle) {
        DOM.audioTrackTitle.textContent = audioTitle;
      }
      if (DOM.audioscriptBody) {
        DOM.audioscriptBody.innerHTML = transcriptText.replace(/\n/g, "<br>");
      }
      const currentSrc = DOM.listeningAudio.getAttribute("src") || "";
      if (currentSrc !== audioSrc) {
        const wasPlaying = !DOM.listeningAudio.paused;
        DOM.listeningAudio.src = audioSrc;
        DOM.listeningAudio.load();
        if (wasPlaying) {
          DOM.listeningAudio.play().catch(() => {});
        }
      }
    } else {
      DOM.audioPlayerBar.classList.add("hidden");
      if (DOM.btnHeaderAudio) DOM.btnHeaderAudio.classList.add("hidden");
      if (DOM.audioscriptPanel) DOM.audioscriptPanel.classList.add("hidden");
      if (DOM.listeningAudio && !DOM.listeningAudio.paused) {
        DOM.listeningAudio.pause();
      }
    }
  }
};

// ================= SCRATCHPAD CANVAS & WHITEBOARD (TOUCH + TEXTBOX + DRAGGABLE) =================
function initScratchpad() {
  const drawer = DOM.scratchpadDrawer;
  const header = DOM.scratchpadHeader || drawer.querySelector(".scratchpad-header");
  const body = DOM.scratchpadBody || document.getElementById("scratchpad-body");
  const canvas = DOM.scratchpadCanvas;
  const textLayer = DOM.scratchpadTextLayer || document.getElementById("scratchpad-text-layer");
  if (!drawer || !canvas) return;

  const ctx = canvas.getContext("2d");
  let drawing = false;
  let currentColor = "#0f172a";
  let currentTool = "pen"; // "pen" | "text"

  // 1. Generic Touch & Mouse Dragging Helper
  function makeDraggable(element, dragHandle, boundaryContainer = null) {
    if (!element || !dragHandle) return;
    let isDragging = false;
    let startX = 0, startY = 0;
    let initialLeft = 0, initialTop = 0;

    function getPointerPos(e) {
      const touch = (e.touches && e.touches[0]) ? e.touches[0] : (e.changedTouches ? e.changedTouches[0] : e);
      return { x: touch.clientX, y: touch.clientY };
    }

    function onStart(e) {
      if (e.target.closest("button") || e.target.closest("input") || e.target.closest("textarea")) {
        return;
      }
      isDragging = true;
      element.classList.add("is-dragging");
      element.style.zIndex = "1002";

      const pointer = getPointerPos(e);
      startX = pointer.x;
      startY = pointer.y;

      const rect = element.getBoundingClientRect();
      if (boundaryContainer) {
        const bRect = boundaryContainer.getBoundingClientRect();
        initialLeft = rect.left - bRect.left;
        initialTop = rect.top - bRect.top;
      } else {
        initialLeft = rect.left;
        initialTop = rect.top;
        element.style.right = "auto";
        element.style.bottom = "auto";
        element.style.margin = "0";
      }

      element.style.left = `${initialLeft}px`;
      element.style.top = `${initialTop}px`;

      document.addEventListener("mousemove", onMove, { passive: false });
      document.addEventListener("mouseup", onEnd);
      document.addEventListener("touchmove", onMove, { passive: false });
      document.addEventListener("touchend", onEnd);
      document.addEventListener("touchcancel", onEnd);

      if (e.cancelable) e.preventDefault();
    }

    function onMove(e) {
      if (!isDragging) return;
      if (e.cancelable) e.preventDefault();

      const pointer = getPointerPos(e);
      const dx = pointer.x - startX;
      const dy = pointer.y - startY;

      let newLeft = initialLeft + dx;
      let newTop = initialTop + dy;

      if (boundaryContainer) {
        const bRect = boundaryContainer.getBoundingClientRect();
        const eRect = element.getBoundingClientRect();
        newLeft = Math.max(0, Math.min(newLeft, bRect.width - eRect.width));
        newTop = Math.max(0, Math.min(newTop, bRect.height - eRect.height));
      } else {
        const eRect = element.getBoundingClientRect();
        newLeft = Math.max(5, Math.min(newLeft, window.innerWidth - eRect.width - 5));
        newTop = Math.max(5, Math.min(newTop, window.innerHeight - eRect.height - 5));
      }

      element.style.left = `${newLeft}px`;
      element.style.top = `${newTop}px`;
    }

    function onEnd() {
      if (isDragging) {
        isDragging = false;
        element.classList.remove("is-dragging");
        document.removeEventListener("mousemove", onMove);
        document.removeEventListener("mouseup", onEnd);
        document.removeEventListener("touchmove", onMove);
        document.removeEventListener("touchend", onEnd);
        document.removeEventListener("touchcancel", onEnd);
      }
    }

    dragHandle.addEventListener("mousedown", onStart);
    dragHandle.addEventListener("touchstart", onStart, { passive: false });
  }

  // Make scratchpad drawer draggable across window
  if (header) {
    makeDraggable(drawer, header, null);
  }

  // Elevate scratchpad above other modals on click
  drawer.addEventListener("mousedown", () => {
    drawer.style.zIndex = "1002";
  });
  drawer.addEventListener("touchstart", () => {
    drawer.style.zIndex = "1002";
  }, { passive: true });

  // 2. Canvas Resizing with drawing preservation
  function resizeCanvas() {
    const parent = body || drawer;
    const w = parent.clientWidth;
    const h = parent.clientHeight;
    if (!w || !h) return;

    let backupCanvas = null;
    if (canvas.width > 0 && canvas.height > 0) {
      backupCanvas = document.createElement("canvas");
      backupCanvas.width = canvas.width;
      backupCanvas.height = canvas.height;
      const bCtx = backupCanvas.getContext("2d");
      bCtx.drawImage(canvas, 0, 0);
    }

    canvas.width = w;
    canvas.height = h;

    if (backupCanvas) {
      ctx.drawImage(backupCanvas, 0, 0, backupCanvas.width, backupCanvas.height, 0, 0, w, h);
    }
  }

  window.addEventListener("resize", resizeCanvas);
  setTimeout(resizeCanvas, 200);

  // 3. Coordinate Transformation (Mouse, Touch, iPad Apple Pencil)
  function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;

    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }

    const scaleX = canvas.width / (rect.width || 1);
    const scaleY = canvas.height / (rect.height || 1);
    return {
      x: (clientX - rect.left) * scaleX,
      y: (clientY - rect.top) * scaleY
    };
  }

  // 4. Drawing Actions
  function startDraw(e) {
    if (currentTool !== "pen") return;
    drawing = true;
    const pos = getCanvasCoords(e);
    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
    if (e.cancelable) e.preventDefault();
  }

  function doDraw(e) {
    if (!drawing || currentTool !== "pen") return;
    const pos = getCanvasCoords(e);
    ctx.strokeStyle = currentColor;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    if (e.cancelable) e.preventDefault();
  }

  function stopDraw() {
    if (drawing) {
      drawing = false;
      ctx.closePath();
    }
  }

  // Mouse Listeners
  canvas.addEventListener("mousedown", startDraw);
  window.addEventListener("mousemove", (e) => {
    if (drawing) doDraw(e);
  });
  window.addEventListener("mouseup", stopDraw);

  // Touch Listeners (iPad & Mobile with passive: false)
  canvas.addEventListener("touchstart", startDraw, { passive: false });
  canvas.addEventListener("touchmove", doDraw, { passive: false });
  canvas.addEventListener("touchend", stopDraw);
  canvas.addEventListener("touchcancel", stopDraw);

  // 5. Textbox Feature Implementation
  function createTextbox(x = null, y = null, initialText = "") {
    if (!textLayer || !body) return;
    const bRect = body.getBoundingClientRect();

    const posX = (x !== null && x !== undefined) ? x : Math.max(15, bRect.width / 2 - 110);
    const posY = (y !== null && y !== undefined) ? y : Math.max(15, bRect.height / 2 - 60);

    const box = document.createElement("div");
    box.className = "scratch-textbox active";
    box.style.borderColor = currentColor;
    box.style.left = `${Math.max(8, Math.min(posX, bRect.width - 210))}px`;
    box.style.top = `${Math.max(8, Math.min(posY, bRect.height - 110))}px`;

    box.innerHTML = `
      <div class="scratch-textbox-header" style="border-top: 3px solid ${currentColor};">
        <span class="scratch-tb-drag">⋮⋮ Ô gõ nháp</span>
        <button type="button" class="scratch-tb-del" title="Xóa ô này">✕</button>
      </div>
      <textarea class="scratch-tb-input" placeholder="Nhập văn bản nháp / công thức...">${initialText}</textarea>
    `;

    // Delete Button
    const btnDel = box.querySelector(".scratch-tb-del");
    btnDel.addEventListener("click", (e) => {
      e.stopPropagation();
      box.remove();
    });

    // Make textbox draggable inside scratchpad body
    const tbHeader = box.querySelector(".scratch-textbox-header");
    makeDraggable(box, tbHeader, body);

    // Textarea focus management
    const textarea = box.querySelector(".scratch-tb-input");
    textarea.addEventListener("focus", () => {
      document.querySelectorAll(".scratch-textbox").forEach(b => b.classList.remove("active"));
      box.classList.add("active");
    });

    textLayer.appendChild(box);
    setTimeout(() => textarea.focus(), 60);
    return box;
  }

  // Click on canvas while in Textbox mode to place a textbox
  function onCanvasTapForText(e) {
    if (currentTool !== "text") return;
    // Don't trigger if clicked on an existing textbox
    if (e.target.closest(".scratch-textbox")) return;

    const bRect = body.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    if (e.changedTouches && e.changedTouches.length > 0) {
      clientX = e.changedTouches[0].clientX;
      clientY = e.changedTouches[0].clientY;
    }
    const x = clientX - bRect.left - 20;
    const y = clientY - bRect.top - 15;
    createTextbox(x, y);
  }

  canvas.addEventListener("click", onCanvasTapForText);

  // 6. Tool Mode Switcher Controls
  if (DOM.btnScratchToolPen) {
    DOM.btnScratchToolPen.addEventListener("click", () => {
      currentTool = "pen";
      DOM.btnScratchToolPen.classList.add("active");
      if (DOM.btnScratchToolText) DOM.btnScratchToolText.classList.remove("active");
      if (body) body.classList.remove("text-mode");
    });
  }

  if (DOM.btnScratchToolText) {
    DOM.btnScratchToolText.addEventListener("click", () => {
      currentTool = "text";
      DOM.btnScratchToolText.classList.add("active");
      if (DOM.btnScratchToolPen) DOM.btnScratchToolPen.classList.remove("active");
      if (body) body.classList.add("text-mode");
    });
  }

  if (DOM.btnScratchAddTextbox) {
    DOM.btnScratchAddTextbox.addEventListener("click", () => {
      createTextbox();
    });
  }

  // 7. Color Buttons
  DOM.colorButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      DOM.colorButtons.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentColor = btn.dataset.color;

      // Update active textbox color accent
      const activeTb = document.querySelector(".scratch-textbox.active");
      if (activeTb) {
        activeTb.style.borderColor = currentColor;
        const tbHdr = activeTb.querySelector(".scratch-textbox-header");
        if (tbHdr) tbHdr.style.borderTop = `3px solid ${currentColor}`;
      }
    });
  });

  // 8. Clear & Close Actions
  if (DOM.btnScratchClear) {
    DOM.btnScratchClear.addEventListener("click", () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (textLayer) {
        textLayer.innerHTML = "";
      }
    });
  }

  if (DOM.btnScratchClose) {
    DOM.btnScratchClose.addEventListener("click", () => {
      drawer.classList.add("hidden");
    });
  }

  if (DOM.btnToggleScratchpad) {
    DOM.btnToggleScratchpad.addEventListener("click", () => {
      drawer.classList.toggle("hidden");
      if (!drawer.classList.contains("hidden")) {
        drawer.style.zIndex = "1002";
        setTimeout(resizeCanvas, 50);
      }
    });
  }
}

// ================= SPLIT RESIZER & THEME (TOUCH + MOUSE OPTIMIZED) =================
function initSplitResizer() {
  const savedWidth = localStorage.getItem("bluebook_split_width") || "50%";
  if (DOM.panePdf && window.innerWidth > 900) {
    DOM.panePdf.style.width = savedWidth;
  }

  let isDragging = false;

  function onDragStart(e) {
    // Only drag on desktop/tablet landscape (not tablet portrait single-pane mode)
    if (window.innerWidth <= 900 || (window.innerWidth <= 1024 && window.innerHeight > window.innerWidth)) {
      return;
    }
    isDragging = true;
    if (DOM.splitDivider) DOM.splitDivider.classList.add("dragging");
    document.body.classList.add("resizing-split");
    if (e.cancelable) e.preventDefault();
  }

  function onDragMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const containerRect = DOM.splitContainer.getBoundingClientRect();
    const newWidth = clientX - containerRect.left;
    const totalWidth = containerRect.width;

    if (newWidth >= 280 && newWidth <= totalWidth - 320) {
      const pct = (newWidth / totalWidth * 100).toFixed(1) + "%";
      DOM.panePdf.style.width = pct;
      localStorage.setItem("bluebook_split_width", pct);
    }
  }

  function onDragEnd() {
    if (isDragging) {
      isDragging = false;
      if (DOM.splitDivider) DOM.splitDivider.classList.remove("dragging");
      document.body.classList.remove("resizing-split");
    }
  }

  if (DOM.splitDivider) {
    DOM.splitDivider.addEventListener("mousedown", onDragStart);
    DOM.splitDivider.addEventListener("touchstart", onDragStart, { passive: false });
  }

  window.addEventListener("mousemove", onDragMove);
  window.addEventListener("touchmove", onDragMove, { passive: false });

  window.addEventListener("mouseup", onDragEnd);
  window.addEventListener("touchend", onDragEnd);
  window.addEventListener("touchcancel", onDragEnd);
}

// ================= TRỤ CỘT 4: TABLET & IPAD TOUCH CONTROLS =================
function setTabletPane(paneType) {
  if (paneType === "pdf") {
    document.body.classList.add("tablet-show-pdf");
    document.body.classList.remove("tablet-show-content");
    if (DOM.btnTabPanePdf) DOM.btnTabPanePdf.classList.add("active");
    if (DOM.btnTabPaneContent) DOM.btnTabPaneContent.classList.remove("active");
  } else {
    document.body.classList.add("tablet-show-content");
    document.body.classList.remove("tablet-show-pdf");
    if (DOM.btnTabPaneContent) DOM.btnTabPaneContent.classList.add("active");
    if (DOM.btnTabPanePdf) DOM.btnTabPanePdf.classList.remove("active");
  }
}

function initTabletSupport() {
  setTabletPane("content");

  if (DOM.btnTabPanePdf) {
    DOM.btnTabPanePdf.addEventListener("click", () => setTabletPane("pdf"));
  }
  if (DOM.btnTabPaneContent) {
    DOM.btnTabPaneContent.addEventListener("click", () => setTabletPane("content"));
  }
  if (DOM.btnTabletToQuestion) {
    DOM.btnTabletToQuestion.addEventListener("click", () => setTabletPane("content"));
  }

  // When tapping the PDF sync page badge in content view, jump to PDF if on tablet portrait
  if (DOM.pdfPageBadge) {
    DOM.pdfPageBadge.addEventListener("click", () => {
      if (window.innerWidth <= 900 || (window.innerWidth <= 1024 && window.innerHeight > window.innerWidth)) {
        setTabletPane("pdf");
      }
    });
  }
}

// ================= TRỤ CỘT 5: ZEN FOCUS MODE CONTROLS =================
function toggleZenMode(forcedState) {
  const isZen = (typeof forcedState === "boolean") ? forcedState : !document.body.classList.contains("zen-mode");
  document.body.classList.toggle("zen-mode", isZen);
  if (DOM.btnToggleZen) {
    DOM.btnToggleZen.classList.toggle("active", isZen);
  }
  if (DOM.zenFloatingPill) {
    DOM.zenFloatingPill.classList.toggle("hidden", !isZen);
  }
  localStorage.setItem("bluebook_zen_mode", isZen ? "active" : "inactive");
}

function initZenMode() {
  const savedZen = localStorage.getItem("bluebook_zen_mode");
  if (savedZen === "active" && document.body.classList.contains("in-practice")) {
    toggleZenMode(true);
  }

  if (DOM.btnToggleZen) {
    DOM.btnToggleZen.addEventListener("click", () => toggleZenMode());
  }
  if (DOM.btnExitZen) {
    DOM.btnExitZen.addEventListener("click", () => toggleZenMode(false));
  }
}

// ================= DRAGGABLE CAMBRIDGE DICTIONARY & VOCAB NOTEBOOK =================
/** Initialize draggable/resizable Cambridge Dictionary floating window and quick word chips. */
function initDraggableDictionary() {
  const modal = DOM.modalDictionary;
  const header = DOM.dictModalHeader || document.getElementById("dict-modal-header");
  if (!modal || !header) return;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let initialLeft = 0;
  let initialTop = 0;

  modal.addEventListener("mousedown", () => {
    modal.style.zIndex = "1002";
  });

  function onPointerDown(e) {
    if (e.target.closest("#btn-close-dictionary") || e.target.closest("button") || e.target.closest("a") || e.target.closest("input")) {
      return;
    }

    isDragging = true;
    modal.classList.add("is-dragging");
    modal.style.zIndex = "1002";

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    startX = clientX;
    startY = clientY;

    const rect = modal.getBoundingClientRect();
    initialLeft = rect.left;
    initialTop = rect.top;

    modal.style.right = "auto";
    modal.style.bottom = "auto";
    modal.style.left = `${initialLeft}px`;
    modal.style.top = `${initialTop}px`;
    modal.style.margin = "0";

    document.addEventListener("mousemove", onPointerMove, { passive: false });
    document.addEventListener("mouseup", onPointerUp);
    document.addEventListener("touchmove", onPointerMove, { passive: false });
    document.addEventListener("touchend", onPointerUp);
    document.addEventListener("touchcancel", onPointerUp);

    e.preventDefault();
  }

  function onPointerMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    const clientX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
    const clientY = (e.touches && e.touches[0]) ? e.touches[0].clientY : e.clientY;

    let newLeft = initialLeft + (clientX - startX);
    let newTop = initialTop + (clientY - startY);

    const modalWidth = modal.offsetWidth;
    const minLeft = -(modalWidth - 80);
    const maxLeft = window.innerWidth - 80;
    const maxTop = window.innerHeight - 44;

    newLeft = Math.max(minLeft, Math.min(newLeft, maxLeft));
    newTop = Math.max(0, Math.min(newTop, maxTop));

    modal.style.left = `${newLeft}px`;
    modal.style.top = `${newTop}px`;
  }

  function onPointerUp() {
    if (!isDragging) return;
    isDragging = false;
    modal.classList.remove("is-dragging");

    document.removeEventListener("mousemove", onPointerMove);
    document.removeEventListener("mouseup", onPointerUp);
    document.removeEventListener("touchmove", onPointerMove);
    document.removeEventListener("touchend", onPointerUp);
    document.removeEventListener("touchcancel", onPointerUp);
  }

  header.addEventListener("mousedown", onPointerDown);
  header.addEventListener("touchstart", onPointerDown, { passive: false });

  header.addEventListener("dblclick", (e) => {
    if (e.target.closest("button")) return;
    const modalWidth = modal.offsetWidth || 860;
    modal.style.left = `${Math.max(16, Math.round((window.innerWidth - modalWidth) / 2))}px`;
    modal.style.top = "76px";
    modal.style.right = "auto";
  });

  updateVocabNotesBadge();
  randomizeDictionaryChips();
}

/** Return flat list of unique lowercase headwords from ACESAT_VOCAB_DATA. */
function getAllAceSATVocabularyWords() {
  const seen = new Set();
  if (window.ACESAT_VOCAB_DATA && Array.isArray(window.ACESAT_VOCAB_DATA)) {
    for (const dict of window.ACESAT_VOCAB_DATA) {
      for (const key of Object.keys(dict)) {
        const clean = key.trim().toLowerCase();
        if (clean) seen.add(clean);
      }
    }
  }
  return Array.from(seen);
}

/** Find a curated C1-C2 definition from window.ACESAT_VOCAB_DATA if available. */
function findAceSATMeaning(word) {
  const clean = (word || "").trim().toLowerCase();
  if (!clean || !window.ACESAT_VOCAB_DATA || !Array.isArray(window.ACESAT_VOCAB_DATA)) return "";
  for (const dict of window.ACESAT_VOCAB_DATA) {
    for (const [k, v] of Object.entries(dict)) {
      if (k.trim().toLowerCase() === clean) return String(v || "").trim();
    }
  }
  return "";
}

/** Render 14 quick C1-C2 word chips inside the Cambridge Dictionary header. */
function randomizeDictionaryChips(activeWord = "") {
  if (!DOM.dictChipsContainer) return;
  let allWords = getAllAceSATVocabularyWords();
  if (allWords.length === 0) {
    allWords = [
      "ubiquitous", "mitigate", "substantiate", "ephemeral", "ambiguous",
      "scrutinize", "pragmatic", "tenuous", "inadvertently", "alleviate",
      "resilient", "corroborate", "exacerbate", "candid"
    ];
  }

  const chosen = [...allWords].sort(() => Math.random() - 0.5).slice(0, 10);
  const cleanActive = (activeWord || "").trim().toLowerCase();
  if (cleanActive && !chosen.includes(cleanActive)) {
    chosen.unshift(cleanActive);
    if (chosen.length > 10) chosen.pop();
  }

  DOM.dictChipsContainer.innerHTML = `
    <span class="dict-chips-label">🎯 Từ C1-C2 hay gặp:</span>
    ${chosen.map(w => `
      <button type="button" class="dict-chip ${w === cleanActive ? "active" : ""}" data-word="${escapeHtml(w)}">
        ${escapeHtml(w)}
      </button>
    `).join("")}
  `;
}

/** Open the Cambridge Dictionary modal, optionally looking up a supplied word. */
function openDictionary(word) {
  if (!DOM.modalDictionary) return;
  DOM.modalDictionary.classList.remove("hidden");
  DOM.modalDictionary.style.zIndex = "1002";

  const rect = DOM.modalDictionary.getBoundingClientRect();
  if (rect.right < 80 || rect.left > window.innerWidth - 80 || rect.top > window.innerHeight - 44) {
    const modalWidth = DOM.modalDictionary.offsetWidth || 860;
    DOM.modalDictionary.style.left = `${Math.max(16, Math.round((window.innerWidth - modalWidth) / 2))}px`;
    DOM.modalDictionary.style.top = "76px";
    DOM.modalDictionary.style.right = "auto";
  }

  randomizeDictionaryChips(word);
  updateVocabNotesBadge();

  if (word && typeof word === "string" && word.trim()) {
    if (DOM.dictSearchInput) DOM.dictSearchInput.value = word.trim();
    searchDictionary(word.trim());
  } else if (DOM.dictSearchInput) {
    DOM.dictSearchInput.focus();
  }
}

/** Close the Cambridge Dictionary modal. */
function closeDictionary() {
  if (DOM.modalDictionary) {
    DOM.modalDictionary.classList.add("hidden");
  }
}

/** Toggle the Cambridge Dictionary modal open/closed (or look up a word if provided). */
function toggleDictionary(word) {
  if (!DOM.modalDictionary) return;
  if (DOM.modalDictionary.classList.contains("hidden") || (word && typeof word === "string" && word.trim())) {
    openDictionary(word);
  } else {
    closeDictionary();
  }
}

/** Fetch word entry from Free Dictionary API with Cambridge fallback & local C1-C2 enrichment. */
async function searchDictionary(rawWord) {
  const word = String(rawWord || "").trim().toLowerCase();
  if (!word) {
    if (DOM.dictWelcomeState) DOM.dictWelcomeState.classList.remove("hidden");
    if (DOM.dictResultContainer) DOM.dictResultContainer.classList.add("hidden");
    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (DOM.dictErrorState) DOM.dictErrorState.classList.add("hidden");
    if (DOM.dictNoteBox) DOM.dictNoteBox.classList.remove("hidden");
    return;
  }

  if (DOM.dictSearchInput) {
    DOM.dictSearchInput.value = word;
    if (DOM.dictBtnClear) DOM.dictBtnClear.classList.remove("hidden");
  }

  const cambridgeSearchUrl = `https://dictionary.cambridge.org/search/english/direct/?q=${encodeURIComponent(word)}`;
  if (DOM.dictBtnCambridgeDirect) {
    DOM.dictBtnCambridgeDirect.href = cambridgeSearchUrl;
  }
  if (DOM.dictCambridgeFallbackLink) {
    DOM.dictCambridgeFallbackLink.href = cambridgeSearchUrl;
    DOM.dictCambridgeFallbackLink.textContent = `Mở "${word}" trên Cambridge Dictionary ↗`;
  }

  if (DOM.dictChipsContainer) {
    DOM.dictChipsContainer.querySelectorAll(".dict-chip").forEach(chip => {
      chip.classList.toggle("active", chip.getAttribute("data-word") === word);
    });
  }

  if (DOM.dictWelcomeState) DOM.dictWelcomeState.classList.add("hidden");
  if (DOM.dictResultContainer) DOM.dictResultContainer.classList.add("hidden");
  if (DOM.dictErrorState) DOM.dictErrorState.classList.add("hidden");
  if (DOM.dictLoadingState) DOM.dictLoadingState.classList.remove("hidden");

  const localC1C2 = findAceSATMeaning(word);

  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`);
    if (!res.ok) throw new Error(`Word not found (${res.status})`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) throw new Error("Empty response");

    renderDictionaryResult(data[0], word, localC1C2);
    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (DOM.dictResultContainer) DOM.dictResultContainer.classList.remove("hidden");
  } catch (err) {
    if (DOM.dictLoadingState) DOM.dictLoadingState.classList.add("hidden");
    if (localC1C2) {
      // Fallback to curated local C1-C2 entry when offline or word omitted by remote API
      renderDictionaryResult({
        word: word,
        phonetic: "",
        phonetics: [],
        meanings: [{
          partOfSpeech: "academic lexicon",
          definitions: [{ definition: localC1C2 }]
        }]
      }, word, localC1C2);
      if (DOM.dictResultContainer) DOM.dictResultContainer.classList.remove("hidden");
      return;
    }

    if (DOM.dictErrorState) {
      const errTitle = document.getElementById("dict-error-title");
      const errDesc = document.getElementById("dict-error-desc");
      if (errTitle) errTitle.textContent = `Chưa có dữ liệu API cho "${word}"`;
      if (errDesc) errDesc.textContent = "Em hãy bấm nút bên dưới để tra cứu trực tiếp trên Cambridge Dictionary chính thức.";
      DOM.dictErrorState.classList.remove("hidden");
    }
    showVocabNoteBox(word, "");
  }
}

/** Render formatted Cambridge-style dictionary card with UK/US audio, TTS fallback, and synonyms. */
function renderDictionaryResult(entry, word, localC1C2 = "") {
  if (!DOM.dictResultContainer) return;
  const wordTitle = entry.word || word;
  const phoneticText = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || "";

  const audioList = [];
  if (Array.isArray(entry.phonetics)) {
    entry.phonetics.forEach(p => {
      if (p.audio && typeof p.audio === "string" && p.audio.trim().length > 0) {
        const isUk = /uk/i.test(p.audio) || /uk/i.test(p.text || "");
        const isUs = /us/i.test(p.audio) || /us/i.test(p.text || "");
        const label = isUk ? "🔊 UK" : (isUs ? "🔊 US" : "🔊 Audio");
        if (!audioList.some(a => a.audio === p.audio)) {
          audioList.push({ label, audio: p.audio });
        }
      }
    });
  }

  const cambridgeWordUrl = `https://dictionary.cambridge.org/dictionary/english/${encodeURIComponent(wordTitle.toLowerCase())}`;

  let html = `
    <div class="dict-word-header">
      <div class="dict-word-title-wrap">
        <h3>${escapeHtml(wordTitle)}</h3>
        <div class="dict-phonetics-row">
          ${phoneticText ? `<span class="dict-phonetic-pill">${escapeHtml(phoneticText)}</span>` : ""}
          ${audioList.map(a => `
            <button type="button" class="dict-audio-btn" data-audio-url="${escapeHtml(a.audio)}" data-tts-word="${escapeHtml(wordTitle)}" title="Nghe phát âm chuẩn">
              ${escapeHtml(a.label)}
            </button>
          `).join("")}
          ${audioList.length === 0 ? `
            <button type="button" class="dict-audio-btn" data-tts-word="${escapeHtml(wordTitle)}" title="Đọc phát âm tiếng Anh">
              🔊 Đọc từ
            </button>
          ` : ""}
        </div>
      </div>
      <a href="${escapeHtml(cambridgeWordUrl)}" target="_blank" rel="noopener noreferrer" class="dict-cambridge-badge-link" title="Xem mục từ gốc trên Cambridge Dictionary">
        <span>Cambridge ↗</span>
      </a>
    </div>
  `;

  if (localC1C2) {
    html += `
      <div class="dict-c1c2-callout">
        <strong>✨ Kho 1,000 Từ C1–C2 HSG:</strong> ${escapeHtml(localC1C2)}
      </div>
    `;
  }

  if (Array.isArray(entry.meanings)) {
    entry.meanings.forEach(m => {
      const pos = m.partOfSpeech || "general";
      html += `
        <div class="dict-meaning-block">
          <div class="dict-pos-header">
            <span class="dict-pos-badge">${escapeHtml(pos)}</span>
          </div>
          <div class="dict-defs-list">
      `;

      if (Array.isArray(m.definitions)) {
        m.definitions.slice(0, 5).forEach((def, dIdx) => {
          html += `
            <div class="dict-def-item">
              <div class="dict-def-text">
                <span class="dict-def-num">${dIdx + 1}.</span>
                ${escapeHtml(def.definition || "")}
              </div>
              ${def.example ? `<div class="dict-example">"${escapeHtml(def.example)}"</div>` : ""}
              ${Array.isArray(def.synonyms) && def.synonyms.length > 0 ? `
                <div class="dict-synonyms-wrap">
                  <span class="dict-syn-label">Đồng nghĩa:</span>
                  ${def.synonyms.slice(0, 5).map(s => `<button type="button" class="dict-syn-pill" data-word="${escapeHtml(s)}">${escapeHtml(s)}</button>`).join(" ")}
                </div>
              ` : ""}
            </div>
          `;
        });
      }

      html += `
          </div>
        </div>
      `;
    });
  }

  DOM.dictResultContainer.innerHTML = html;

  const firstPos = (entry.meanings && entry.meanings[0] && entry.meanings[0].partOfSpeech) || "";
  const posPhonetic = [firstPos, phoneticText].filter(Boolean).join(" • ");
  showVocabNoteBox(wordTitle, posPhonetic, localC1C2);
}

// ================= CAMBRIDGE VOCABULARY NOTE-TAKING SYSTEM =================
const VOCAB_NOTES_STORAGE_KEY = "hsg_student_vocab_notes_v1";

function getSavedVocabNotes() {
  try {
    const raw = localStorage.getItem(VOCAB_NOTES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.warn("Error reading saved vocab notes:", e);
    return [];
  }
}

function saveVocabNotesList(list) {
  try {
    localStorage.setItem(VOCAB_NOTES_STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.warn("Error saving vocab notes:", e);
  }
  updateVocabNotesBadge();
}

function updateVocabNotesBadge() {
  const count = getSavedVocabNotes().length;
  if (DOM.dictSavedCount) DOM.dictSavedCount.textContent = count;
  if (DOM.dictDrawerCount) DOM.dictDrawerCount.textContent = count;
  if (DOM.welcomeSavedCount) DOM.welcomeSavedCount.textContent = count;
}

function renderSavedVocabNotesList() {
  if (!DOM.dictSavedNotesList) return;
  const notes = getSavedVocabNotes();
  if (notes.length === 0) {
    DOM.dictSavedNotesList.innerHTML = `<div class="dict-saved-empty">Chưa có từ mới nào được lưu. Em hãy tra từ và nhấn <strong>"💾 Lưu Vào Sổ Từ Mới"</strong> để tích lũy từ vựng C1-C2 nhé!</div>`;
    return;
  }

  DOM.dictSavedNotesList.innerHTML = notes.map((item, index) => `
    <div class="dict-saved-item" data-id="${escapeHtml(item.id || String(index))}">
      <div class="dict-saved-item-header">
        <button type="button" class="dict-saved-word-link" data-word="${escapeHtml(item.word)}" title="Tra cứu lại từ này">
          ${escapeHtml(item.word)}
        </button>
        ${item.pos ? `<span class="dict-saved-pos-badge">${escapeHtml(item.pos)}</span>` : ""}
      </div>
      <div class="dict-saved-meaning-text">${escapeHtml(item.meaning)}</div>
      <div class="dict-saved-meta">
        <span>🕒 ${escapeHtml(item.createdAt || "")}</span>
        <button type="button" class="btn-del-saved-vocab" data-id="${escapeHtml(item.id || String(index))}" title="Xóa từ này khỏi sổ">🗑️ Xóa</button>
      </div>
    </div>
  `).join("");
}

function showVocabNoteBox(word, pos, defaultMeaning = "") {
  if (!DOM.dictNoteBox) return;
  DOM.dictNoteBox.classList.remove("hidden");

  const cleanWord = (word || "").trim();
  if (DOM.dictInputNoteWord) DOM.dictInputNoteWord.value = cleanWord;
  if (DOM.dictInputNotePos) DOM.dictInputNotePos.value = (pos || "").trim();

  const existing = getSavedVocabNotes().find(n => (n.word || "").toLowerCase() === cleanWord.toLowerCase());
  if (DOM.dictInputNoteMeaning) {
    DOM.dictInputNoteMeaning.value = existing ? existing.meaning : (defaultMeaning || "");
  }
  if (DOM.dictNoteToast) DOM.dictNoteToast.classList.add("hidden");
  updateVocabNotesBadge();
}

/** Sync a dictionary vocab entry into App.studentState.vocab_notes for the active exam notebook & flashcards. */
function syncDictionaryNoteToExamNotebook(word, posStr, meaning) {
  if (!App || !App.studentState) return;
  if (!Array.isArray(App.studentState.vocab_notes)) App.studentState.vocab_notes = [];

  const parts = (posStr || "").split("•").map(s => s.trim());
  const rawPos = (parts[0] || "").toLowerCase();
  const ipa = parts[1] || "";
  const validTypes = ["noun", "verb", "adjective", "adverb", "idiom", "phrasal", "collocation"];
  const type = validTypes.includes(rawPos) ? rawPos : "other";
  const curQ = App.currentQuestion;
  const idx = App.studentState.vocab_notes.findIndex(v => (v.word || "").toLowerCase() === word.toLowerCase());

  if (idx >= 0) {
    App.studentState.vocab_notes[idx].meaning = meaning;
    if (ipa) App.studentState.vocab_notes[idx].ipa = ipa;
    if (type !== "other") App.studentState.vocab_notes[idx].type = type;
  } else {
    App.studentState.vocab_notes.unshift({
      id: "voc_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      word: word,
      type: type,
      meaning: meaning,
      ipa: ipa,
      collocations: "",
      example: curQ ? (curQ.prompt || curQ.passage || "").slice(0, 180) : "",
      question_id: curQ ? curQ.id : null,
      q_label: curQ ? (curQ.q_label || `Câu ${curQ.id}`) : "",
      module: curQ ? curQ.module_code : "",
      status: "learning",
      created_at: new Date().toISOString()
    });
  }

  saveLocalState();
  renderVocabNotes();
}

function saveCurrentVocabNote() {
  const word = DOM.dictInputNoteWord ? DOM.dictInputNoteWord.value.trim() : "";
  const pos = DOM.dictInputNotePos ? DOM.dictInputNotePos.value.trim() : "";
  const meaning = DOM.dictInputNoteMeaning ? DOM.dictInputNoteMeaning.value.trim() : "";

  if (!word) {
    alert("Vui lòng nhập từ vựng (Word)!");
    if (DOM.dictInputNoteWord) DOM.dictInputNoteWord.focus();
    return;
  }
  if (!meaning) {
    alert("Vui lòng ghi chú nghĩa tiếng Việt hoặc ngữ cảnh của từ!");
    if (DOM.dictInputNoteMeaning) DOM.dictInputNoteMeaning.focus();
    return;
  }

  const notes = getSavedVocabNotes();
  const existingIndex = notes.findIndex(n => (n.word || "").toLowerCase() === word.toLowerCase());
  const nowStr = new Date().toLocaleString("vi-VN", { dateStyle: "short", timeStyle: "short" });

  if (existingIndex >= 0) {
    notes[existingIndex].pos = pos || notes[existingIndex].pos;
    notes[existingIndex].meaning = meaning;
    notes[existingIndex].updatedAt = nowStr;
  } else {
    notes.unshift({
      id: "vocab_" + Date.now(),
      word: word,
      pos: pos,
      meaning: meaning,
      createdAt: nowStr
    });
  }

  saveVocabNotesList(notes);
  renderSavedVocabNotesList();
  syncDictionaryNoteToExamNotebook(word, pos, meaning);

  if (DOM.dictNoteToast) {
    DOM.dictNoteToast.classList.remove("hidden");
    setTimeout(() => {
      if (DOM.dictNoteToast) DOM.dictNoteToast.classList.add("hidden");
    }, 3000);
  }
}

function deleteVocabNote(id) {
  const notes = getSavedVocabNotes().filter((item, idx) => item.id !== id && String(idx) !== id);
  saveVocabNotesList(notes);
  renderSavedVocabNotesList();
}

function toggleSavedNotesDrawer(forceState) {
  if (!DOM.dictSavedNotesDrawer) return;
  const isHidden = DOM.dictSavedNotesDrawer.classList.contains("hidden");
  const nextHidden = typeof forceState === "boolean" ? !forceState : !isHidden;
  DOM.dictSavedNotesDrawer.classList.toggle("hidden", nextHidden);
  if (!nextHidden) {
    renderSavedVocabNotesList();
    DOM.dictSavedNotesDrawer.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

function exportSavedVocabNotesExcel() {
  const notes = getSavedVocabNotes();
  if (notes.length === 0) {
    alert("Chưa có từ mới nào để xuất file!");
    return;
  }

  const rows = notes.map((item, idx) => ({
    "STT": idx + 1,
    "Từ Vựng (Word)": item.word,
    "Từ Loại & Phiên Âm": item.pos || "",
    "Nghĩa & Ngữ Cảnh HSG": item.meaning,
    "Thời Gian Lưu": item.createdAt || ""
  }));

  try {
    if (typeof XLSX !== "undefined") {
      const ws = XLSX.utils.json_to_sheet(rows);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "So_Tay_Tu_Moi_HSG");
      XLSX.writeFile(wb, `So_Tay_Tu_Moi_HSG_${new Date().toISOString().slice(0, 10)}.xlsx`);
    } else {
      const headers = ["STT", "Tu Vung", "Tu Loai & Phien Am", "Nghia & Ngu Canh", "Thoi Gian Luu"];
      const csvContent = "\uFEFF" + [
        headers.join(","),
        ...rows.map(r => [
          r["STT"],
          `"${(r["Từ Vựng (Word)"] || "").replace(/"/g, '""')}"`,
          `"${(r["Từ Loại & Phiên Âm"] || "").replace(/"/g, '""')}"`,
          `"${(r["Nghĩa & Ngữ Cảnh HSG"] || "").replace(/"/g, '""')}"`,
          `"${(r["Thời Gian Lưu"] || "").replace(/"/g, '""')}"`
        ].join(","))
      ].join("\n");
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `So_Tay_Tu_Moi_HSG_${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  } catch (err) {
    console.error("Export vocab notes error:", err);
    alert("Có lỗi khi xuất file từ vựng!");
  }
}

// ================= SMART FEEDBACK & GITHUB LOG SYSTEM =================
async function loadFeedbacksList() {
  try {
    const res = await fetch("/api/feedbacks");
    if (res.ok) {
      App.feedbacks = await res.json();
    } else {
      throw new Error("fallback to static");
    }
  } catch (e) {
    try {
      const resStatic = await fetch("feedback.json?t=" + Date.now());
      if (resStatic.ok) {
        App.feedbacks = await resStatic.json();
      }
    } catch (e2) {}
  }

  // Also merge any offline feedbacks stored in localStorage
  try {
    const localFbs = JSON.parse(localStorage.getItem("sat_feedback_local_queue") || "[]");
    if (Array.isArray(localFbs) && localFbs.length > 0) {
      if (!App.feedbacks) App.feedbacks = [];
      const existingIds = new Set(App.feedbacks.map(x => x.id));
      for (const item of localFbs) {
        if (!existingIds.has(item.id)) {
          App.feedbacks.unshift(item);
        }
      }
    }
  } catch (e3) {}

  updateFeedbackBadge();
}

function updateFeedbackBadge() {
  if (DOM.fbHistoryCount) {
    DOM.fbHistoryCount.textContent = App.feedbacks ? App.feedbacks.length : 0;
  }
}

function openFeedbackModal(prefilledContext) {
  pauseTimer();

  // Detect current context
  let contextLabel = "Trang chủ / Hệ thống chung";
  const isPractice = DOM.viewPractice && !DOM.viewPractice.classList.contains("hidden");

  if (prefilledContext) {
    contextLabel = prefilledContext;
  } else if (isPractice && App.currentQuestion) {
    const q = App.currentQuestion;
    const qIndex = App.currentIndex + 1;
    const modTitle = DOM.selectModule ? DOM.selectModule.options[DOM.selectModule.selectedIndex].text.split("(")[0].trim() : App.activeModuleCode;
    contextLabel = `${modTitle} • Câu ${qIndex} (Mã #${q.id}) ${q.pdf_page ? `• Trang ${q.pdf_page}` : ""}`;
  }

  App.currentFeedbackContext = contextLabel;

  if (DOM.fbDetectedContext) {
    DOM.fbDetectedContext.textContent = contextLabel;
  }

  // Pre-fill user details if available
  if (DOM.inputFbName && !DOM.inputFbName.value) {
    DOM.inputFbName.value = App.studentState.student_name || "";
  }
  if (DOM.inputFbEmail && !DOM.inputFbEmail.value) {
    DOM.inputFbEmail.value = App.studentState.student_email || "";
  }

  // Pre-select category based on context
  if (DOM.selectFbCategory) {
    if (isPractice) {
      DOM.selectFbCategory.value = "🎯 Báo lỗi câu hỏi / Đáp án";
    } else {
      DOM.selectFbCategory.value = "📝 Góp ý chung & Đánh giá";
    }
  }

  // Reset form state & success banner
  if (DOM.formSubmitFeedback) {
    DOM.formSubmitFeedback.classList.remove("hidden");
    DOM.formSubmitFeedback.reset();
    if (DOM.inputFbName) DOM.inputFbName.value = App.studentState.student_name || "";
    if (DOM.inputFbEmail) DOM.inputFbEmail.value = App.studentState.student_email || "";
    if (DOM.selectFbCategory) DOM.selectFbCategory.value = isPractice ? "🎯 Báo lỗi câu hỏi / Đáp án" : "📝 Góp ý chung & Đánh giá";
  }

  if (DOM.fbSuccessBanner) DOM.fbSuccessBanner.classList.add("hidden");
  if (DOM.groupCustomContext) DOM.groupCustomContext.classList.add("hidden");

  // Show Tab 1 by default
  switchFeedbackTab("new");

  if (DOM.modalFeedback) {
    DOM.modalFeedback.classList.remove("hidden");
  }

  loadFeedbacksList();
}

function closeFeedbackModal() {
  if (DOM.modalFeedback) {
    DOM.modalFeedback.classList.add("hidden");
  }
  syncTimerState();
}

function switchFeedbackTab(tabName) {
  if (tabName === "new") {
    if (DOM.tabBtnFbNew) DOM.tabBtnFbNew.classList.add("active");
    if (DOM.tabBtnFbHistory) DOM.tabBtnFbHistory.classList.remove("active");
    if (DOM.fbTabContentNew) DOM.fbTabContentNew.classList.remove("hidden");
    if (DOM.fbTabContentHistory) DOM.fbTabContentHistory.classList.add("hidden");
  } else {
    if (DOM.tabBtnFbNew) DOM.tabBtnFbNew.classList.remove("active");
    if (DOM.tabBtnFbHistory) DOM.tabBtnFbHistory.classList.add("active");
    if (DOM.fbTabContentNew) DOM.fbTabContentNew.classList.add("hidden");
    if (DOM.fbTabContentHistory) DOM.fbTabContentHistory.classList.remove("hidden");
    renderFeedbackHistoryList();
  }
}

function renderFeedbackHistoryList() {
  if (!DOM.fbHistoryList) return;
  const list = App.feedbacks || [];

  if (list.length === 0) {
    DOM.fbHistoryList.innerHTML = `
      <div style="text-align: center; padding: 32px 16px; color: #64748b;">
        <div style="font-size: 32px; margin-bottom: 8px;">📭</div>
        <div style="font-weight: 600;">Chưa có phản hồi nào được ghi nhận</div>
        <div style="font-size: 12.5px; margin-top: 4px;">Em có thể là người đầu tiên gửi đóng góp ý kiến qua tab bên cạnh!</div>
      </div>
    `;
    return;
  }

  // Render in reverse chronological order (newest first)
  const sorted = [...list].reverse();
  DOM.fbHistoryList.innerHTML = sorted.map((item, idx) => {
    const isResolved = item.status && (item.status.includes("Đã") || item.status.includes("giải quyết") || item.status.includes("triệt tiêu"));
    const statusClass = isResolved ? "fb-status-resolved" : "fb-status-open";
    
    return `
      <div class="fb-card-item">
        <div class="fb-card-top">
          <div class="fb-card-meta">
            <span class="fb-card-id">${escapeHtml(item.id || `FB-${idx+1}`)}</span>
            <span class="fb-card-cat">${escapeHtml(item.category || "Góp ý")}</span>
            <span class="fb-card-date">${escapeHtml(item.date_str || "")}</span>
          </div>
          <span class="fb-card-status ${statusClass}">${escapeHtml(item.status || "Đang xử lý")}</span>
        </div>
        <div class="fb-card-context">📍 ${escapeHtml(item.context_label || item.question_label || "Toàn hệ thống")}</div>
        <div class="fb-card-content">${escapeHtml(item.content || "")}</div>
        <div class="fb-card-footer">
          <span>Người gửi: <strong>${escapeHtml(item.student_name || "Học sinh")}</strong> ${item.student_email ? `(${escapeHtml(item.student_email)})` : ""}</span>
          <span>Ưu tiên: <strong>${escapeHtml(item.priority || "Bình thường")}</strong></span>
        </div>
      </div>
    `;
  }).join("");
}

async function handleFeedbackSubmit(e) {
  e.preventDefault();
  const content = DOM.inputFbContent ? DOM.inputFbContent.value.trim() : "";
  if (!content) {
    alert("Vui lòng nhập nội dung chi tiết phản hồi của em!");
    return;
  }

  const studentName = (DOM.inputFbName ? DOM.inputFbName.value.trim() : "") || App.studentState.student_name || "Ẩn danh";
  const studentEmail = (DOM.inputFbEmail ? DOM.inputFbEmail.value.trim() : "") || App.studentState.student_email || "";
  const category = DOM.selectFbCategory ? DOM.selectFbCategory.value : "🎯 Báo lỗi câu hỏi / Đáp án";
  const priority = DOM.selectFbPriority ? DOM.selectFbPriority.value : "🟢 Bình thường";

  let contextLabel = App.currentFeedbackContext || "Hệ thống chung";
  if (DOM.groupCustomContext && !DOM.groupCustomContext.classList.contains("hidden")) {
    const customMod = DOM.selectFbCustomModule.value;
    if (customMod !== "CURRENT") {
      contextLabel = DOM.selectFbCustomModule.options[DOM.selectFbCustomModule.selectedIndex].text;
    }
  }

  const payload = {
    student_name: studentName,
    student_email: studentEmail,
    category: category,
    priority: priority,
    context_label: contextLabel,
    content: content
  };

  if (DOM.btnSubmitFeedback) {
    DOM.btnSubmitFeedback.disabled = true;
    DOM.btnSubmitFeedback.innerHTML = `<span>⏳ Đang ghi nhận & đồng bộ lên GitHub...</span>`;
  }

  let serverSuccess = false;
  let serverResponse = null;

  try {
    const res = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      serverResponse = await res.json();
      if (serverResponse.success) {
        serverSuccess = true;
      }
    }
  } catch (err) {
    // Expected on static hosting like GitHub Pages
  }

  if (serverSuccess && serverResponse && serverResponse.item) {
    if (!App.feedbacks) App.feedbacks = [];
    App.feedbacks.push(serverResponse.item);
    updateFeedbackBadge();
    showFeedbackSuccess(serverResponse.item.id, true, payload);
  } else {
    // Client-side fallback for GitHub Pages
    const now = new Date();
    const localId = `FB-${now.getFullYear()}${(now.getMonth()+1).toString().padStart(2, '0')}${now.getDate().toString().padStart(2, '0')}-${Date.now().toString().slice(-3)}`;
    const localItem = {
      id: localId,
      timestamp: now.toISOString(),
      date_str: `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth()+1).toString().padStart(2, '0')}/${now.getFullYear()} ${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`,
      student_name: studentName,
      student_email: studentEmail,
      category: category,
      priority: priority,
      context_label: contextLabel,
      content: content,
      status: "⏳ Đã ghi nhận (Local Queue)"
    };

    try {
      const localQueue = JSON.parse(localStorage.getItem("sat_feedback_local_queue") || "[]");
      localQueue.push(localItem);
      localStorage.setItem("sat_feedback_local_queue", JSON.stringify(localQueue));
    } catch (e) {}

    if (!App.feedbacks) App.feedbacks = [];
    App.feedbacks.push(localItem);
    updateFeedbackBadge();
    showFeedbackSuccess(localId, false, payload);
  }

  if (DOM.btnSubmitFeedback) {
    DOM.btnSubmitFeedback.disabled = false;
    DOM.btnSubmitFeedback.innerHTML = `<span>🚀 Gửi Phản Hồi & Đồng Bộ Lên GitHub</span>`;
  }
}

function showFeedbackSuccess(fbId, isServerSynced, rawPayload) {
  if (DOM.formSubmitFeedback) DOM.formSubmitFeedback.classList.add("hidden");
  if (DOM.fbSuccessBanner) {
    DOM.fbSuccessBanner.classList.remove("hidden");
    if (DOM.fbSuccessMsg) {
      const teacherEmail = "mikepham358@gmail.com";
      const mailSubject = encodeURIComponent(`[SAT Bluebook Feedback - ${fbId}] ${rawPayload.category} - ${rawPayload.context_label}`);
      const mailBody = encodeURIComponent(
`Kính gửi Thầy Mike Pham Bá Hong Son,

Em gửi phản hồi / báo lỗi từ ứng dụng luyện thi Digital SAT Bluebook:

- Mã phản hồi: ${fbId}
- Học sinh gửi: ${rawPayload.student_name} (${rawPayload.student_email || "Chưa cung cấp"})
- Phân loại: ${rawPayload.category}
- Mức độ ưu tiên: ${rawPayload.priority}
- Vị trí / Ngữ cảnh: ${rawPayload.context_label}
- Thời gian: ${new Date().toLocaleString("vi-VN")}

--------------------------------------------------
NỘI DUNG PHẢN HỒI / BÁO LỖI:
${rawPayload.content}
--------------------------------------------------

Em cảm ơn Thầy!`
      );
      const mailtoUrl = `mailto:${teacherEmail}?subject=${mailSubject}&body=${mailBody}`;

      const ghIssueTitle = encodeURIComponent(`[Feedback ${rawPayload.category}] ${rawPayload.context_label}`);
      const ghIssueBody = encodeURIComponent(
`### 💬 Phản hồi từ học sinh Vinschool SAT Team\n\n` +
`- **Mã phản hồi:** \`${fbId}\`\n` +
`- **Người gửi:** ${rawPayload.student_name} (${rawPayload.student_email || "Chưa cung cấp"})\n` +
`- **Phân loại:** ${rawPayload.category}\n` +
`- **Mức độ:** ${rawPayload.priority}\n` +
`- **Vị trí / Ngữ cảnh:** ${rawPayload.context_label}\n` +
`- **Thời gian:** ${new Date().toLocaleString("vi-VN")}\n\n` +
`---\n### 📝 Nội dung phản hồi:\n${rawPayload.content}\n\n` +
`*(Gửi từ Digital SAT Bluebook Practice App)*\n\ncc: @mikepham358`
      );
      const ghIssueUrl = `https://github.com/mikepham358/vinschool-sat-team/issues/new?title=${ghIssueTitle}&body=${ghIssueBody}&assignees=mikepham358&labels=student-feedback`;

      // On GitHub Pages: auto open GitHub Issue tab so user doesn't miss posting to GitHub
      if (!isServerSynced) {
        try {
          window.open(ghIssueUrl, "_blank");
        } catch (errOpen) {}
      }

      DOM.fbSuccessMsg.innerHTML = `
        <div style="font-size: 14px; line-height: 1.6; color: #1e293b;">
          🎉 Phản hồi mã <strong>${escapeHtml(fbId)}</strong> đã được ghi nhận thành công!<br>
          ${isServerSynced ? "Dữ liệu đã tự động commit & push lên kho lưu trữ GitHub (<code>FEEDBACK_LOG.md</code>)." : "Dữ liệu đã được chuẩn bị đầy đủ sẵn sàng đồng bộ lên GitHub."}
        </div>
        ${!isServerSynced ? `
        <div style="margin-top: 14px; padding: 12px 14px; background: #eff6ff; border: 1.5px solid #bfdbfe; border-radius: 10px; font-size: 13.5px; color: #1e40af;">
          🚀 <strong>Hệ thống đã tự động mở trang tạo Issue trên GitHub cho em!</strong><br>
          Em chỉ cần kiểm tra nội dung và nhấn nút xanh <strong>"Submit new issue"</strong> trên GitHub để phản hồi tự động cập nhật vào <code>FEEDBACK_LOG.md</code> và gửi email thông báo cho Thầy Mike.
        </div>
        ` : ""}
        <div style="margin-top: 14px; padding: 12px 14px; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; font-size: 13px; color: #475569;">
          📬 <strong>Kênh liên hệ trực tiếp:</strong> Em cũng có thể gửi email thẳng tới <strong>${teacherEmail}</strong> qua nút bấm bên dưới:
        </div>
        <div style="margin-top: 14px; display: flex; flex-wrap: wrap; gap: 10px;">
          <a href="${mailtoUrl}" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #ea4335; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(234, 67, 53, 0.25);">
            📧 Gửi Email Trực Tiếp Cho Thầy (mikepham358@gmail.com) ↗
          </a>
          <a href="${ghIssueUrl}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; gap: 6px; padding: 9px 18px; background: #0969da; color: #ffffff; text-decoration: none; border-radius: 20px; font-weight: 700; font-size: 13px; box-shadow: 0 2px 6px rgba(9, 105, 218, 0.25);">
            🐙 Mở Lại Trang GitHub Issue (Gán Thầy @mikepham358) ↗
          </a>
        </div>
      `;
    }
  }
}

// ================= EVENT LISTENERS =================
function setupEventListeners() {
  // Module Change
  DOM.selectModule.addEventListener("change", (e) => {
    if (!checkCanNavigate()) {
      DOM.selectModule.value = App.activeModuleCode;
      return;
    }
    App.activeModuleCode = e.target.value;
    App.studentState.active_module = e.target.value;
    saveLocalState();
    setupModuleQuestions();
    startModuleTimer();
  });

  // Student Name input
  DOM.inputStudentName.addEventListener("input", (e) => {
    App.studentState.student_name = e.target.value;
    saveLocalState();
  });

  // Mark for review toggle
  DOM.chkMarkReview.addEventListener("change", (e) => {
    const q = App.currentQuestion;
    if (!q) return;
    const qState = App.studentState.attempts[q.id] || { attempts: [], status: "unanswered", efficiency: 0.0 };
    qState.marked = e.target.checked;
    App.studentState.attempts[q.id] = qState;
    saveLocalState();
    DOM.markReviewLabel.classList.toggle("marked", e.target.checked);
  });

  // Eliminator mode toggle [ABC] (Optional top toggle fallback)
  if (DOM.btnToggleEliminator) {
    DOM.btnToggleEliminator.addEventListener("click", () => {
      App.eliminatorMode = !App.eliminatorMode;
      DOM.btnToggleEliminator.classList.toggle("active", App.eliminatorMode);
      document.body.classList.toggle("eliminator-mode-active", App.eliminatorMode);
    });
  }

  // Check Answer
  DOM.btnCheckAnswer.addEventListener("click", checkAnswer);

  // Grid-in input change
  DOM.gridinInput.addEventListener("input", () => {
    DOM.btnCheckAnswer.disabled = (DOM.gridinInput.value.trim() === "");
    const q = App.currentQuestion;
    if (q) {
      const qState = App.studentState.attempts[q.id];
      if (qState && qState.justChecked) {
        qState.justChecked = false;
        saveLocalState();
        syncTimerState();
      }
    }
  });
  DOM.gridinInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !DOM.btnCheckAnswer.disabled) {
      checkAnswer();
    }
  });

  // Navigation Dock
  DOM.btnNavBack.addEventListener("click", () => {
    if (!checkCanNavigate()) return;
    if (App.currentIndex > 0) {
      App.currentIndex--;
      renderCurrentQuestion();
    }
  });

  DOM.btnNavNext.addEventListener("click", () => {
    if (!checkCanNavigate()) return;
    if (App.currentIndex < App.questions.length - 1) {
      App.currentIndex++;
      renderCurrentQuestion();
    }
  });

  // Question Navigator Modal
  DOM.btnOpenNavigator.addEventListener("click", () => {
    pauseTimer();
    renderNavigatorTiles();
    DOM.navigatorOverlay.classList.remove("hidden");
  });
  DOM.btnCloseNavigator.addEventListener("click", () => {
    DOM.navigatorOverlay.classList.add("hidden");
    syncTimerState();
  });
  DOM.navigatorOverlay.addEventListener("click", (e) => {
    if (e.target === DOM.navigatorOverlay) {
      DOM.navigatorOverlay.classList.add("hidden");
      syncTimerState();
    }
  });

  // Timer Controls
  DOM.btnTimerToggleView.addEventListener("click", () => {
    App.timerHidden = !App.timerHidden;
    DOM.timerDisplay.classList.toggle("hidden-time", App.timerHidden);
    DOM.btnTimerToggleView.textContent = App.timerHidden ? "Show" : "Hide";
  });

  DOM.btnTimerPause.addEventListener("click", () => {
    if (App.timerRunning) {
      App.manualPause = true;
      pauseTimer();
    } else {
      App.manualPause = false;
      resumeTimer();
    }
  });

  // Cambridge Dictionary Modal & Notes Event Listeners
  if (DOM.btnHomeOpenDict) {
    DOM.btnHomeOpenDict.addEventListener("click", () => toggleDictionary());
  }
  if (DOM.btnOpenDict) {
    DOM.btnOpenDict.addEventListener("click", () => toggleDictionary());
  }
  if (DOM.zenBtnDict) {
    DOM.zenBtnDict.addEventListener("click", () => toggleDictionary());
  }
  if (DOM.btnQDictionary) {
    DOM.btnQDictionary.addEventListener("click", () => {
      let sel = "";
      try {
        sel = window.getSelection().toString().trim();
      } catch (e) {}
      const word = (/^[a-zA-Z-]{2,35}$/.test(sel)) ? sel : "";
      openDictionary(word);
    });
  }
  if (DOM.btnCloseDictionary) {
    DOM.btnCloseDictionary.addEventListener("click", () => closeDictionary());
  }
  if (DOM.dictBtnSearch && DOM.dictSearchInput) {
    DOM.dictBtnSearch.addEventListener("click", () => searchDictionary(DOM.dictSearchInput.value));
    DOM.dictSearchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        searchDictionary(DOM.dictSearchInput.value);
      }
    });
    DOM.dictSearchInput.addEventListener("input", () => {
      if (DOM.dictBtnClear) {
        DOM.dictBtnClear.classList.toggle("hidden", !DOM.dictSearchInput.value.trim());
      }
    });
  }
  if (DOM.dictBtnClear && DOM.dictSearchInput) {
    DOM.dictBtnClear.addEventListener("click", () => {
      DOM.dictSearchInput.value = "";
      DOM.dictBtnClear.classList.add("hidden");
      DOM.dictSearchInput.focus();
      searchDictionary("");
    });
  }
  if (DOM.dictChipsContainer) {
    DOM.dictChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".dict-chip");
      if (!chip) return;
      const w = chip.getAttribute("data-word");
      if (w) searchDictionary(w);
    });
  }
  if (DOM.dictResultContainer) {
    DOM.dictResultContainer.addEventListener("click", (e) => {
      const audioBtn = e.target.closest(".dict-audio-btn");
      if (audioBtn) {
        const url = audioBtn.getAttribute("data-audio-url");
        const ttsWord = audioBtn.getAttribute("data-tts-word");
        if (url) {
          try {
            const audio = new Audio(url);
            audio.play().catch(() => {
              if (ttsWord) speakWord(ttsWord);
            });
          } catch (err) {
            if (ttsWord) speakWord(ttsWord);
          }
        } else if (ttsWord) {
          speakWord(ttsWord);
        }
        return;
      }
      const synBtn = e.target.closest(".dict-syn-pill");
      if (synBtn) {
        const synWord = synBtn.getAttribute("data-word");
        if (synWord) searchDictionary(synWord);
      }
    });
  }
  if (DOM.btnSaveVocabNote) {
    DOM.btnSaveVocabNote.addEventListener("click", saveCurrentVocabNote);
  }
  if (DOM.dictInputNoteMeaning) {
    DOM.dictInputNoteMeaning.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
        e.preventDefault();
        saveCurrentVocabNote();
      }
    });
  }
  if (DOM.btnToggleSavedNotes) {
    DOM.btnToggleSavedNotes.addEventListener("click", () => toggleSavedNotesDrawer());
  }
  if (DOM.btnWelcomeOpenNotes) {
    DOM.btnWelcomeOpenNotes.addEventListener("click", () => toggleSavedNotesDrawer(true));
  }
  if (DOM.btnCloseSavedDrawer) {
    DOM.btnCloseSavedDrawer.addEventListener("click", () => toggleSavedNotesDrawer(false));
  }
  if (DOM.btnExportVocabNotes) {
    DOM.btnExportVocabNotes.addEventListener("click", exportSavedVocabNotesExcel);
  }
  if (DOM.dictSavedNotesList) {
    DOM.dictSavedNotesList.addEventListener("click", (e) => {
      const wordBtn = e.target.closest(".dict-saved-word-link");
      if (wordBtn) {
        const w = wordBtn.getAttribute("data-word");
        if (w) searchDictionary(w);
        return;
      }
      const delBtn = e.target.closest(".btn-del-saved-vocab");
      if (delBtn) {
        const id = delBtn.getAttribute("data-id");
        if (id && confirm("Bạn có chắc muốn xóa từ này khỏi sổ từ mới?")) {
          deleteVocabNote(id);
        }
      }
    });
  }

  // Quick Double-Click to Look Up Word in Question Passage/Options/Transcript
  document.addEventListener("dblclick", (e) => {
    if (e.target.closest("input, textarea, select, button, a, #modal-dictionary")) return;
    const selection = window.getSelection();
    if (!selection) return;
    const selectedText = selection.toString().trim();
    if (/^[a-zA-Z]{2,35}$/.test(selectedText)) {
      if (e.target.closest("#pane-content, .pane-content, .question-main-scroll, .excerpt-body, .mcq-prompt-box, .options-container, .audioscript-body, .hints-accordion, .gridin-box")) {
        openDictionary(selectedText);
      }
    }
  });

  // Open Smart Notebook (Default to Vocab Tab)
  DOM.btnOpenErrorLog.addEventListener("click", () => {
    pauseTimer();
    App.editingLogId = null;
    if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");
    if (DOM.vocabAddPanel) DOM.vocabAddPanel.classList.add("hidden");
    switchNotebookTab(App.activeNotebookTab || "vocab");
    DOM.modalErrorLog.classList.remove("hidden");
  });
  DOM.btnCloseErrorLog.addEventListener("click", () => {
    DOM.modalErrorLog.classList.add("hidden");
    syncTimerState();
  });

  // Smart Notebook Tab Switching
  if (DOM.nbTabBtnVocab) {
    DOM.nbTabBtnVocab.addEventListener("click", () => switchNotebookTab("vocab"));
  }
  if (DOM.nbTabBtnTraps) {
    DOM.nbTabBtnTraps.addEventListener("click", () => switchNotebookTab("traps"));
  }

  // Quick Add Vocab Button on Question Action Bar
  if (DOM.btnQuickAddVocab) {
    DOM.btnQuickAddVocab.addEventListener("click", () => {
      openQuickVocabModal();
    });
  }

  // Quick Vocab Modal events
  if (DOM.btnCloseQuickVocab) DOM.btnCloseQuickVocab.addEventListener("click", closeQuickVocabModal);
  if (DOM.btnCancelQuickVocab) DOM.btnCancelQuickVocab.addEventListener("click", closeQuickVocabModal);
  if (DOM.btnSubmitQuickVocab) DOM.btnSubmitQuickVocab.addEventListener("click", handleSaveQuickVocab);
  if (DOM.btnToggleQvMore) {
    DOM.btnToggleQvMore.addEventListener("click", () => {
      if (DOM.qvMoreFields) DOM.qvMoreFields.classList.toggle("hidden");
    });
  }
  if (DOM.btnQvTestSpeak) {
    DOM.btnQvTestSpeak.addEventListener("click", () => {
      speakWord(DOM.qvInputWord ? DOM.qvInputWord.value.trim() : "");
    });
  }
  if (DOM.qvInputWord) {
    DOM.qvInputWord.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        if (DOM.qvInputMeaning && !DOM.qvInputMeaning.value.trim()) {
          DOM.qvInputMeaning.focus();
        } else {
          handleSaveQuickVocab();
        }
      }
    });
  }
  if (DOM.qvInputMeaning) {
    DOM.qvInputMeaning.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        handleSaveQuickVocab();
      }
    });
  }

  // Vocab Panel inside Notebook
  if (DOM.btnOpenAddVocabPanel) {
    DOM.btnOpenAddVocabPanel.addEventListener("click", () => {
      if (!DOM.vocabAddPanel) return;
      DOM.vocabAddPanel.classList.toggle("hidden");
      if (!DOM.vocabAddPanel.classList.contains("hidden")) {
        const curQ = App.currentQuestion;
        if (DOM.vocabAddQBadge) {
          DOM.vocabAddQBadge.textContent = curQ ? `Câu ${curQ.q_label} (${curQ.section || curQ.module_code || ""})` : "Ghi chép tự do";
        }
        if (DOM.inputVocabWord) DOM.inputVocabWord.focus();
      }
    });
  }
  if (DOM.btnCancelAddVocab) {
    DOM.btnCancelAddVocab.addEventListener("click", () => {
      if (DOM.vocabAddPanel) DOM.vocabAddPanel.classList.add("hidden");
    });
  }
  if (DOM.btnSpeakInputWord) {
    DOM.btnSpeakInputWord.addEventListener("click", () => {
      speakWord(DOM.inputVocabWord ? DOM.inputVocabWord.value.trim() : "");
    });
  }
  if (DOM.btnSaveNewVocab) {
    DOM.btnSaveNewVocab.addEventListener("click", () => {
      const word = DOM.inputVocabWord ? DOM.inputVocabWord.value.trim() : "";
      const meaning = DOM.inputVocabMeaning ? DOM.inputVocabMeaning.value.trim() : "";
      if (!word || !meaning) {
        alert("Vui lòng điền ít nhất Từ vựng và Nghĩa tiếng Việt!");
        if (DOM.inputVocabWord && !word) DOM.inputVocabWord.focus();
        else if (DOM.inputVocabMeaning) DOM.inputVocabMeaning.focus();
        return;
      }
      const curQ = App.currentQuestion;
      const newEntry = {
        id: "voc_" + Date.now() + "_" + Math.random().toString(36).substr(2, 4),
        word: word,
        type: DOM.selectVocabType ? DOM.selectVocabType.value : "adjective",
        meaning: meaning,
        ipa: DOM.inputVocabIpa ? DOM.inputVocabIpa.value.trim() : "",
        collocations: DOM.inputVocabCollocations ? DOM.inputVocabCollocations.value.trim() : "",
        example: DOM.inputVocabExample ? DOM.inputVocabExample.value.trim() : "",
        question_id: curQ ? curQ.id : null,
        q_label: curQ ? (curQ.q_label || `Câu ${curQ.id}`) : "",
        module: curQ ? curQ.module_code : "",
        status: "learning",
        created_at: new Date().toISOString()
      };
      if (!App.studentState.vocab_notes) App.studentState.vocab_notes = [];
      App.studentState.vocab_notes.unshift(newEntry);
      saveLocalState();
      renderVocabNotes();

      // Clear add form
      if (DOM.inputVocabWord) DOM.inputVocabWord.value = "";
      if (DOM.inputVocabMeaning) DOM.inputVocabMeaning.value = "";
      if (DOM.inputVocabIpa) DOM.inputVocabIpa.value = "";
      if (DOM.inputVocabCollocations) DOM.inputVocabCollocations.value = "";
      if (DOM.inputVocabExample) DOM.inputVocabExample.value = "";
      if (DOM.vocabAddPanel) DOM.vocabAddPanel.classList.add("hidden");
      showAlert(true, `✨ Đã thêm từ "${word}" vào sổ từ vựng!`);
    });
  }

  // Vocab Filter Chips
  if (DOM.vocabFilterChips) {
    DOM.vocabFilterChips.addEventListener("click", (e) => {
      const chip = e.target.closest(".filter-chip");
      if (!chip) return;
      DOM.vocabFilterChips.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      App.vocabFilterStatus = chip.getAttribute("data-vstatus") || "all";
      renderVocabNotes();
    });
  }

  // Vocab Search
  if (DOM.inputFilterVocabSearch) {
    DOM.inputFilterVocabSearch.addEventListener("input", (e) => {
      App.vocabSearchQuery = e.target.value.trim();
      if (DOM.btnClearVocabSearch) {
        DOM.btnClearVocabSearch.classList.toggle("hidden", !App.vocabSearchQuery);
      }
      renderVocabNotes();
    });
  }
  if (DOM.btnClearVocabSearch) {
    DOM.btnClearVocabSearch.addEventListener("click", () => {
      if (DOM.inputFilterVocabSearch) DOM.inputFilterVocabSearch.value = "";
      App.vocabSearchQuery = "";
      DOM.btnClearVocabSearch.classList.add("hidden");
      renderVocabNotes();
    });
  }

  // Personal Flashcard events
  if (DOM.btnOpenPersonalFc) DOM.btnOpenPersonalFc.addEventListener("click", openPersonalFlashcardModal);
  if (DOM.btnClosePersonalFc) {
    DOM.btnClosePersonalFc.addEventListener("click", () => {
      if (DOM.modalPersonalFc) DOM.modalPersonalFc.classList.add("hidden");
    });
  }
  if (DOM.pfcCardInner) {
    DOM.pfcCardInner.addEventListener("click", () => {
      DOM.pfcCardInner.classList.toggle("flipped");
    });
  }
  if (DOM.btnPfcPrev) {
    DOM.btnPfcPrev.addEventListener("click", () => {
      if (!App.personalFcList || App.personalFcList.length === 0) return;
      App.personalFcIndex = (App.personalFcIndex - 1 + App.personalFcList.length) % App.personalFcList.length;
      renderPersonalFlashcardCard();
    });
  }
  if (DOM.btnPfcNext) {
    DOM.btnPfcNext.addEventListener("click", () => {
      if (!App.personalFcList || App.personalFcList.length === 0) return;
      App.personalFcIndex = (App.personalFcIndex + 1) % App.personalFcList.length;
      renderPersonalFlashcardCard();
    });
  }
  if (DOM.btnPfcSpeak) {
    DOM.btnPfcSpeak.addEventListener("click", (e) => {
      e.stopPropagation();
      const item = (App.personalFcList || [])[App.personalFcIndex];
      if (item && item.word) speakWord(item.word);
    });
  }
  if (DOM.btnPfcToggleMaster) {
    DOM.btnPfcToggleMaster.addEventListener("click", () => {
      const item = (App.personalFcList || [])[App.personalFcIndex];
      if (!item) return;
      item.status = (item.status === "mastered") ? "learning" : "mastered";
      saveLocalState();
      renderPersonalFlashcardCard();
      renderVocabNotes();
    });
  }

  // Vocab Export to Excel & Copy to Anki
  if (DOM.btnExportVocabExcel) DOM.btnExportVocabExcel.addEventListener("click", exportVocabToExcel);
  if (DOM.btnCopyVocabAnki) DOM.btnCopyVocabAnki.addEventListener("click", copyVocabToAnki);

  if (DOM.btnOpenVocab) {
    DOM.btnOpenVocab.addEventListener("click", () => {
      pauseTimer();
      if (window.openAceSATVocabModal) window.openAceSATVocabModal("practice");
    });
  }

  const btnHomeOpenVocab = document.getElementById("btn-home-open-vocab");
  if (btnHomeOpenVocab) {
    btnHomeOpenVocab.addEventListener("click", () => {
      if (window.openAceSATVocabModal) {
        window.openAceSATVocabModal("practice");
      } else {
        const modal = document.getElementById("modal-acesat-vocab");
        if (modal) modal.classList.remove("hidden");
      }
    });
  }

  // Traps/Error Add Entry Panel
  if (DOM.btnAddNewError) {
    DOM.btnAddNewError.addEventListener("click", () => {
      if (!DOM.notebookAddPanel) return;
      const isHidden = DOM.notebookAddPanel.classList.contains("hidden");
      if (isHidden) {
        DOM.notebookAddPanel.classList.remove("hidden");
        const q = App.currentQuestion;
        if (DOM.addPanelQBadge) {
          DOM.addPanelQBadge.textContent = q ? `Câu ${q.q_label} (${q.topic || ""})` : "Ghi chép tự do";
        }
        if (DOM.inputNewDetail) DOM.inputNewDetail.focus();
      } else {
        DOM.notebookAddPanel.classList.add("hidden");
      }
    });
  }

  if (DOM.btnCancelAddError) {
    DOM.btnCancelAddError.addEventListener("click", () => {
      if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");
    });
  }

  if (DOM.btnSaveNewError) {
    DOM.btnSaveNewError.addEventListener("click", () => {
      const q = App.currentQuestion;
      const detail = DOM.inputNewDetail ? DOM.inputNewDetail.value.trim() : "";
      if (!detail) {
        alert("Vui lòng nhập phân tích nguyên nhân thử sai hoặc bài học rút ra!");
        if (DOM.inputNewDetail) DOM.inputNewDetail.focus();
        return;
      }
      const newEntry = {
        id: `err_man_${Date.now()}`,
        question_id: q ? q.id : "custom",
        q_label: q ? q.q_label : "Ghi chép",
        module: q ? q.module_title : "HSG",
        skill: q ? q.topic : "Luyện thi",
        date: new Date().toLocaleDateString("vi-VN"),
        wrong_attempts: [],
        correct_answer: q ? q.correct_answer : "",
        root_cause: DOM.selectNewTrap ? DOM.selectNewTrap.value : "Bẫy đề thi HSG",
        trap_detail: detail,
        student_notes: DOM.inputNewNotes ? DOM.inputNewNotes.value.trim() : "",
        vocabulary: DOM.inputNewVocab ? DOM.inputNewVocab.value.trim() : "",
        socratic_analysis: q ? (q.level1_tip || "") : "",
        status: DOM.selectNewStatus ? DOM.selectNewStatus.value : "Đang theo dõi"
      };

      if (!App.studentState.error_logs) App.studentState.error_logs = [];
      App.studentState.error_logs.unshift(newEntry);

      // Clear add form
      if (DOM.inputNewDetail) DOM.inputNewDetail.value = "";
      if (DOM.inputNewNotes) DOM.inputNewNotes.value = "";
      if (DOM.inputNewVocab) DOM.inputNewVocab.value = "";
      if (DOM.notebookAddPanel) DOM.notebookAddPanel.classList.add("hidden");

      saveLocalState();
      updateErrorBadge();
      renderErrorLogs();
      showAlert(true, "✨ Đã lưu ghi chép bẫy đề thi thành công!");
    });
  }

  // Notebook Search Input
  if (DOM.inputFilterErrSearch) {
    DOM.inputFilterErrSearch.addEventListener("input", (e) => {
      App.notebookSearchQuery = e.target.value.trim();
      if (DOM.btnClearErrSearch) {
        DOM.btnClearErrSearch.classList.toggle("hidden", !App.notebookSearchQuery);
      }
      renderErrorLogs();
    });
  }

  if (DOM.btnClearErrSearch) {
    DOM.btnClearErrSearch.addEventListener("click", () => {
      if (DOM.inputFilterErrSearch) DOM.inputFilterErrSearch.value = "";
      App.notebookSearchQuery = "";
      DOM.btnClearErrSearch.classList.add("hidden");
      renderErrorLogs();
    });
  }

  // Notebook Filter Chips
  if (DOM.notebookFilterChips) {
    DOM.notebookFilterChips.querySelectorAll(".filter-chip").forEach(chip => {
      chip.addEventListener("click", () => {
        DOM.notebookFilterChips.querySelectorAll(".filter-chip").forEach(c => c.classList.remove("active"));
        chip.classList.add("active");
        App.notebookFilterStatus = chip.dataset.status || "all";
        renderErrorLogs();
      });
    });
  }

  if (DOM.btnOpenStrategies) {
    DOM.btnOpenStrategies.addEventListener("click", () => {
      pauseTimer();
      renderStrategiesModal();
      DOM.modalStrategies.classList.remove("hidden");
    });
  }
  if (DOM.btnCloseStrategies) {
    DOM.btnCloseStrategies.addEventListener("click", () => {
      DOM.modalStrategies.classList.add("hidden");
      syncTimerState();
    });
  }

  // Home Button
  if (DOM.btnHome) {
    DOM.btnHome.addEventListener("click", handleHomeClick);
  }

  // Reset Test Controls
  if (DOM.btnResetTest) {
    DOM.btnResetTest.addEventListener("click", () => DOM.modalResetConfirm.classList.remove("hidden"));
  }
  if (DOM.btnCancelReset) {
    DOM.btnCancelReset.addEventListener("click", () => DOM.modalResetConfirm.classList.add("hidden"));
  }
  if (DOM.btnConfirmDoReset) {
    DOM.btnConfirmDoReset.addEventListener("click", handleResetConfirm);
  }

  // Export Excel
  DOM.btnExportExcel.addEventListener("click", exportExcelPersonalized);

  // Finish Test Controls
  DOM.btnFinishTest.addEventListener("click", openFinishModal);
  DOM.btnCloseFinish.addEventListener("click", () => DOM.modalFinishTest.classList.add("hidden"));
  DOM.btnCancelFinish.addEventListener("click", () => DOM.modalFinishTest.classList.add("hidden"));
  DOM.btnSubmitTestConfirm.addEventListener("click", submitTestFinal);
  DOM.btnDownloadExcelDirect.addEventListener("click", exportExcelPersonalized);

  // Success Modal Controls
  DOM.btnCloseSuccess.addEventListener("click", () => DOM.modalSubmitSuccess.classList.add("hidden"));
  if (DOM.btnRelaunchMail) {
    DOM.btnRelaunchMail.addEventListener("click", () => {
      if (App.lastMailtoUrl) window.location.href = App.lastMailtoUrl;
    });
  }

  // Mandatory Error Reflection Modal Controls
  if (DOM.btnSaveReflAndReview) {
    DOM.btnSaveReflAndReview.addEventListener("click", () => saveMandatoryReflection(false));
  }
  if (DOM.btnSaveMandatoryReflection) {
    DOM.btnSaveMandatoryReflection.addEventListener("click", () => saveMandatoryReflection(true));
  }

  // PDF External Drive Opener
  if (DOM.btnPdfExternal) {
    DOM.btnPdfExternal.addEventListener("click", () => {
      const url = (App.activeTest && App.activeTest.pdfViewUrl) || (App.db && App.db.pdf_drive_view) || "https://drive.google.com";
      window.open(url, '_blank');
    });
  }

  // Multi-Exam Selectors Listeners
  if (DOM.selectActiveExam) {
    DOM.selectActiveExam.addEventListener("change", (e) => {
      switchTest(e.target.value);
    });
  }
  if (DOM.selectPracticeExam) {
    DOM.selectPracticeExam.addEventListener("change", (e) => {
      switchTest(e.target.value);
    });
  }
  if (DOM.examGroupTabs) {
    DOM.examGroupTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".exam-group-tab");
      if (!btn || !btn.dataset.group) return;
      App.activeExamGroup = btn.dataset.group;
      renderExamSelectors();
    });
  }

  // Excerpt Accordion (optional)
  if (DOM.excerptHeader) {
    DOM.excerptHeader.addEventListener("click", () => {
      if (DOM.excerptBody) DOM.excerptBody.classList.toggle("collapsed");
      if (DOM.excerptToggleIcon && DOM.excerptBody) {
        DOM.excerptToggleIcon.textContent = DOM.excerptBody.classList.contains("collapsed") ? "▼" : "▲";
      }
    });
  }

  // Hints Accordion
  DOM.hintHead1.addEventListener("click", () => DOM.hintContent1.classList.toggle("collapsed"));
  DOM.hintHead2.addEventListener("click", () => DOM.hintContent2.classList.toggle("collapsed"));
  DOM.hintHead3.addEventListener("click", () => DOM.hintContent3.classList.toggle("collapsed"));
  if (DOM.hintHead4) DOM.hintHead4.addEventListener("click", () => DOM.hintContent4.classList.toggle("collapsed"));

  // --- Google Material UX Home Page Listeners ---
  if (DOM.btnHeroEnterTest) {
    DOM.btnHeroEnterTest.addEventListener("click", () => startPracticeFromHome());
  }
  if (DOM.btnHomeStartPractice) {
    DOM.btnHomeStartPractice.addEventListener("click", () => startPracticeFromHome());
  }
  if (DOM.homeUserChip) {
    DOM.homeUserChip.addEventListener("click", () => {
      if (DOM.homeInputName) DOM.homeInputName.focus();
    });
  }

  // Target score chips selection
  if (DOM.targetChipsContainer) {
    DOM.targetChipsContainer.addEventListener("click", (e) => {
      const chip = e.target.closest(".target-chip");
      if (!chip) return;
      DOM.targetChipsContainer.querySelectorAll(".target-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      App.studentState.student_target = chip.getAttribute("data-val");
      saveLocalState();
    });
  }

  // Home Form inputs real-time sync
  if (DOM.homeInputName) {
    DOM.homeInputName.addEventListener("input", (e) => {
      const val = e.target.value.trim();
      App.studentState.student_name = val;
      if (DOM.homeStudentNameChip) {
        DOM.homeStudentNameChip.textContent = val || "Chưa đăng ký";
      }
      if (DOM.headerStudentName) {
        DOM.headerStudentName.textContent = val || "Học sinh";
      }
      saveLocalState();
    });
  }
  if (DOM.homeInputEmail) {
    DOM.homeInputEmail.addEventListener("input", (e) => {
      App.studentState.student_email = e.target.value.trim();
      saveLocalState();
    });
  }

  // View Guide button
  if (DOM.btnHomeViewGuide) {
    DOM.btnHomeViewGuide.addEventListener("click", () => {
      const name = App.studentState.student_name || (DOM.homeInputName ? DOM.homeInputName.value.trim() : "") || "Học sinh";
      const email = App.studentState.student_email || (DOM.homeInputEmail ? DOM.homeInputEmail.value.trim() : "") || "Chưa có email";
      if (DOM.obPreviewName) DOM.obPreviewName.textContent = name;
      if (DOM.obPreviewEmail) DOM.obPreviewEmail.textContent = email;
      if (DOM.modalOnboarding) {
        DOM.modalOnboarding.classList.remove("hidden");
        DOM.modalOnboarding.style.display = "flex";
      }
    });
  }

  // 4 Module Cards & Jump Buttons
  document.querySelectorAll(".module-card").forEach(card => {
    card.addEventListener("click", (e) => {
      const modCode = card.getAttribute("data-module");
      if (modCode) {
        startPracticeFromHome(modCode);
      }
    });
  });

  // Keyboard Shortcuts
  window.addEventListener("keydown", (e) => {
    // Escape or navigation inside active modals
    if (DOM.modalMermaid && !DOM.modalMermaid.classList.contains("hidden")) {
      if (e.key === "Escape") {
        closeMermaidModal();
        e.preventDefault();
        return;
      }
      if (e.key === "+" || e.key === "=") {
        if (DOM.btnMmZoomIn) DOM.btnMmZoomIn.click();
        e.preventDefault();
        return;
      }
      if (e.key === "-" || e.key === "_") {
        if (DOM.btnMmZoomOut) DOM.btnMmZoomOut.click();
        e.preventDefault();
        return;
      }
      if (e.key === "0" || e.key.toLowerCase() === "r") {
        if (DOM.btnMmZoomReset) DOM.btnMmZoomReset.click();
        e.preventDefault();
        return;
      }
      return;
    }

    if (DOM.modalQuickVocab && !DOM.modalQuickVocab.classList.contains("hidden")) {
      if (e.key === "Escape") {
        closeQuickVocabModal();
        e.preventDefault();
        return;
      }
    }

    if (DOM.modalPersonalFc && !DOM.modalPersonalFc.classList.contains("hidden")) {
      if (e.key === "Escape") {
        if (DOM.pfcBtnClose) DOM.pfcBtnClose.click();
        e.preventDefault();
        return;
      }
      if (e.key === " " || e.code === "Space") {
        if (DOM.pfcCardInner) DOM.pfcCardInner.classList.toggle("flipped");
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowLeft" || e.key === "[") {
        if (DOM.pfcBtnPrev) DOM.pfcBtnPrev.click();
        e.preventDefault();
        return;
      }
      if (e.key === "ArrowRight" || e.key === "]") {
        if (DOM.pfcBtnNext) DOM.pfcBtnNext.click();
        e.preventDefault();
        return;
      }
      if (e.key.toLowerCase() === "m") {
        if (DOM.pfcBtnMaster) DOM.pfcBtnMaster.click();
        e.preventDefault();
        return;
      }
      if (e.key.toLowerCase() === "s") {
        if (DOM.pfcBtnSpeak) DOM.pfcBtnSpeak.click();
        e.preventDefault();
        return;
      }
      return;
    }

    if (e.key === "Escape" && DOM.modalDictionary && !DOM.modalDictionary.classList.contains("hidden")) {
      closeDictionary();
      e.preventDefault();
      return;
    }

    if (DOM.modalErrorLog && !DOM.modalErrorLog.classList.contains("hidden")) {
      if (e.key === "Escape") {
        DOM.btnCloseErrorLog.click();
        e.preventDefault();
        return;
      }
    }

    if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;

    const key = e.key.toUpperCase();
    if (key === "Z" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains("in-practice")) {
        toggleZenMode();
        e.preventDefault();
        return;
      }
    }
    if (key === "D" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains("in-practice") || (DOM.modalDictionary && !DOM.modalDictionary.classList.contains("hidden"))) {
        toggleDictionary();
        e.preventDefault();
        return;
      }
    }
    if (key === "V" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains("in-practice")) {
        openQuickVocabModal();
        e.preventDefault();
        return;
      }
    }
    if (key === "N" && !e.ctrlKey && !e.metaKey && !e.altKey) {
      if (document.body.classList.contains("in-practice")) {
        DOM.btnOpenErrorLog.click();
        e.preventDefault();
        return;
      }
    }
    if (["A", "B", "C", "D"].includes(key) || ["1", "2", "3", "4"].includes(key)) {
      const optKey = ["1", "2", "3", "4"].includes(key) ? ["A", "B", "C", "D"][parseInt(key) - 1] : key;
      const row = document.querySelector(`.option-row[data-key="${optKey}"]`);
      if (row && !row.classList.contains("eliminated")) {
        row.click();
      }
    } else if (e.key === "Enter") {
      if (!DOM.btnCheckAnswer.disabled) {
        checkAnswer();
      }
    } else if (e.key === "[" || e.key === "ArrowLeft") {
      DOM.btnNavBack.click();
    } else if (e.key === "]" || e.key === "ArrowRight") {
      DOM.btnNavNext.click();
    }
  });

  // Smart Feedback Controls
  if (DOM.btnFloatingFeedback) {
    DOM.btnFloatingFeedback.addEventListener("click", () => openFeedbackModal());
  }
  if (DOM.btnQFeedback) {
    DOM.btnQFeedback.addEventListener("click", () => openFeedbackModal());
  }
  if (DOM.btnCloseFeedback) {
    DOM.btnCloseFeedback.addEventListener("click", closeFeedbackModal);
  }
  if (DOM.modalFeedback) {
    DOM.modalFeedback.addEventListener("click", (e) => {
      if (e.target === DOM.modalFeedback) closeFeedbackModal();
    });
  }
  if (DOM.tabBtnFbNew) {
    DOM.tabBtnFbNew.addEventListener("click", () => switchFeedbackTab("new"));
  }
  if (DOM.tabBtnFbHistory) {
    DOM.tabBtnFbHistory.addEventListener("click", () => switchFeedbackTab("history"));
  }
  if (DOM.btnToggleCustomContext) {
    DOM.btnToggleCustomContext.addEventListener("click", () => {
      if (DOM.groupCustomContext) {
        DOM.groupCustomContext.classList.toggle("hidden");
      }
    });
  }
  if (DOM.btnSendAnotherFb) {
    DOM.btnSendAnotherFb.addEventListener("click", () => {
      if (DOM.fbSuccessBanner) DOM.fbSuccessBanner.classList.add("hidden");
      if (DOM.formSubmitFeedback) {
        DOM.formSubmitFeedback.classList.remove("hidden");
        DOM.formSubmitFeedback.reset();
        if (DOM.inputFbName) DOM.inputFbName.value = App.studentState.student_name || "";
        if (DOM.inputFbEmail) DOM.inputFbEmail.value = App.studentState.student_email || "";
      }
    });
  }
  if (DOM.formSubmitFeedback) {
    DOM.formSubmitFeedback.addEventListener("submit", handleFeedbackSubmit);
  }

  // Mermaid Mindmap Pop-up Modal triggers
  if (DOM.btnQMermaid) {
    DOM.btnQMermaid.addEventListener("click", openMermaidModal);
  }
  if (DOM.btnOpenMermaidModal) {
    DOM.btnOpenMermaidModal.addEventListener("click", openMermaidModal);
  }
  if (DOM.btnCloseMermaid) {
    DOM.btnCloseMermaid.addEventListener("click", closeMermaidModal);
  }
  if (DOM.modalMermaid) {
    DOM.modalMermaid.addEventListener("click", (e) => {
      if (e.target === DOM.modalMermaid) closeMermaidModal();
    });
  }
  MermaidPanZoom.init();
}
