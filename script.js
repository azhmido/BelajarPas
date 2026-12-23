/* ==========================================================================
   BelajarPas - Kuis Gaya Belajar (Vanilla JS, interaktif, tanpa library)
   ========================================================================== */

(() => {
  "use strict";

  // Data 8 pertanyaan; tiap opsi mewakili satu gaya belajar (visual, auditori, kinestetik).
  const QUESTIONS = [
    {
      text: "Saat menghadapi materi pelajaran baru yang cukup rumit, cara apa yang paling membantu kamu memahaminya?",
      options: [
        { style: "visual", text: "Melihat diagram, infografis, atau mind map yang merangkum alurnya." },
        { style: "auditori", text: "Mendengarkan penjelasan guru, dosen, atau video pembahasan." },
        { style: "kinestetik", text: "Langsung mencoba latihan soal, simulasi, atau praktik sendiri." },
      ],
    },
    {
      text: "Kalau sedang mencatat pelajaran di kelas, biasanya catatanmu seperti apa?",
      options: [
        { style: "visual", text: "Rapi dengan stabilo warna-warni, kotak, panah, atau sketsa kecil." },
        { style: "auditori", text: "Poin-poin singkat yang bisa kubaca ulang dengan bersuara atau direkam." },
        { style: "kinestetik", text: "Contoh soal, langkah kerja, atau coretan sambil mempraktikkan idenya." },
      ],
    },
    {
      text: "Menjelang ujian, metode belajar mana yang paling bikin kamu pede?",
      options: [
        { style: "visual", text: "Meninjau ulang rangkuman visual, tabel perbandingan, dan slide." },
        { style: "auditori", text: "Berdiskusi bareng teman atau menjelaskan materi seolah sedang mengajar." },
        { style: "kinestetik", text: "Mengerjakan tryout, kuis interaktif, atau kartu flashcard fisik." },
      ],
    },
    {
      text: "Saat mencari tahu cara memakai aplikasi atau fitur baru, kamu lebih suka...",
      options: [
        { style: "visual", text: "Mengikuti panduan bergambar atau tangkapan layar langkah demi langkah." },
        { style: "auditori", text: "Mendengarkan teman menjelaskan atau menonton tutorial dengan narasi jelas." },
        { style: "kinestetik", text: "Langsung klik dan eksplorasi menunya sendiri sampai paham." },
      ],
    },
    {
      text: "Hal apa yang paling sering membuat kamu mudah terdistraksi saat belajar?",
      options: [
        { style: "visual", text: "Meja belajar yang berantakan atau tampilan layar yang terlalu ramai." },
        { style: "auditori", text: "Suara bising di sekitar, obrolan keras, atau musik berlirik." },
        { style: "kinestetik", text: "Harus duduk diam terlalu lama tanpa aktivitas atau jeda gerak." },
      ],
    },
    {
      text: "Ketika mengingat kembali pelajaran saat ujian berlangsung, apa yang paling dulu muncul di kepalamu?",
      options: [
        { style: "visual", text: "Letak tulisan, warna stabilo, gambar, atau bentuk tabel di catatan." },
        { style: "auditori", text: "Nada suara guru, kalimat penjelasan, atau hasil diskusi dengan teman." },
        { style: "kinestetik", text: "Pengalaman saat mengerjakan soal, eksperimen, atau gerakan praktik." },
      ],
    },
    {
      text: "Untuk tugas kelompok, peran mana yang biasanya paling nyaman kamu ambil?",
      options: [
        { style: "visual", text: "Merapikan desain slide presentasi, grafik, atau tata letak laporan." },
        { style: "auditori", text: "Menjadi presenter atau moderator yang menjelaskan ide ke audiens." },
        { style: "kinestetik", text: "Membuat prototipe, demo langsung, atau menyusun bagian praktik." },
      ],
    },
    {
      text: "Saat istirahat sebentar di sela belajar, kegiatan mana yang paling cepat bikin otak segar lagi?",
      options: [
        { style: "visual", text: "Melihat pemandangan sekitar atau gambar inspiratif yang tenang." },
        { style: "auditori", text: "Mendengarkan lagu favorit, podcast singkat, atau ngobrol sebentar." },
        { style: "kinestetik", text: "Peregangan, jalan kaki sebentar, atau bergerak dari kursi." },
      ],
    },
  ];

  // Metadata tiap gaya belajar untuk tampilan hasil, tema warna, dan tips.
  const STYLE_INFO = {
    visual: {
      label: "Visual",
      description:
        "Kamu lebih mudah menangkap informasi lewat gambar, warna, tata letak, dan hubungan antar konsep yang terlihat jelas.",
      tips: [
        "Ubah catatan panjang jadi mind map, diagram alur, atau tabel perbandingan.",
        "Gunakan stabilo dengan kode warna konsisten untuk membedakan konsep utama dan contoh.",
        "Tempelkan ringkasan singkat di dekat meja belajar supaya mudah diingat sekilas.",
      ],
    },
    auditori: {
      label: "Auditori",
      description:
        "Kamu paling cepat menyerap materi lewat suara, diskusi, penjelasan lisan, dan ritme kalimat yang jelas.",
      tips: [
        "Coba jelaskan ulang materi dengan suaramu sendiri seolah sedang mengajari teman.",
        "Rekam rangkuman singkat di HP lalu dengarkan kembali saat santai atau di perjalanan.",
        "Belajar bareng lewat diskusi tanya-jawab agar konsep menempel lebih kuat.",
      ],
    },
    kinestetik: {
      label: "Kinestetik",
      description:
        "Kamu belajar paling efektif saat aktif mencoba, mempraktikkan langsung, dan merasakan pengalaman nyata.",
      tips: [
        "Bagi waktu belajar jadi sesi pendek (misalnya 25 menit) dengan jeda gerak ringan.",
        "Perbanyak latihan soal, simulasi, atau proyek mini daripada hanya membaca teori.",
        "Pakai flashcard fisik atau alat bantu yang bisa dipegang dan disusun ulang.",
      ],
    },
  };

  // Tips gabungan ketika dua gaya belajar punya skor tertinggi yang sama (imbang).
  const MIXED_TIPS = {
    "visual+auditori": [
      "Tonton video pembelajaran yang punya animasi rapi sekaligus penjelasan suara yang jelas.",
      "Buat mind map berwarna, lalu jelaskan alurnya dengan suara keras seperti presentasi mini.",
      "Diskusikan catatan bergambar bareng teman supaya mata dan telinga ikut aktif.",
    ],
    "visual+kinestetik": [
      "Susun flashcard berwarna atau sticky notes di meja lalu kelompokkan sesuai topik.",
      "Gambar ulang skema atau alur materi dengan tangan sendiri sambil mengerjakan contoh soal.",
      "Gunakan simulasi interaktif atau praktikum yang hasilnya bisa langsung kamu amati.",
    ],
    "auditori+kinestetik": [
      "Belajar sambil jalan santai di ruangan dan ulangi poin penting dengan suaramu sendiri.",
      "Ikuti sesi belajar kelompok dengan simulasi tanya-jawab atau praktik langsung.",
      "Jelaskan langkah pengerjaan soal sambil langsung menulis atau mempraktikkan tiap tahapnya.",
    ],
  };

  const MIXED_FALLBACK_TIPS = [
    "Gabungkan rangkuman visual singkat dengan penjelasan lisan menggunakan bahasamu sendiri.",
    "Selingi membaca materi dengan latihan soal atau simulasi supaya lebih cepat menempel.",
    "Pilih teknik belajar yang paling cocok dengan jenis pelajaran yang sedang kamu hadapi.",
  ];

  // Palet confetti per tema hasil (selaras dengan tema buku catatan /landing/).
  const CONFETTI_PALETTES = {
    visual: ["#2563eb", "#60a5fa", "#d9e7ff", "#181822", "#ea580c"],
    auditori: ["#7c3aed", "#a78bfa", "#ece2ff", "#181822", "#2563eb"],
    kinestetik: ["#ea580c", "#fb923c", "#ffe0cc", "#181822", "#7c3aed"],
    mixed: ["#2563eb", "#7c3aed", "#ea580c", "#181822", "#d9e7ff"],
  };

  const STYLE_ORDER = ["visual", "auditori", "kinestetik"];
  const TOTAL_QUESTIONS = QUESTIONS.length;
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const SVG_NS = "http://www.w3.org/2000/svg";

  // Cek preferensi pengurangan gerak dari sistem pengguna.
  const reducedMotionQuery =
    typeof window.matchMedia === "function"
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : { matches: false };

  function prefersReducedMotion() {
    return Boolean(reducedMotionQuery && reducedMotionQuery.matches);
  }

  // State aplikasi hanya disimpan sementara di memori.
  const state = {
    currentView: "intro",
    currentIndex: 0,
    answers: new Array(TOTAL_QUESTIONS).fill(null),
    userName: "",
    lastResultSummary: "",
    analyzeTimer: null,
    confettiFrame: null,
  };

  // Referensi elemen DOM.
  const views = {
    intro: document.getElementById("view-intro"),
    quiz: document.getElementById("view-quiz"),
    form: document.getElementById("view-form"),
    analyzing: document.getElementById("view-analyzing"),
    result: document.getElementById("view-result"),
  };

  const btnStart = document.getElementById("btn-start");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnFormBack = document.getElementById("btn-form-back");
  const btnShowResult = document.getElementById("btn-show-result");
  const btnCopy = document.getElementById("btn-copy");
  const btnCopyLabel = document.getElementById("btn-copy-label");
  const copyFeedback = document.getElementById("copy-feedback");
  const btnRestart = document.getElementById("btn-restart");

  const progressLabel = document.getElementById("progress-label");
  const progressPercent = document.getElementById("progress-percent");
  const progressContainer = document.getElementById("progress-bar-container");
  const progressFill = document.getElementById("progress-fill");
  const liveStyleHint = document.getElementById("live-style-hint");
  const questionStage = document.getElementById("question-stage");
  const questionText = document.getElementById("question-text");
  const optionsList = document.getElementById("options-list");

  const userForm = document.getElementById("user-form");
  const inputName = document.getElementById("input-name");
  const inputEmail = document.getElementById("input-email");
  const errorName = document.getElementById("error-name");
  const errorEmail = document.getElementById("error-email");

  const resultIconBadge = document.getElementById("result-icon-badge");
  const resultGreeting = document.getElementById("result-greeting");
  const dominantBanner = document.getElementById("dominant-banner");
  const dominantStyleEl = document.getElementById("dominant-style");
  const dominantDescEl = document.getElementById("dominant-desc");
  const scoreBars = document.getElementById("score-bars");
  const tipsList = document.getElementById("tips-list");
  const confettiCanvas = document.getElementById("confetti-canvas");

  // Buat ikon SVG inline tanpa innerHTML (aman dan bebas library).
  function createStyleIcon(style, size = 22) {
    const svg = document.createElementNS
      ? document.createElementNS(SVG_NS, "svg")
      : document.createElement("svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", String(size));
    svg.setAttribute("height", String(size));
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.1");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    svg.setAttribute("aria-hidden", "true");

    const addEl = (tag, attrs) => {
      const el = document.createElementNS
        ? document.createElementNS(SVG_NS, tag)
        : document.createElement(tag);
      Object.entries(attrs).forEach(([key, val]) => el.setAttribute(key, String(val)));
      svg.append(el);
    };

    if (style === "visual") {
      addEl("path", { d: "M2 12s3.8-6.5 10-6.5S22 12 22 12s-3.8 6.5-10 6.5S2 12 2 12Z" });
      addEl("circle", { cx: 12, cy: 12, r: 3 });
    } else if (style === "auditori") {
      addEl("path", { d: "M3 12v0" });
      addEl("path", { d: "M7 8v8" });
      addEl("path", { d: "M11 4v16" });
      addEl("path", { d: "M15 7v10" });
      addEl("path", { d: "M19 10v4" });
    } else if (style === "kinestetik") {
      addEl("path", { d: "M18 11V6a2 2 0 0 0-4 0v4" });
      addEl("path", { d: "M14 10V4a2 2 0 0 0-4 0v6" });
      addEl("path", { d: "M10 10.5V6a2 2 0 0 0-4 0v8" });
      addEl("path", {
        d: "M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15",
      });
    } else {
      // Ikon bintang/gabungan untuk hasil campuran (imbang)
      addEl("path", {
        d: "m12 3 2.6 5.6 6.2.8-4.5 4.3 1.1 6.1L12 16.9 6.6 19.8l1.1-6.1-4.5-4.3 6.2-.8Z",
      });
    }

    return svg;
  }

  // Format angka persentase dengan koma desimal Indonesia (contoh: 37,5%).
  function formatPercent(value) {
    const rounded = Math.round(value * 10) / 10;
    return `${String(rounded).replace(".", ",")}%`;
  }

  function setPageTheme(theme) {
    if (document.body && typeof document.body.setAttribute === "function") {
      document.body.setAttribute("data-theme", theme);
    }
  }

  // Perbarui warna aksen halaman selama kuis mengikuti gaya yang paling sering dipilih.
  function updateLiveQuizTheme() {
    const answered = state.answers.filter(Boolean);
    if (answered.length === 0) {
      setPageTheme("neutral");
      liveStyleHint.textContent = "Pilih jawaban yang paling menggambarkan dirimu";
      return;
    }

    const { topStyles } = calculateScores(state.answers);
    if (topStyles.length === 1) {
      const leading = topStyles[0];
      setPageTheme(leading);
      liveStyleHint.textContent = `Sejauh ini paling condong ke: ${STYLE_INFO[leading].label}`;
    } else {
      setPageTheme("mixed");
      const names = topStyles.map((s) => STYLE_INFO[s].label).join(" & ");
      liveStyleHint.textContent = `Sejauh ini imbang antara: ${names}`;
    }
  }

  // Berpindah tampilan antar layar dan fokus ke judul layar untuk aksesibilitas.
  function showView(viewKey) {
    state.currentView = viewKey;
    Object.entries(views).forEach(([key, section]) => {
      section.hidden = key !== viewKey;
    });

    const heading = views[viewKey].querySelector("h1, h2, legend");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      heading.focus({ preventScroll: true });
    }
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }

  // Trigger animasi geser halus antar pertanyaan.
  function triggerSlideAnimation(direction) {
    if (!questionStage || prefersReducedMotion()) return;
    questionStage.classList.remove("slide-in-next", "slide-in-prev");
    void questionStage.offsetWidth; // reset animasi CSS secara ringan
    questionStage.classList.add(direction === "prev" ? "slide-in-prev" : "slide-in-next");
  }

  // Render satu pertanyaan aktif beserta progres, ikon SVG, dan 3 pilihan kartu besar.
  function renderQuestion(direction = "next") {
    const index = state.currentIndex;
    const question = QUESTIONS[index];
    const selectedStyle = state.answers[index];
    const stepNumber = index + 1;
    const ratio = stepNumber / TOTAL_QUESTIONS;
    const percent = ratio * 100;

    progressLabel.textContent = `Pertanyaan ${stepNumber} dari ${TOTAL_QUESTIONS}`;
    progressPercent.textContent = formatPercent(percent);
    progressContainer.setAttribute("aria-valuenow", String(stepNumber));
    progressFill.style.transform = `scaleX(${ratio})`;

    questionText.textContent = question.text;
    optionsList.replaceChildren();

    question.options.forEach((option, optionIdx) => {
      const optionId = `q${index}-opt${optionIdx}`;
      const label = document.createElement("label");
      label.className = "option-item";
      label.htmlFor = optionId;
      label.setAttribute("data-style", option.style);

      const input = document.createElement("input");
      input.type = "radio";
      input.id = optionId;
      input.name = `question-${index}`;
      input.value = option.style;
      input.className = "option-input";
      input.checked = selectedStyle === option.style;

      if (input.checked) {
        label.classList.add("is-selected");
      }

      const iconWrap = document.createElement("span");
      iconWrap.className = "option-icon-wrap";
      iconWrap.setAttribute("aria-hidden", "true");
      iconWrap.append(createStyleIcon(option.style, 21));

      const body = document.createElement("span");
      body.className = "option-body";
      const textEl = document.createElement("span");
      textEl.className = "option-text";
      textEl.textContent = option.text;
      body.append(textEl);

      const keyHint = document.createElement("span");
      keyHint.className = "option-key";
      keyHint.setAttribute("aria-hidden", "true");
      keyHint.textContent = String(optionIdx + 1);

      input.addEventListener("change", () => {
        state.answers[index] = option.style;
        updateSelectionHighlight();
        updateLiveQuizTheme();
        btnNext.disabled = false;
      });

      label.append(input, iconWrap, body, keyHint);
      optionsList.append(label);
    });

    btnNext.disabled = selectedStyle === null;
    btnNext.textContent = index === TOTAL_QUESTIONS - 1 ? "Lanjut" : "Berikutnya";
    updateLiveQuizTheme();
    triggerSlideAnimation(direction);
  }

  function updateSelectionHighlight() {
    const labels = optionsList.querySelectorAll(".option-item");
    labels.forEach((label) => {
      const radio = label.querySelector("input[type='radio']");
      label.classList.toggle("is-selected", Boolean(radio && radio.checked));
    });
  }

  // Hitung skor mentah dan persentase tiap gaya belajar dari array jawaban.
  function calculateScores(answers) {
    const counts = { visual: 0, auditori: 0, kinestetik: 0 };

    answers.forEach((style) => {
      if (style && Object.prototype.hasOwnProperty.call(counts, style)) {
        counts[style] += 1;
      }
    });

    const total = answers.filter(Boolean).length || TOTAL_QUESTIONS;
    const percentages = {
      visual: (counts.visual / total) * 100,
      auditori: (counts.auditori / total) * 100,
      kinestetik: (counts.kinestetik / total) * 100,
    };

    const maxCount = Math.max(counts.visual, counts.auditori, counts.kinestetik);
    const topStyles = STYLE_ORDER.filter((style) => counts[style] === maxCount);

    return { counts, percentages, topStyles };
  }

  // Perbarui status tombol submit formulir saat kedua field sudah valid.
  function updateFormReadyState() {
    const nameOk = inputName.value.trim().length > 0;
    const emailOk = EMAIL_REGEX.test(inputEmail.value.trim());
    btnShowResult.setAttribute("data-ready", String(nameOk && emailOk));
  }

  // Validasi nama dan email secara ramah.
  function validateField(field) {
    if (field === "name") {
      const value = inputName.value.trim();
      if (!value) {
        errorName.textContent = "Yuk isi nama panggilanmu dulu.";
        inputName.setAttribute("aria-invalid", "true");
        return false;
      }
      errorName.textContent = "";
      inputName.setAttribute("aria-invalid", "false");
      return true;
    }

    const emailValue = inputEmail.value.trim();
    if (!emailValue) {
      errorEmail.textContent = "Alamat emailnya belum diisi nih.";
      inputEmail.setAttribute("aria-invalid", "true");
      return false;
    }
    if (!EMAIL_REGEX.test(emailValue)) {
      errorEmail.textContent = "Format email belum pas. Contoh: dinda@contoh.com";
      inputEmail.setAttribute("aria-invalid", "true");
      return false;
    }
    errorEmail.textContent = "";
    inputEmail.setAttribute("aria-invalid", "false");
    return true;
  }

  function validateForm() {
    const nameValid = validateField("name");
    const emailValid = validateField("email");
    updateFormReadyState();

    if (!nameValid) {
      inputName.focus();
      return false;
    }
    if (!emailValid) {
      inputEmail.focus();
      return false;
    }

    state.userName = inputName.value.trim();
    return true;
  }

  // Animasi count-up angka persentase dari 0 ke nilai akhir.
  function animateCountUp(el, targetValue, duration = 780) {
    if (prefersReducedMotion() || typeof requestAnimationFrame !== "function") {
      el.textContent = formatPercent(targetValue);
      return;
    }

    const startTime = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = formatPercent(targetValue * eased);
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = formatPercent(targetValue);
      }
    };
    requestAnimationFrame(tick);
  }

  // Efek confetti ringan menggunakan <canvas> buatan sendiri (sekali saja).
  function launchConfetti(theme) {
    if (
      prefersReducedMotion() ||
      !confettiCanvas ||
      typeof confettiCanvas.getContext !== "function" ||
      typeof requestAnimationFrame !== "function"
    ) {
      return;
    }

    stopConfetti();
    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    const width = (confettiCanvas.width = window.innerWidth || 360);
    const height = (confettiCanvas.height = window.innerHeight || 640);
    const colors = CONFETTI_PALETTES[theme] || CONFETTI_PALETTES.mixed;
    const count = 64;

    const pieces = Array.from({ length: count }, () => ({
      x: width * 0.5 + (Math.random() - 0.5) * Math.min(width * 0.55, 280),
      y: height * 0.25 + (Math.random() - 0.5) * 40,
      vx: (Math.random() - 0.5) * 7,
      vy: -(Math.random() * 6 + 3),
      size: Math.random() * 7 + 5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.22,
      gravity: 0.16 + Math.random() * 0.08,
      alpha: 1,
    }));

    const startTime = Date.now();
    const duration = 2200;

    const draw = () => {
      const elapsed = Date.now() - startTime;
      ctx.clearRect(0, 0, width, height);

      let active = 0;
      pieces.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.vr;
        if (elapsed > duration * 0.55) {
          p.alpha = Math.max(0, 1 - (elapsed - duration * 0.55) / (duration * 0.45));
        }

        if (p.alpha > 0.02 && p.y < height + 30) {
          active += 1;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
          ctx.restore();
        }
      });

      if (active > 0 && elapsed < duration) {
        state.confettiFrame = requestAnimationFrame(draw);
      } else {
        ctx.clearRect(0, 0, width, height);
        state.confettiFrame = null;
      }
    };

    state.confettiFrame = requestAnimationFrame(draw);
  }

  function stopConfetti() {
    if (state.confettiFrame && typeof cancelAnimationFrame === "function") {
      cancelAnimationFrame(state.confettiFrame);
      state.confettiFrame = null;
    }
    if (confettiCanvas && typeof confettiCanvas.getContext === "function") {
      const ctx = confettiCanvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, confettiCanvas.width || 0, confettiCanvas.height || 0);
      }
    }
  }

  // Render halaman hasil secara aman menggunakan textContent (tanpa innerHTML).
  function renderResult() {
    const { percentages, topStyles } = calculateScores(state.answers);
    const isSingle = topStyles.length === 1;
    const theme = isSingle ? topStyles[0] : "mixed";

    setPageTheme(theme);
    resultIconBadge.replaceChildren(createStyleIcon(theme, 34));
    resultGreeting.textContent = `Halo, ${state.userName}! Ini hasil kuis kamu`;

    let styleTitle = "";
    let tips = [];

    if (isSingle) {
      const winner = topStyles[0];
      const info = STYLE_INFO[winner];
      styleTitle = info.label;
      dominantBanner.setAttribute("data-theme", winner);
      dominantStyleEl.textContent = info.label;
      dominantDescEl.textContent = info.description;
      tips = info.tips;
    } else {
      const labelNames = topStyles.map((style) => STYLE_INFO[style].label);
      styleTitle = `Campuran (${labelNames.join(" & ")})`;
      dominantBanner.setAttribute("data-theme", "mixed");
      dominantStyleEl.textContent = styleTitle;
      dominantDescEl.textContent = `Skor kamu imbang di ${labelNames.join(" dan ")}. Itu artinya kamu fleksibel memadukan lebih dari satu cara belajar.`;

      const pairKey = topStyles.join("+");
      tips = MIXED_TIPS[pairKey] || MIXED_FALLBACK_TIPS;
    }

    // Urutkan bar persentase dari yang tertinggi.
    const sortedStyles = [...STYLE_ORDER].sort((a, b) => percentages[b] - percentages[a]);
    scoreBars.replaceChildren();

    const barEls = [];
    sortedStyles.forEach((style) => {
      const row = document.createElement("div");
      row.className = "score-row";

      const header = document.createElement("div");
      header.className = "score-row-header";

      const nameWrap = document.createElement("span");
      nameWrap.className = "score-name-wrap";

      const nameIcon = document.createElement("span");
      nameIcon.className = "score-name-icon";
      nameIcon.setAttribute("data-style", style);
      nameIcon.append(createStyleIcon(style, 18));

      const nameEl = document.createElement("span");
      nameEl.className = "score-name";
      nameEl.textContent = STYLE_INFO[style].label;

      nameWrap.append(nameIcon, nameEl);

      const valueEl = document.createElement("span");
      valueEl.className = "score-value";
      valueEl.textContent = formatPercent(prefersReducedMotion() ? percentages[style] : 0);

      header.append(nameWrap, valueEl);

      const track = document.createElement("div");
      track.className = "score-track";

      const bar = document.createElement("div");
      bar.className = `score-bar score-bar-${style}`;
      bar.setAttribute("aria-hidden", "true");
      bar.style.transform = prefersReducedMotion()
        ? `scaleX(${percentages[style] / 100})`
        : "scaleX(0)";

      track.append(bar);
      row.append(header, track);
      scoreBars.append(row);

      barEls.push({ bar, valueEl, target: percentages[style] });
    });

    // Trigger animasi pengisian bar + count-up angka.
    if (!prefersReducedMotion() && typeof requestAnimationFrame === "function") {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          barEls.forEach(({ bar, valueEl, target }) => {
            bar.style.transform = `scaleX(${target / 100})`;
            animateCountUp(valueEl, target, 820);
          });
        });
      });
    }

    // 3 tips tampil sebagai kartu berurutan.
    tipsList.replaceChildren();
    tips.slice(0, 3).forEach((tipText, idx) => {
      const li = document.createElement("li");
      li.className = "tip-card";

      const num = document.createElement("span");
      num.className = "tip-number";
      num.setAttribute("aria-hidden", "true");
      num.textContent = String(idx + 1);

      const text = document.createElement("span");
      text.textContent = tipText;

      li.append(num, text);
      tipsList.append(li);
    });

    // Siapkan teks ringkasan untuk tombol "Salin hasilku".
    state.lastResultSummary = [
      `Hasil BelajarPas - Kuis Gaya Belajar`,
      `Nama: ${state.userName}`,
      `Gaya dominan: ${styleTitle}`,
      `Visual: ${formatPercent(percentages.visual)} | Auditori: ${formatPercent(percentages.auditori)} | Kinestetik: ${formatPercent(percentages.kinestetik)}`,
      `Tips belajar:`,
      ...tips.slice(0, 3).map((t, i) => `${i + 1}. ${t}`),
    ].join("\n");

    btnCopy.setAttribute("data-copied", "false");
    btnCopyLabel.textContent = "Salin hasilku";
    copyFeedback.textContent = "";

    launchConfetti(theme);
  }

  // Salin ringkasan hasil ke clipboard dengan fallback aman.
  async function copyResultSummary() {
    if (!state.lastResultSummary) return;

    let copied = false;
    if (navigator && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      try {
        await navigator.clipboard.writeText(state.lastResultSummary);
        copied = true;
      } catch {
        copied = false;
      }
    }

    if (!copied && typeof document.execCommand === "function") {
      const temp = document.createElement("textarea");
      temp.value = state.lastResultSummary;
      temp.setAttribute("readonly", "");
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.append(temp);
      temp.select();
      try {
        copied = document.execCommand("copy");
      } catch {
        copied = false;
      }
      temp.remove();
    }

    if (copied) {
      btnCopy.setAttribute("data-copied", "true");
      btnCopyLabel.textContent = "Tersalin!";
      copyFeedback.textContent = "Ringkasan hasilmu sudah disalin ke clipboard.";
    } else {
      copyFeedback.textContent = "Gagal menyalin otomatis. Coba salin teks hasil secara manual ya.";
    }
  }

  function resetQuiz() {
    if (state.analyzeTimer) {
      clearTimeout(state.analyzeTimer);
      state.analyzeTimer = null;
    }
    stopConfetti();

    state.currentIndex = 0;
    state.answers = new Array(TOTAL_QUESTIONS).fill(null);
    state.userName = "";
    state.lastResultSummary = "";

    userForm.reset();
    errorName.textContent = "";
    errorEmail.textContent = "";
    inputName.removeAttribute("aria-invalid");
    inputEmail.removeAttribute("aria-invalid");
    btnShowResult.setAttribute("data-ready", "false");
    btnCopy.setAttribute("data-copied", "false");
    btnCopyLabel.textContent = "Salin hasilku";
    copyFeedback.textContent = "";

    setPageTheme("neutral");
    showView("intro");
  }

  function goToNextQuestion() {
    if (state.answers[state.currentIndex] === null) return;
    if (state.currentIndex === TOTAL_QUESTIONS - 1) {
      showView("form");
      return;
    }
    state.currentIndex += 1;
    renderQuestion("next");
  }

  // Event listeners utama
  btnStart.addEventListener("click", () => {
    state.currentIndex = 0;
    renderQuestion("next");
    showView("quiz");
  });

  btnPrev.addEventListener("click", () => {
    if (state.currentIndex === 0) {
      setPageTheme("neutral");
      showView("intro");
      return;
    }
    state.currentIndex -= 1;
    renderQuestion("prev");
  });

  btnNext.addEventListener("click", goToNextQuestion);

  btnFormBack.addEventListener("click", () => {
    state.currentIndex = TOTAL_QUESTIONS - 1;
    renderQuestion("prev");
    showView("quiz");
  });

  // Validasi langsung saat mengetik & status tombol submit
  inputName.addEventListener("input", () => {
    if (inputName.value.trim()) {
      errorName.textContent = "";
      inputName.setAttribute("aria-invalid", "false");
    }
    updateFormReadyState();
  });

  inputEmail.addEventListener("input", () => {
    if (EMAIL_REGEX.test(inputEmail.value.trim())) {
      errorEmail.textContent = "";
      inputEmail.setAttribute("aria-invalid", "false");
    }
    updateFormReadyState();
  });

  inputName.addEventListener("blur", () => {
    if (inputName.value.length > 0) validateField("name");
    updateFormReadyState();
  });

  inputEmail.addEventListener("blur", () => {
    if (inputEmail.value.length > 0) validateField("email");
    updateFormReadyState();
  });

  userForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!validateForm()) return;

    if (prefersReducedMotion()) {
      renderResult();
      showView("result");
      return;
    }

    // Animasi pembuka "Menganalisis jawabanmu…" sekitar 1 detik
    showView("analyzing");
    state.analyzeTimer = setTimeout(() => {
      state.analyzeTimer = null;
      renderResult();
      showView("result");
    }, 1000);
  });

  btnCopy.addEventListener("click", () => {
    copyResultSummary();
  });

  btnRestart.addEventListener("click", resetQuiz);

  // Dukungan keyboard di layar kuis: 1, 2, 3 memilih jawaban; Enter lanjut.
  document.addEventListener("keydown", (event) => {
    if (state.currentView !== "quiz") return;

    const tag = event.target && event.target.tagName ? event.target.tagName.toUpperCase() : "";
    if (event.key === "1" || event.key === "2" || event.key === "3") {
      const optionIdx = Number(event.key) - 1;
      const labels = optionsList.querySelectorAll(".option-item");
      const targetLabel = labels[optionIdx];
      if (!targetLabel) return;
      const radio = targetLabel.querySelector("input[type='radio']");
      if (!radio) return;

      radio.checked = true;
      state.answers[state.currentIndex] = radio.value;
      updateSelectionHighlight();
      updateLiveQuizTheme();
      btnNext.disabled = false;
      radio.focus();
      event.preventDefault();
    } else if (event.key === "Enter" && tag !== "BUTTON") {
      if (state.answers[state.currentIndex] !== null) {
        event.preventDefault();
        goToNextQuestion();
      }
    }
  });
})();
