/* =========================================
   مركز النخبة للعلاج الطبيعي والتجميل
   Unified Data, Safe DOM Checks, Filters & Validation
   ========================================= */

// 1. Unified Data Source (Departments, Services, Doctors)
const DEPARTMENTS = [
  { id: 'physio', name: 'العلاج الطبيعي والتأهيل', icon: '🦴' },
  { id: 'skin', name: 'العناية بالبشرة', icon: '✨' },
  { id: 'laser', name: 'التجميل والليزر', icon: '💎' }
];

const SERVICES = [
  {
    id: 'physio-back',
    dept: 'physio',
    deptName: 'العلاج الطبيعي',
    name: 'تأهيل آلام الظهر والعمود الفقري',
    description: 'جلسات علاج يدوي وتقنيات حديثة لتخفيف الانزلاق الغضروفي وتيبس الرقبة وأسفل الظهر.',
    duration: '45 دقيقة',
    price: '450 ج.م'
  },
  {
    id: 'physio-sport',
    dept: 'physio',
    deptName: 'العلاج الطبيعي',
    name: 'تأهيل الإصابات الرياضية',
    description: 'برامج متخصصة للتعافي من تمزق الأربطة والعضلات وإعادة التأهيل الحركي للرياضيين.',
    duration: '50 دقيقة',
    price: '550 ج.م'
  },
  {
    id: 'physio-joint',
    dept: 'physio',
    deptName: 'العلاج الطبيعي',
    name: 'علاج خشونة المفاصل والركبة',
    description: 'تقنيات الموجات التصادمية والتمرينات العلاجية لتقليل الألم وتحسين مرونة المفاصل.',
    duration: '40 دقيقة',
    price: '400 ج.م'
  },
  {
    id: 'skin-hydra',
    dept: 'skin',
    deptName: 'العناية بالبشرة',
    name: 'تنظيف عميق للبشرة (هيدرافيشل)',
    description: 'تنظيف وتقشير لطيف وإزالة الرؤوس السوداء مع ترطيب عميق لإشراقة فورية للبشرة.',
    duration: '60 دقيقة',
    price: '700 ج.م'
  },
  {
    id: 'skin-meso',
    dept: 'skin',
    deptName: 'العناية بالبشرة',
    name: 'جلسة ميزوثيرابي لنضارة الوجه',
    description: 'حقن فيتامينات ومضادات أكسدة مخصصة لتوحيد لون البشرة وتقليل علامات الإرهاق.',
    duration: '45 دقيقة',
    price: '950 ج.م'
  },
  {
    id: 'skin-peel',
    dept: 'skin',
    deptName: 'العناية بالبشرة',
    name: 'التقشير البارد للتصبغات',
    description: 'علاج آمن وفعال للتصبغات العميقة وآثار الحبوب مع خطة عناية منزلية متكاملة.',
    duration: '40 دقيقة',
    price: '850 ج.م'
  },
  {
    id: 'laser-hair',
    dept: 'laser',
    deptName: 'التجميل والليزر',
    name: 'إزالة الشعر بالليزر (جهاز حديث)',
    description: 'جلسات آمنة بتبريد فائق تناسب جميع أنواع البشرة وتضمن نتائج طويلة الأمد.',
    duration: '45 دقيقة',
    price: '1,200 ج.م'
  },
  {
    id: 'laser-frac',
    dept: 'laser',
    deptName: 'التجميل والليزر',
    name: 'فراكشنال ليزر لشد البشرة والندبات',
    description: 'تحفيز الكولاجين الطبيعي لتقليل المسام الواسعة وآثار الندبات وتحسين ملمس الجلد.',
    duration: '50 دقيقة',
    price: '1,400 ج.م'
  },
  {
    id: 'laser-filler',
    dept: 'laser',
    deptName: 'التجميل والليزر',
    name: 'استشارة وتنسيق ملامح بالبوتكس والفيلر',
    description: 'تقييم طبي دقيق لإبراز الجمال الطبيعي بلمسات هادئة وآمنة تماماً.',
    duration: '30 دقيقة',
    price: 'حسب التقييم'
  }
];

const DOCTORS = [
  {
    id: 'dr-ahmed',
    name: 'د. أحمد المنشاوي',
    dept: 'physio',
    deptName: 'العلاج الطبيعي',
    specialty: 'استشاري العلاج الطبيعي وإصابات الملاعب',
    experience: '14 سنة خبرة - ماجستير تأهيل حركي',
    schedule: 'السبت - الأربعاء (10ص - 4م)',
    avatar: '👨‍⚕️'
  },
  {
    id: 'dr-sara',
    name: 'د. سارة عبد الرحمن',
    dept: 'physio',
    deptName: 'العلاج الطبيعي',
    specialty: 'أخصائية علاج آلام العمود الفقري والمفاصل',
    experience: '9 سنوات خبرة - دبلوم العلاج اليدوي',
    schedule: 'الأحد - الخميس (4م - 10م)',
    avatar: '👩‍⚕️'
  },
  {
    id: 'dr-mona',
    name: 'د. منى الشريف',
    dept: 'skin',
    deptName: 'العناية بالبشرة',
    specialty: 'أخصائية الأمراض الجلدية وتجميل البشرة',
    experience: '11 سنة خبرة - عضو الجمعية المصرية للجلدية',
    schedule: 'السبت - الثلاثاء (12م - 8م)',
    avatar: '👩‍⚕️'
  },
  {
    id: 'dr-khaled',
    name: 'د. خالد حسن',
    dept: 'laser',
    deptName: 'التجميل والليزر',
    specialty: 'استشاري الليزر التجميلي وتنسيق القوام',
    experience: '12 سنة خبرة - زمالة أوروبية في الليزر',
    schedule: 'الاثنين - الخميس (4م - 10م)',
    avatar: '👨‍⚕️'
  }
];

const CLINIC_WHATSAPP = '201001234567';

// 2. Helpers
function getUrlParam(param) {
  const params = new URLSearchParams(window.location.search);
  return params.get(param);
}

// 3. Theme Toggle (Light / Dark Medical Mode)
function initTheme() {
  const themeBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('clinicTheme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    if (themeBtn) themeBtn.textContent = '☀️';
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      document.body.classList.toggle('dark-mode');
      const isDark = document.body.classList.contains('dark-mode');
      localStorage.setItem('clinicTheme', isDark ? 'dark' : 'light');
      themeBtn.textContent = isDark ? '☀️' : '🌙';
    });
  }
}

// 4. Mobile Navigation Menu
function initNavbar() {
  const hamburger = document.getElementById('hamburgerBtn');
  const navLinks = document.getElementById('navLinks');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const isOpen = navLinks.classList.contains('open');
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

// 5. Services Page Rendering & Filtering
function initServicesPage() {
  const servicesGrid = document.getElementById('servicesGrid');
  const doctorsGrid = document.getElementById('doctorsGrid');
  const filterButtons = document.querySelectorAll('.filter-btn');

  if (!servicesGrid) return;

  function renderServices(filterDept = 'all') {
    const filtered = filterDept === 'all'
      ? SERVICES
      : SERVICES.filter(s => s.dept === filterDept);

    servicesGrid.innerHTML = filtered.map(service => `
      <article class="card">
        <span class="dept-badge">${service.deptName}</span>
        <h3>${service.name}</h3>
        <p>${service.description}</p>
        <div class="service-meta">
          <span>⏱️ المدة: ${service.duration}</span>
          <span class="service-price">${service.price}</span>
        </div>
        <a href="./booking.html?dept=${service.dept}&service=${service.id}" class="btn btn-primary btn-sm btn-block">
          احجز هذه الخدمة
        </a>
      </article>
    `).join('');
  }

  function setActiveFilter(dept) {
    filterButtons.forEach(btn => {
      btn.classList.toggle('active', btn.dataset.filter === dept);
    });
    renderServices(dept);
  }

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      setActiveFilter(btn.dataset.filter);
    });
  });

  // Read ?dept= from URL
  const urlDept = getUrlParam('dept');
  const validDepts = ['physio', 'skin', 'laser'];
  if (urlDept && validDepts.includes(urlDept)) {
    setActiveFilter(urlDept);
  } else {
    setActiveFilter('all');
  }

  // Render Medical Team
  if (doctorsGrid) {
    doctorsGrid.innerHTML = DOCTORS.map(doc => `
      <article class="card">
        <div class="doctor-avatar" aria-hidden="true">${doc.avatar}</div>
        <span class="dept-badge">${doc.deptName}</span>
        <h3>${doc.name}</h3>
        <p class="doctor-info"><strong>التخصص:</strong> ${doc.specialty}</p>
        <p class="doctor-info"><strong>الخبرة:</strong> ${doc.experience}</p>
        <p class="doctor-info" style="margin-bottom: 1.25rem;"><strong>المواعيد:</strong> ${doc.schedule}</p>
        <a href="./booking.html?dept=${doc.dept}&doctor=${doc.id}" class="btn btn-outline btn-sm btn-block">
          احجز مع الطبيب
        </a>
      </article>
    `).join('');
  }
}

// 6. Booking Page Logic, Validation & LocalStorage
function initBookingPage() {
  const bookingForm = document.getElementById('bookingForm');
  if (!bookingForm) return;

  const deptSelect = document.getElementById('department');
  const doctorSelect = document.getElementById('doctor');
  const dateInput = document.getElementById('appointmentDate');
  const periodSelect = document.getElementById('period');
  const nameInput = document.getElementById('fullName');
  const phoneInput = document.getElementById('phone');
  const notesInput = document.getElementById('notes');
  const confirmationBox = document.getElementById('confirmationBox');
  const lastBookingBanner = document.getElementById('lastBookingBanner');

  // Set min date to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // Show last booking from localStorage if exists
  const savedBookingRaw = localStorage.getItem('lastClinicBooking');
  if (savedBookingRaw && lastBookingBanner) {
    try {
      const saved = JSON.parse(savedBookingRaw);
      lastBookingBanner.innerHTML = `
        <strong>آخر حجز مسجل على جهازك:</strong>
        رقم مرجعي <span>#${saved.ref}</span> — ${saved.deptName} (${saved.doctorName}) بتاريخ ${saved.date}.
      `;
      lastBookingBanner.classList.add('show');
    } catch (e) {
      localStorage.removeItem('lastClinicBooking');
    }
  }

  // Populate Doctors Dropdown based on Department
  function updateDoctorsList(deptId, preselectedDocId = '') {
    if (!doctorSelect) return;
    doctorSelect.innerHTML = '<option value="">-- اختر الطبيب --</option>';

    if (!deptId) return;

    const matchingDocs = DOCTORS.filter(d => d.dept === deptId);
    matchingDocs.forEach(doc => {
      const option = document.createElement('option');
      option.value = doc.id;
      option.textContent = `${doc.name} (${doc.specialty})`;
      if (doc.id === preselectedDocId) option.selected = true;
      doctorSelect.appendChild(option);
    });
  }

  if (deptSelect) {
    deptSelect.addEventListener('change', () => {
      updateDoctorsList(deptSelect.value);
    });
  }

  // Apply URL query parameters (?dept=..., ?doctor=..., ?service=...)
  const urlDept = getUrlParam('dept');
  const urlDoctor = getUrlParam('doctor');
  const urlService = getUrlParam('service');

  if (urlDept && deptSelect) {
    deptSelect.value = urlDept;
    updateDoctorsList(urlDept, urlDoctor || '');
  } else if (urlDoctor) {
    const foundDoc = DOCTORS.find(d => d.id === urlDoctor);
    if (foundDoc && deptSelect) {
      deptSelect.value = foundDoc.dept;
      updateDoctorsList(foundDoc.dept, foundDoc.id);
    }
  }

  if (urlService && notesInput) {
    const foundService = SERVICES.find(s => s.id === urlService);
    if (foundService) {
      notesInput.value = `الخدمة المطلوبة: ${foundService.name}`;
    }
  }

  // Validation Helpers
  function showError(inputEl, errorId, message) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.add('is-invalid');
    if (errorEl) errorEl.textContent = message;
  }

  function clearError(inputEl, errorId) {
    const errorEl = document.getElementById(errorId);
    if (inputEl) inputEl.classList.remove('is-invalid');
    if (errorEl) errorEl.textContent = '';
  }

  // Form Submit Handler
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const deptVal = deptSelect ? deptSelect.value : '';
    const docVal = doctorSelect ? doctorSelect.value : '';
    const dateVal = dateInput ? dateInput.value : '';
    const periodVal = periodSelect ? periodSelect.value : '';
    const nameVal = nameInput ? nameInput.value.trim() : '';
    const phoneVal = phoneInput ? phoneInput.value.trim() : '';
    const notesVal = notesInput ? notesInput.value.trim() : '';

    // Clear previous errors
    clearError(deptSelect, 'deptError');
    clearError(doctorSelect, 'doctorError');
    clearError(dateInput, 'dateError');
    clearError(periodSelect, 'periodError');
    clearError(nameInput, 'nameError');
    clearError(phoneInput, 'phoneError');

    if (!deptVal) {
      showError(deptSelect, 'deptError', 'يرجى اختيار القسم الطبي.');
      isValid = false;
    }

    if (!docVal) {
      showError(doctorSelect, 'doctorError', 'يرجى اختيار الطبيب المناسب.');
      isValid = false;
    }

    if (!dateVal) {
      showError(dateInput, 'dateError', 'يرجى اختيار تاريخ الموعد.');
      isValid = false;
    } else if (dateInput.min && dateVal < dateInput.min) {
      showError(dateInput, 'dateError', 'لا يمكن اختيار تاريخ قديم.');
      isValid = false;
    }

    if (!periodVal) {
      showError(periodSelect, 'periodError', 'يرجى اختيار الفترة المفضلة.');
      isValid = false;
    }

    if (nameVal.length < 3) {
      showError(nameInput, 'nameError', 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل).');
      isValid = false;
    }

    const phoneRegex = /^[0-9+\s-]{8,15}$/;
    if (!phoneRegex.test(phoneVal)) {
      showError(phoneInput, 'phoneError', 'يرجى إدخال رقم هاتف صحيح (8 إلى 15 رقماً).');
      isValid = false;
    }

    if (!isValid) return;

    // Build Booking Summary
    const deptObj = DEPARTMENTS.find(d => d.id === deptVal);
    const docObj = DOCTORS.find(d => d.id === docVal);
    const periodText = periodVal === 'morning' ? 'صباحية (10ص - 2م)' : 'مسائية (4م - 10م)';
    const refNumber = 'EL-' + Math.floor(100000 + Math.random() * 900000);

    const bookingData = {
      ref: refNumber,
      deptName: deptObj ? deptObj.name : deptVal,
      doctorName: docObj ? docObj.name : docVal,
      date: dateVal,
      period: periodText,
      fullName: nameVal,
      phone: phoneVal,
      notes: notesVal || 'لا توجد ملاحظات إضافية'
    };

    // Save to localStorage
    localStorage.setItem('lastClinicBooking', JSON.stringify(bookingData));

    // Prepare WhatsApp Message
    const waText = encodeURIComponent(
      `مرحباً مركز النخبة للعلاج الطبيعي والتجميل،
` +
      `أرغب في تأكيد الحجز التالي:
` +
      `• الرقم المرجعي: ${bookingData.ref}
` +
      `• الاسم: ${bookingData.fullName}
` +
      `• الهاتف: ${bookingData.phone}
` +
      `• القسم: ${bookingData.deptName}
` +
      `• الطبيب: ${bookingData.doctorName}
` +
      `• التاريخ: ${bookingData.date}
` +
      `• الفترة: ${bookingData.period}
` +
      `• ملاحظات: ${bookingData.notes}`
    );

    if (confirmationBox) {
      confirmationBox.innerHTML = `
        <h3>✅ تم تسجيل طلب الحجز بنجاح!</h3>
        <p>سيتواصل معك فريق الاستقبال قريباً لتأكيد الموعد النهائي.</p>
        <div class="booking-summary">
          <p><strong>الرقم المرجعي:</strong> ${bookingData.ref}</p>
          <p><strong>الاسم:</strong> ${bookingData.fullName}</p>
          <p><strong>القسم:</strong> ${bookingData.deptName}</p>
          <p><strong>الطبيب:</strong> ${bookingData.doctorName}</p>
          <p><strong>التاريخ:</strong> ${bookingData.date}</p>
          <p><strong>الفترة:</strong> ${bookingData.period}</p>
        </div>
        <a href="https://wa.me/${CLINIC_WHATSAPP}?text=${waText}" target="_blank" rel="noopener noreferrer" class="btn btn-success btn-block">
          إرسال التفاصيل عبر واتساب
        </a>
      `;
      confirmationBox.classList.add('show');
      confirmationBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }

    bookingForm.reset();
    if (doctorSelect) {
      doctorSelect.innerHTML = '<option value="">-- اختر القسم أولاً --</option>';
    }
  });
}

// 7. Initialize Everything Safely on DOM Ready
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initNavbar();
  initServicesPage();
  initBookingPage();
});
