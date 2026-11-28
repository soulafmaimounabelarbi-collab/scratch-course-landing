/**
 * مدرسة النور - نظام تسجيل الطلاب ودورة سكراتش للأطفال
 * Clean Apple Visual Effect Material (Vibrancy) & Interactive Buttons Engine
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. Initial Student Data Store & Persistence (localStorage)
     -------------------------------------------------------------------------- */
  const STORAGE_KEY = 'al_nour_students_vibrancy_2026';

  const defaultStudents = [
    {
      id: 'std-101',
      name: 'يونس بلحاج',
      gender: 'boy',
      age: 9,
      batch: 'المستكشف المغامر (9 - 10 سنوات)',
      filterCategory: 'explorer',
      timing: 'عطلة السبت (صباحاً: 09:00 - 11:00)',
      parentPhone: '0699 70 22 42',
      registeredDate: '22 أكتوبر 2026',
      status: 'confirmed',
      notes: 'شغوف بألعاب المغامرات الفضائية، لديه تجربة أولية مع الحاسوب.'
    },
    {
      id: 'std-102',
      name: 'مريم بلقاسم',
      gender: 'girl',
      age: 8,
      batch: 'المبرمج الصغير (7 - 8 سنوات)',
      filterCategory: 'junior',
      timing: 'عطلة الجمعة (صباحاً: 09:00 - 11:00)',
      parentPhone: '0699 68 66 48',
      registeredDate: '21 أكتوبر 2026',
      status: 'confirmed',
      notes: 'تحب الرسم والقصص الكرتونية المتحركة.'
    },
    {
      id: 'std-103',
      name: 'ريان سليماني',
      gender: 'boy',
      age: 12,
      batch: 'المهندس المبتكر (11 - 12 سنة)',
      filterCategory: 'innovator',
      timing: 'عطلة السبت (مساءً: 14:30 - 16:30)',
      parentPhone: '0550 12 34 56',
      registeredDate: '20 أكتوبر 2026',
      status: 'confirmed',
      notes: 'مهتم بفيزياء الجاذبية وبرمجة الألعاب ثنائية الأبعاد.'
    },
    {
      id: 'std-104',
      name: 'إيناس قادري',
      gender: 'girl',
      age: 10,
      batch: 'المستكشف المغامر (9 - 10 سنوات)',
      filterCategory: 'explorer',
      timing: 'عطلة الجمعة (مساءً: 14:30 - 16:30)',
      parentPhone: '0770 98 76 54',
      registeredDate: '19 أكتوبر 2026',
      status: 'new',
      notes: 'تفضل ألعاب المتاهات وتجميع النقاط والمكافآت.'
    },
    {
      id: 'std-105',
      name: 'أمين زروقي',
      gender: 'boy',
      age: 14,
      batch: 'النخبة المتقدمة (13 - 14 سنة)',
      filterCategory: 'elite',
      timing: 'وسط الأسبوع (مسائي: 17:00 - 19:00)',
      parentPhone: '0661 22 44 66',
      registeredDate: '18 أكتوبر 2026',
      status: 'confirmed',
      notes: 'يستعد للانتقال إلى لغة Python وهندسة الخوارزميات.'
    },
    {
      id: 'std-106',
      name: 'سارة حداد',
      gender: 'girl',
      age: 7,
      batch: 'المبرمج الصغير (7 - 8 سنوات)',
      filterCategory: 'junior',
      timing: 'عطلة الجمعة (صباحاً: 09:00 - 11:00)',
      parentPhone: '0560 33 55 77',
      registeredDate: '17 أكتوبر 2026',
      status: 'confirmed',
      notes: 'مبتدئة ومتحمسة لبدء تحريك شخصيات الحيوانات.'
    }
  ];

  // Load from localStorage or initialize with defaults
  let studentsData = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    studentsData = saved ? JSON.parse(saved) : defaultStudents;
  } catch {
    studentsData = defaultStudents;
  }

  function saveStudents() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(studentsData));
    } catch {
      // localStorage fallback
    }
    updateCounters();
  }

  function getBatchDetails(age) {
    const ageNum = parseInt(age, 10);
    if (ageNum <= 8) {
      return { batch: 'المبرمج الصغير (7 - 8 سنوات)', filterCategory: 'junior' };
    } else if (ageNum <= 10) {
      return { batch: 'المستكشف المغامر (9 - 10 سنوات)', filterCategory: 'explorer' };
    } else if (ageNum <= 12) {
      return { batch: 'المهندس المبتكر (11 - 12 سنة)', filterCategory: 'innovator' };
    } else {
      return { batch: 'النخبة المتقدمة (13 - 14 سنة)', filterCategory: 'elite' };
    }
  }

  /* --------------------------------------------------------------------------
     2. Render Students in the Scroll View
     -------------------------------------------------------------------------- */
  const studentsScrollTrack = document.getElementById('studentsScrollTrack');
  const activeStudentsBadge = document.getElementById('activeStudentsBadge');
  const navStudentsCountPill = document.getElementById('navStudentsCountPill');
  const statsTotalStudentsCount = document.getElementById('statsTotalStudentsCount');

  let activeFilter = 'all';

  function updateCounters() {
    const count = studentsData.length;
    if (activeStudentsBadge) activeStudentsBadge.textContent = `${count} تلميذ`;
    if (navStudentsCountPill) navStudentsCountPill.textContent = `${count}`;
    if (statsTotalStudentsCount) statsTotalStudentsCount.textContent = `+${500 + count}`;
  }

  function renderStudents(filter = activeFilter) {
    if (!studentsScrollTrack) return;
    activeFilter = filter;

    const filtered = filter === 'all' 
      ? studentsData 
      : studentsData.filter(s => s.filterCategory === filter);

    studentsScrollTrack.innerHTML = '';

    if (filtered.length === 0) {
      studentsScrollTrack.innerHTML = `
        <div style="flex: 1; padding: 40px; text-align: center; color: var(--text-muted); background: var(--vibrancy-bg-card); border-radius: var(--radius-lg); border: 1px solid var(--vibrancy-border);">
          <span style="font-size: 2.2rem; display: block; margin-bottom: 8px;">📋</span>
          <strong style="color: var(--text-main); font-size: 1.1rem;">لا توجد تسجيلات في هذا الفوج حالياً</strong>
          <p style="font-size: 0.9rem; margin-top: 4px;">كن أول من يسجل في هذا الفوج عبر زر التسجيل أعلاه!</p>
        </div>
      `;
      return;
    }

    filtered.forEach(student => {
      const card = document.createElement('div');
      card.className = 'student-vibrancy-card';
      card.setAttribute('data-id', student.id);

      const avatarEmoji = student.gender === 'girl' ? '👧' : '👦';
      const avatarClass = student.gender === 'girl' ? 'student-avatar-girl' : 'student-avatar-boy';
      const statusLabel = student.status === 'confirmed' ? 'مؤكد ✓' : 'جديد ✨';
      const statusClass = student.status === 'confirmed' ? 'status-confirmed' : 'status-new';

      card.innerHTML = `
        <div>
          <div class="student-card-top">
            <div class="student-avatar-box ${avatarClass}">
              <span>${avatarEmoji}</span>
            </div>
            <span class="student-status-badge ${statusClass}">${statusLabel}</span>
          </div>

          <div class="student-info-main">
            <h3 class="student-full-name">${student.name}</h3>
            <span class="student-batch-pill">${student.batch}</span>
          </div>

          <ul class="student-meta-list">
            <li>
              <span class="meta-label">السن:</span>
              <strong>${student.age} سنوات</strong>
            </li>
            <li>
              <span class="meta-label">الفترة:</span>
              <strong style="font-size: 0.82rem;">${student.timing}</strong>
            </li>
            <li>
              <span class="meta-label">هاتف الولي:</span>
              <strong style="direction: ltr;">${student.parentPhone}</strong>
            </li>
          </ul>
        </div>

        <div class="student-card-actions">
          <button type="button" class="btn-card-details" data-action="view-details" data-id="${student.id}">
            <span>عرض البطاقة الكاملة 📋</span>
          </button>
          <button type="button" class="btn-card-whatsapp" data-action="whatsapp" data-id="${student.id}" title="محادثة واتساب الولي">
            💬
          </button>
          <button type="button" class="btn-card-delete" data-action="delete" data-id="${student.id}" title="حذف من السجل">
            🗑️
          </button>
        </div>
      `;

      studentsScrollTrack.appendChild(card);
    });

    // Attach event listeners to all buttons inside cards
    studentsScrollTrack.querySelectorAll('button[data-action]').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const action = btn.getAttribute('data-action');
        const id = btn.getAttribute('data-id');
        handleCardAction(action, id);
      });
    });

    updateCounters();
  }

  function handleCardAction(action, id) {
    const student = studentsData.find(s => s.id === id);
    if (!student) return;

    if (action === 'view-details') {
      openStudentDetailsLightbox(student);
    } else if (action === 'whatsapp') {
      const cleanPhone = student.parentPhone.replace(/[\s-]/g, '');
      const msg = encodeURIComponent(`مرحباً ولي أمر التلميذ ${student.name} 🌟\nنتواصل معكم من إدارة مدرسة النور بخصوص تسجيله في دورة سكراتش (${student.batch}).`);
      window.open(`https://wa.me/${cleanPhone.startsWith('0') ? '213' + cleanPhone.slice(1) : cleanPhone}?text=${msg}`, '_blank');
    } else if (action === 'delete') {
      if (confirm(`هل أنت متأكد من حذف التلميذ "${student.name}" من سجل الطلاب؟`)) {
        studentsData = studentsData.filter(s => s.id !== id);
        saveStudents();
        renderStudents();
      }
    }
  }

  /* --------------------------------------------------------------------------
     3. Scroll View Navigation (Arrow Left & Right Buttons)
     -------------------------------------------------------------------------- */
  const scrollStudentsRight = document.getElementById('scrollStudentsRight');
  const scrollStudentsLeft = document.getElementById('scrollStudentsLeft');

  if (scrollStudentsRight && studentsScrollTrack) {
    scrollStudentsRight.addEventListener('click', () => {
      // In RTL, scrolling right goes backwards (or positive depending on browser)
      studentsScrollTrack.scrollBy({ left: 360, behavior: 'smooth' });
    });
  }

  if (scrollStudentsLeft && studentsScrollTrack) {
    scrollStudentsLeft.addEventListener('click', () => {
      studentsScrollTrack.scrollBy({ left: -360, behavior: 'smooth' });
    });
  }

  // Filter Buttons in Section Toolbar
  const studentsFilterGroup = document.getElementById('studentsFilterGroup');
  if (studentsFilterGroup) {
    const filterBtns = studentsFilterGroup.querySelectorAll('.filter-badge-btn');
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterVal = btn.getAttribute('data-filter') || 'all';
        renderStudents(filterVal);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. LIGHTBOX 1: Student Registration Lightbox (Apple Vibrancy)
     -------------------------------------------------------------------------- */
  const studentRegLightbox = document.getElementById('studentRegLightbox');
  const closeRegLightboxBtn = document.getElementById('closeRegLightboxBtn');
  const modalStudentRegForm = document.getElementById('modalStudentRegForm');
  const modalSuccessView = document.getElementById('modalSuccessView');
  const btnContinueWhatsappSuccess = document.getElementById('btnContinueWhatsappSuccess');

  let currentModalGender = 'boy';
  let lastRegisteredWhatsappUrl = '';

  function openRegLightbox() {
    if (!studentRegLightbox) return;
    studentRegLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Reset Form state
    if (modalStudentRegForm) {
      modalStudentRegForm.style.display = 'block';
      modalStudentRegForm.reset();
    }
    if (modalSuccessView) {
      modalSuccessView.classList.remove('active');
    }

    // Focus first input
    setTimeout(() => {
      document.getElementById('modalStudentName')?.focus();
    }, 200);
  }

  function closeRegLightbox() {
    if (!studentRegLightbox) return;
    studentRegLightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Attach Open Lightbox triggers to all Registration Buttons across the page
  const openRegTriggers = [
    document.getElementById('headerOpenRegModalBtn'),
    document.getElementById('barOpenRegBtn'),
    document.getElementById('heroOpenRegModalBtn'),
    document.getElementById('openRegFromSectionBtn'),
    document.getElementById('mNavAddStudentBtn'),
    document.getElementById('ctaOpenRegModalBtn')
  ];

  openRegTriggers.forEach(btn => {
    btn?.addEventListener('click', openRegLightbox);
  });

  closeRegLightboxBtn?.addEventListener('click', closeRegLightbox);

  // Close when clicking overlay backdrop
  studentRegLightbox?.addEventListener('click', (e) => {
    if (e.target === studentRegLightbox) closeRegLightbox();
  });

  // Gender toggle buttons in Lightbox
  const modalGenderToggleGroup = document.getElementById('modalGenderToggleGroup');
  if (modalGenderToggleGroup) {
    const genderBtns = modalGenderToggleGroup.querySelectorAll('.toggle-choice-btn');
    genderBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        genderBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentModalGender = btn.getAttribute('data-gender') || 'boy';
      });
    });
  }

  // Gender toggle buttons in Hero Hub
  let currentHubGender = 'boy';
  const hubGenderToggleGroup = document.getElementById('hubGenderToggleGroup');
  if (hubGenderToggleGroup) {
    const hBtns = hubGenderToggleGroup.querySelectorAll('.toggle-choice-btn');
    hBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        hBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentHubGender = btn.getAttribute('data-gender') || 'boy';
      });
    });
  }

  // Handle Lightbox Registration Submit
  if (modalStudentRegForm) {
    modalStudentRegForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('modalStudentName')?.value.trim();
      const age = document.getElementById('modalStudentAge')?.value;
      const phone = document.getElementById('modalParentPhone')?.value.trim();
      const timing = document.getElementById('modalSessionTiming')?.value;
      const notes = document.getElementById('modalStudentNotes')?.value.trim() || 'تسجيل مباشر عبر الموقع';

      if (!name || !age || !phone) return;

      const batchInfo = getBatchDetails(age);

      const newStudent = {
        id: 'std-' + Date.now(),
        name: name,
        gender: currentModalGender,
        age: parseInt(age, 10),
        batch: batchInfo.batch,
        filterCategory: batchInfo.filterCategory,
        timing: timing,
        parentPhone: phone,
        registeredDate: new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' }),
        status: 'new',
        notes: notes
      };

      // Add to front of array
      studentsData.unshift(newStudent);
      saveStudents();
      renderStudents('all');

      // Prepare WhatsApp message
      const adminWhatsApp = '213699702242';
      const msg = `مرحباً مدرسة النور 🌟\nأود تأكيد تسجيل تلميذ جديد في دورة سكراتش:\n\n` +
        `👤 الاسم واللقب: ${name}\n` +
        `🎂 السن والفوج: ${age} سنوات - ${batchInfo.batch}\n` +
        `🕒 التوقيت المفضل: ${timing}\n` +
        `📱 هاتف الولي: ${phone}\n` +
        `📝 ملاحظات: ${notes}\n\n` +
        `شكراً لتأكيد المقعد!`;

      lastRegisteredWhatsappUrl = `https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(msg)}`;

      // Switch to success view
      modalStudentRegForm.style.display = 'none';
      if (modalSuccessView) {
        modalSuccessView.classList.add('active');
      }

      // Smooth scroll to students section
      document.getElementById('studentsSection')?.scrollIntoView({ behavior: 'smooth' });
    });
  }

  btnContinueWhatsappSuccess?.addEventListener('click', () => {
    if (lastRegisteredWhatsappUrl) {
      window.open(lastRegisteredWhatsappUrl, '_blank');
    }
    closeRegLightbox();
  });

  // Handle Hero Quick Reg Form Submit
  const heroQuickRegForm = document.getElementById('heroQuickRegForm');
  if (heroQuickRegForm) {
    heroQuickRegForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('hubStudentName')?.value.trim();
      const age = document.getElementById('hubStudentAge')?.value;
      const phone = document.getElementById('hubParentPhone')?.value.trim();
      const timing = document.getElementById('hubSessionTime')?.value;

      if (!name || !age || !phone) return;

      const batchInfo = getBatchDetails(age);

      const newStudent = {
        id: 'std-' + Date.now(),
        name: name,
        gender: currentHubGender,
        age: parseInt(age, 10),
        batch: batchInfo.batch,
        filterCategory: batchInfo.filterCategory,
        timing: timing,
        parentPhone: phone,
        registeredDate: new Date().toLocaleDateString('ar-DZ', { year: 'numeric', month: 'long', day: 'numeric' }),
        status: 'new',
        notes: 'تسجيل سريع من الواجهة الرئيسية'
      };

      studentsData.unshift(newStudent);
      saveStudents();
      renderStudents('all');

      // Scroll to registered students section
      document.getElementById('studentsSection')?.scrollIntoView({ behavior: 'smooth' });

      // Open WhatsApp
      const adminWhatsApp = '213699702242';
      const msg = `مرحباً مدرسة النور 🌟\nتم تسجيل التلميذ: ${name} (${age} سنوات)\nالتوقيت: ${timing}\nالهاتف: ${phone}`;
      window.open(`https://wa.me/${adminWhatsApp}?text=${encodeURIComponent(msg)}`, '_blank');

      heroQuickRegForm.reset();
    });
  }

  /* --------------------------------------------------------------------------
     5. LIGHTBOX 2: Student Full Details Information Card (Apple Vibrancy)
     -------------------------------------------------------------------------- */
  const studentDetailsLightbox = document.getElementById('studentDetailsLightbox');
  const closeDetailsLightboxBtn = document.getElementById('closeDetailsLightboxBtn');
  const btnDetailsCloseCard = document.getElementById('btnDetailsCloseCard');
  const btnDetailsWhatsappContact = document.getElementById('btnDetailsWhatsappContact');

  function openStudentDetailsLightbox(student) {
    if (!studentDetailsLightbox) return;

    document.getElementById('detailsStudentName').textContent = student.name;
    document.getElementById('detailsBatchPill').textContent = student.batch;
    document.getElementById('detailsAgeValue').textContent = `${student.age} سنوات`;
    document.getElementById('detailsGenderValue').textContent = student.gender === 'girl' ? 'أنثى (بنت)' : 'ذكر (ولد)';
    document.getElementById('detailsTimingValue').textContent = student.timing;
    document.getElementById('detailsPhoneValue').textContent = student.parentPhone;
    document.getElementById('detailsDateValue').textContent = student.registeredDate;
    document.getElementById('detailsNotesValue').textContent = student.notes || 'لا توجد ملاحظات';

    const avatarBox = document.getElementById('detailsAvatarBox');
    if (avatarBox) {
      avatarBox.textContent = student.gender === 'girl' ? '👧' : '👦';
      avatarBox.style.background = student.gender === 'girl' 
        ? 'linear-gradient(135deg, #FCE7F3 0%, #FBCFE8 100%)' 
        : 'linear-gradient(135deg, #E0F2FE 0%, #BAE6FD 100%)';
    }

    if (btnDetailsWhatsappContact) {
      btnDetailsWhatsappContact.onclick = () => {
        const cleanPhone = student.parentPhone.replace(/[\s-]/g, '');
        const msg = encodeURIComponent(`مرحباً ولي أمر التلميذ ${student.name} 🌟\nمدرسة النور - متابعة دورة سكراتش.`);
        window.open(`https://wa.me/${cleanPhone.startsWith('0') ? '213' + cleanPhone.slice(1) : cleanPhone}?text=${msg}`, '_blank');
      };
    }

    studentDetailsLightbox.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeStudentDetailsLightbox() {
    if (!studentDetailsLightbox) return;
    studentDetailsLightbox.classList.remove('active');
    document.body.style.overflow = '';
  }

  closeDetailsLightboxBtn?.addEventListener('click', closeStudentDetailsLightbox);
  btnDetailsCloseCard?.addEventListener('click', closeStudentDetailsLightbox);

  studentDetailsLightbox?.addEventListener('click', (e) => {
    if (e.target === studentDetailsLightbox) closeStudentDetailsLightbox();
  });

  // Escape key closes any active lightbox
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeRegLightbox();
      closeStudentDetailsLightbox();
    }
  });

  /* --------------------------------------------------------------------------
     6. Navigation Button Scroll Handlers (No Links)
     -------------------------------------------------------------------------- */
  function smoothScrollTo(id) {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  document.getElementById('brandHomeBtn')?.addEventListener('click', () => smoothScrollTo('heroSection'));
  document.getElementById('btnNavHero')?.addEventListener('click', () => smoothScrollTo('heroSection'));
  document.getElementById('btnNavStudents')?.addEventListener('click', () => smoothScrollTo('studentsSection'));
  document.getElementById('btnNavFeatures')?.addEventListener('click', () => smoothScrollTo('featuresSection'));
  document.getElementById('btnNavPlayground')?.addEventListener('click', () => smoothScrollTo('playgroundSection'));
  document.getElementById('btnNavCurriculum')?.addEventListener('click', () => smoothScrollTo('curriculumSection'));
  document.getElementById('btnNavFaq')?.addEventListener('click', () => smoothScrollTo('faqSection'));
  document.getElementById('heroViewStudentsBtn')?.addEventListener('click', () => smoothScrollTo('studentsSection'));

  // Mobile menu buttons
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');

  mobileMenuBtn?.addEventListener('click', () => {
    mobileNavDrawer?.classList.toggle('active');
  });

  function closeMobileDrawer() {
    mobileNavDrawer?.classList.remove('active');
  }

  document.getElementById('mNavStudentsBtn')?.addEventListener('click', () => { closeMobileDrawer(); smoothScrollTo('studentsSection'); });
  document.getElementById('mNavFeaturesBtn')?.addEventListener('click', () => { closeMobileDrawer(); smoothScrollTo('featuresSection'); });
  document.getElementById('mNavPlaygroundBtn')?.addEventListener('click', () => { closeMobileDrawer(); smoothScrollTo('playgroundSection'); });
  document.getElementById('mNavCurriculumBtn')?.addEventListener('click', () => { closeMobileDrawer(); smoothScrollTo('curriculumSection'); });
  document.getElementById('mNavFaqBtn')?.addEventListener('click', () => { closeMobileDrawer(); smoothScrollTo('faqSection'); });

  // Direct Call & WhatsApp Buttons
  const callButtons = [
    document.getElementById('headerCallBtn'),
    document.getElementById('mDirectCallBtn'),
    document.getElementById('ctaCallBtn'),
    document.getElementById('footerCall1Btn')
  ];
  callButtons.forEach(btn => {
    btn?.addEventListener('click', () => window.location.href = 'tel:0699702242');
  });

  document.getElementById('footerCall2Btn')?.addEventListener('click', () => window.location.href = 'tel:0699686648');

  const waButtons = [
    document.getElementById('mDirectWhatsappBtn'),
    document.getElementById('footerWhatsappBtn'),
    document.getElementById('floatingWhatsappBtn')
  ];
  waButtons.forEach(btn => {
    btn?.addEventListener('click', () => {
      window.open('https://wa.me/213699702242?text=' + encodeURIComponent('مرحباً مدرسة النور، أود الاستفسار عن تسجيل دورة سكراتش للأطفال.'), '_blank');
    });
  });

  /* --------------------------------------------------------------------------
     7. Interactive Scratch Playground
     -------------------------------------------------------------------------- */
  const codeBlocksGroup = document.getElementById('codeBlocksGroup');
  const runSimulationBtn = document.getElementById('runSimulationBtn');
  const resetSimulationBtn = document.getElementById('resetSimulationBtn');
  const scratchCatSprite = document.getElementById('scratchCatSprite');
  const simSpeechBubble = document.getElementById('simSpeechBubble');
  const simScoreCounter = document.getElementById('simScoreCounter');

  let currentSelectedAction = 'jump';
  let simulationScore = 0;

  function playSound(type) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (type === 'meow') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(780, ctx.currentTime + 0.18);
        osc.frequency.exponentialRampToValueAtTime(520, ctx.currentTime + 0.45);
        gain.gain.setValueAtTime(0.25, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.45);
      } else if (type === 'jump') {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(260, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(620, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.25);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.25);
      } else if (type === 'win') {
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'triangle';
          osc.frequency.value = freq;
          const startT = ctx.currentTime + idx * 0.08;
          gain.gain.setValueAtTime(0.18, startT);
          gain.gain.exponentialRampToValueAtTime(0.001, startT + 0.3);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(startT);
          osc.stop(startT + 0.3);
        });
      }
    } catch {
      // Audio context fallback
    }
  }

  if (codeBlocksGroup) {
    const blockButtons = codeBlocksGroup.querySelectorAll('.code-block-item');
    blockButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        blockButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentSelectedAction = btn.getAttribute('data-action') || 'jump';
      });
    });
  }

  if (runSimulationBtn && scratchCatSprite && simSpeechBubble) {
    runSimulationBtn.addEventListener('click', () => {
      scratchCatSprite.classList.remove('action-jump', 'action-spin', 'action-glow');

      switch (currentSelectedAction) {
        case 'jump':
          scratchCatSprite.classList.add('action-jump');
          simSpeechBubble.textContent = '🚀 قفزة عالية في الهواء! يا له من كود رائع!';
          playSound('jump');
          simulationScore += 10;
          break;
        case 'spin':
          scratchCatSprite.classList.add('action-spin');
          simSpeechBubble.textContent = '💃 دوران كامل 360 درجة! حركة رشيقة!';
          playSound('jump');
          simulationScore += 15;
          break;
        case 'meow':
          simSpeechBubble.textContent = '🔊 ميااوو! مرحباً بكم في عالم سكراتش 🐱';
          playSound('meow');
          simulationScore += 5;
          break;
        case 'glow':
          scratchCatSprite.classList.add('action-glow');
          simSpeechBubble.textContent = '✨ توهج لوني مشرق! البرمجة فن وإبداع!';
          playSound('jump');
          simulationScore += 20;
          break;
        case 'win':
          scratchCatSprite.classList.add('action-jump');
          simSpeechBubble.textContent = '🎉 أحسنت! فزت بالمرحلة وأنجزت الكود!';
          playSound('win');
          simulationScore += 50;
          break;
      }

      if (simScoreCounter) simScoreCounter.textContent = simulationScore;

      setTimeout(() => {
        scratchCatSprite.classList.remove('action-jump', 'action-spin', 'action-glow');
      }, 800);
    });
  }

  resetSimulationBtn?.addEventListener('click', () => {
    simulationScore = 0;
    if (simScoreCounter) simScoreCounter.textContent = '0';
    scratchCatSprite?.classList.remove('action-jump', 'action-spin', 'action-glow');
    if (simSpeechBubble) simSpeechBubble.textContent = 'مرحباً بك! انقر على "تشغيل الكود" لتنفيذ الأمر 🐱';
  });

  /* --------------------------------------------------------------------------
     8. Dynamic Age & Curriculum Calculator (Slider)
     -------------------------------------------------------------------------- */
  const ageCalculatorSlider = document.getElementById('ageCalculatorSlider');
  const activeAgeDisplay = document.getElementById('activeAgeDisplay');
  const calcLevelBadge = document.getElementById('calcLevelBadge');
  const calcLevelTitle = document.getElementById('calcLevelTitle');
  const calcLevelDesc = document.getElementById('calcLevelDesc');
  const calcSkillsContainer = document.getElementById('calcSkillsContainer');

  const ageData = {
    junior: {
      badge: 'الفوج: المبرمج الصغير (7 - 8 سنوات)',
      title: 'بناء أساسيات التفكير المنطقي وتحريك الرسوم والشخصيات',
      desc: 'في هذه السن يتعرف الأطفال على أساسيات الكمبيوتر والاتجاهات، ترتيب الأوامر التسلسلية خطوة بخطوة، وصناعة قصص كرتونية قصيرة ورسوم متحركة مرحة تنمي خيالهم دون أي تعقيد.',
      skills: ['التسلسل المنطقي للأوامر', 'تحريك الشخصيات بالاتجاهات', 'رسم الخلفيات وتغيير المظاهر', 'إضافة الأصوات والمؤثرات المرحة']
    },
    explorer: {
      badge: 'الفوج: المستكشف المغامر (9 - 10 سنوات)',
      title: 'صناعة الألعاب التفاعلية والمتاهات ونقاط الفوز',
      desc: 'في هذه المرحلة يركز الأطفال على التحكم الحركي بالكائنات، التعامل مع التصادمات (Collisions)، بناء شاشات احتساب النقاط، وتصميم ألغاز ومتاهات ممتعة مع مؤقتات زمنية.',
      skills: ['ميكانيكا الألعاب والتصادم', 'المتغيرات وشاشات النقاط', 'الشروط المنطقية (إذا / وإلا)', 'ألعاب المتاهات والمطاردة']
    },
    innovator: {
      badge: 'الفوج: المهندس المبتكر (11 - 12 سنة)',
      title: 'برمجة ألعاب المنصات المتقدمة وفيزياء الجاذبية',
      desc: 'ينتقل الطالب إلى مستوى متقدم يشمل محاكاة الجاذبية والسرعة، تصميم مراحل متعددة للعبة (Multi-level Games)، الذكاء البسيط لحركة الأعداء، وتنسيق الأصوات الملحمية.',
      skills: ['محاكاة الجاذبية والقفز الواقعي', 'برمجة مراحل متعددة (Levels)', 'ذكاء الأعداء والعقبات العشوائية', 'هندسة تجربة اللاعب (Game Design)']
    },
    elite: {
      badge: 'الفوج: النخبة المتقدمة (13 - 14 سنة)',
      title: 'الخوارزميات المعقدة والتمهيد للانتقال للغات البرمجة النصية مثل بايثون',
      desc: 'مشاريع هندسية متكاملة تتضمن دوال مخصصة (Custom Blocks / Functions)، معالجة البيانات، وتصميم ألعاب استراتيجية ذكية تهيئ الطالب للاحتراف والتحول إلى بايثون وويب.',
      skills: ['الدوال البرمجية المخصصة (Functions)', 'القوائم ومصفوفات البيانات', 'تصميم ألعاب استراتيجية متقدمة', 'الربط المباشر مع مفاهيم لغة Python']
    }
  };

  function updateAgeLevel(age) {
    if (activeAgeDisplay) activeAgeDisplay.textContent = `${age} سنوات`;

    let data;
    if (age <= 8) data = ageData.junior;
    else if (age <= 10) data = ageData.explorer;
    else if (age <= 12) data = ageData.innovator;
    else data = ageData.elite;

    if (calcLevelBadge) calcLevelBadge.textContent = data.badge;
    if (calcLevelTitle) calcLevelTitle.textContent = data.title;
    if (calcLevelDesc) calcLevelDesc.textContent = data.desc;

    if (calcSkillsContainer) {
      calcSkillsContainer.innerHTML = '';
      data.skills.forEach(skill => {
        const pill = document.createElement('span');
        pill.className = 'skill-pill';
        pill.textContent = skill;
        calcSkillsContainer.appendChild(pill);
      });
    }
  }

  ageCalculatorSlider?.addEventListener('input', (e) => {
    updateAgeLevel(parseInt(e.target.value, 10));
  });

  /* --------------------------------------------------------------------------
     9. FAQ Accordion Logic
     -------------------------------------------------------------------------- */
  const faqItems = document.querySelectorAll('.faq-card-item');
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-question-trigger');
    trigger?.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      faqItems.forEach(other => {
        other.classList.remove('active');
        other.querySelector('.faq-question-trigger')?.setAttribute('aria-expanded', 'false');
      });

      if (!isActive) {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
      }
    });
  });

  // Initial render of the students scroll view
  renderStudents('all');

});
