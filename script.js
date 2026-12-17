const IMG_SUV = "images/suv.jpg";
    const IMG_SEDAN = "images/sedan.jpg";
    const IMG_SHOWROOM = "images/showroom.jpg";

    const CARS = [
      {
        id: 'suv-luxury-2024',
        title: 'دفع رباعي فاخر 2024 (فل كامل)',
        type: 'suv',
        year: 2024,
        price: 245000,
        km: 18500,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        color: 'أبيض لؤلؤي',
        status: 'ضمان الوكالة سارٍ • بدون حوادث',
        image: IMG_SUV
      },
      {
        id: 'sedan-exec-2023',
        title: 'سيدان تنفيذية فاخرة 2023',
        type: 'sedan',
        year: 2023,
        price: 138000,
        km: 31000,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        color: 'فضي ميتاليك',
        status: 'فحص كامل • صيانة منتظمة',
        image: IMG_SEDAN
      },
      {
        id: 'suv-family-2022',
        title: 'عائلية دفع رباعي 2022',
        type: 'suv',
        year: 2022,
        price: 159000,
        km: 42000,
        transmission: 'أوتوماتيك',
        fuel: 'بنزين',
        color: 'رمادي داكن',
        status: 'جاهزة للتسليم • مفحوصة 120 نقطة',
        image: IMG_SHOWROOM
      },
      {
        id: 'sedan-comfort-2022',
        title: 'سيدان عملية اقتصادية 2022',
        type: 'sedan',
        year: 2022,
        price: 89000,
        km: 39000,
        transmission: 'أوتوماتيك',
        fuel: 'هايبرد / بنزين',
        color: 'فضي',
        status: 'استعمال خفيف • مالك أول',
        image: IMG_SEDAN
      }
    ];

    let activeType = 'all';
    const carsGrid = document.getElementById('cars-grid');
    const resultsCount = document.getElementById('results-count');
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');

    function renderCars() {
      const q = searchInput.value.trim().toLowerCase();
      let list = CARS.filter(c => {
        const matchType = activeType === 'all' || c.type === activeType;
        const matchQuery = !q || c.title.toLowerCase().includes(q) || c.color.toLowerCase().includes(q) || String(c.year).includes(q);
        return matchType && matchQuery;
      });

      const sortBy = sortSelect.value;
      if (sortBy === 'newest') list.sort((a, b) => b.year - a.year || a.km - b.km);
      if (sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
      if (sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
      if (sortBy === 'km-asc') list.sort((a, b) => a.km - b.km);

      resultsCount.textContent = list.length === 1 ? 'سيارة واحدة مطابقة' : `عرض ${list.length} سيارات`;

      if (list.length === 0) {
        carsGrid.innerHTML = `<div class="md:col-span-2 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500 font-bold">لا توجد سيارات مطابقة للبحث الحالي. جرّب مسح نص البحث أو اختيار "الكل".</div>`;
        return;
      }

      carsGrid.innerHTML = list.map(car => `
        <article class="card-hover rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col">
          <div class="relative">
            <img src="${car.image}" alt="${car.title}" class="h-56 w-full object-cover" />
            <span class="absolute top-3 right-3 rounded-full bg-slate-900/85 px-3 py-1 text-xs font-bold text-white backdrop-blur">${car.year}</span>
            <span class="absolute bottom-3 left-3 rounded-full bg-emerald-500 px-3 py-1 text-[11px] font-black text-slate-950">مفحوصة ✓</span>
          </div>
          <div class="p-5 flex flex-col flex-1 justify-between">
            <div>
              <h3 class="text-lg font-black text-slate-900 mb-1">${car.title}</h3>
              <p class="text-xs font-bold text-emerald-700 mb-4">${car.status}</p>
              <div class="grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs mb-5 border border-slate-100">
                <div><span class="block text-slate-400">الممشى</span><span class="font-bold text-slate-800">${car.km.toLocaleString('en-US')} كم</span></div>
                <div><span class="block text-slate-400">القير</span><span class="font-bold text-slate-800">${car.transmission}</span></div>
                <div><span class="block text-slate-400">اللون</span><span class="font-bold text-slate-800">${car.color}</span></div>
              </div>
            </div>
            <div class="flex items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div>
                <span class="text-2xl font-black text-blue-600">${car.price.toLocaleString('en-US')}</span>
                <span class="text-xs font-bold text-slate-500">ر.س</span>
              </div>
              <button type="button" data-car-id="${car.id}" class="view-car-btn rounded-xl bg-slate-900 px-4 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-blue-600 transition">
                التفاصيل والحجز
              </button>
            </div>
          </div>
        </article>
      `).join('');

      document.querySelectorAll('.view-car-btn').forEach(btn => {
        btn.addEventListener('click', () => openCarModal(btn.dataset.carId));
      });
    }

    const carModal = document.getElementById('car-modal');
    function openCarModal(id) {
      const car = CARS.find(c => c.id === id);
      if (!car) return;
      document.getElementById('modal-car-img').src = car.image;
      document.getElementById('modal-car-img').alt = car.title;
      document.getElementById('modal-car-title').textContent = car.title;
      document.getElementById('modal-car-badge').textContent = car.status;
      document.getElementById('modal-car-price').textContent = `${car.price.toLocaleString('en-US')} ر.س`;
      document.getElementById('modal-car-specs').innerHTML = `
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-100"><span class="text-slate-400 block">الموديل</span><strong class="text-slate-900">${car.year}</strong></div>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-100"><span class="text-slate-400 block">الممشى</span><strong class="text-slate-900">${car.km.toLocaleString('en-US')} كم</strong></div>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-100"><span class="text-slate-400 block">الوقود</span><strong class="text-slate-900">${car.fuel}</strong></div>
        <div class="rounded-xl bg-slate-50 p-3 border border-slate-100"><span class="text-slate-400 block">اللون</span><strong class="text-slate-900">${car.color}</strong></div>
      `;
      const msg = `السلام عليكم، أرغب بحجز معاينة للسيارة:\n• ${car.title}\n• السعر: ${car.price.toLocaleString('en-US')} ر.س\n• الممشى: ${car.km.toLocaleString('en-US')} كم`;
      document.getElementById('modal-wa-link').href = `https://wa.me/966500000000?text=${encodeURIComponent(msg)}`;
      carModal.classList.remove('hidden');
      carModal.classList.add('flex');
    }

    document.getElementById('close-car-modal').addEventListener('click', () => {
      carModal.classList.add('hidden');
      carModal.classList.remove('flex');
    });

    document.querySelectorAll('.type-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeType = btn.dataset.type;
        document.querySelectorAll('.type-btn').forEach(b => {
          b.className = 'type-btn rounded-lg px-3.5 py-2 text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition';
        });
        btn.className = 'type-btn rounded-lg px-3.5 py-2 text-xs font-bold bg-blue-600 text-white transition';
        renderCars();
      });
    });

    searchInput.addEventListener('input', renderCars);
    sortSelect.addEventListener('change', renderCars);

    // Finance calculator
    const calcPrice = document.getElementById('calc-price');
    const calcDown = document.getElementById('calc-down');
    const calcMonths = document.getElementById('calc-months');
    function updateCalculator() {
      const price = Number(calcPrice.value);
      let down = Number(calcDown.value);
      if (down >= price) {
        down = Math.max(0, price - 10000);
        calcDown.value = down;
      }
      const months = Number(calcMonths.value);
      const principal = price - down;
      const annualRate = 0.04;
      const totalWithProfit = principal * (1 + annualRate * (months / 12));
      const monthly = Math.round(totalWithProfit / months);

      document.getElementById('calc-price-label').textContent = `${price.toLocaleString('en-US')} ر.س`;
      document.getElementById('calc-down-label').textContent = `${down.toLocaleString('en-US')} ر.س`;
      document.getElementById('calc-months-label').textContent = `${months} شهراً`;
      document.getElementById('calc-result').textContent = monthly.toLocaleString('en-US');

      const waText = `السلام عليكم، حسبت قسط سيارة عبر موقعكم:\n• السعر: ${price.toLocaleString('en-US')} ر.س\n• الدفعة الأولى: ${down.toLocaleString('en-US')} ر.س\n• المدة: ${months} شهراً\n• القسط التقديري: ${monthly.toLocaleString('en-US')} ر.س/شهر`;
      document.getElementById('calc-wa-btn').href = `https://wa.me/966500000000?text=${encodeURIComponent(waText)}`;
    }
    calcPrice.addEventListener('input', updateCalculator);
    calcDown.addEventListener('input', updateCalculator);
    calcMonths.addEventListener('input', updateCalculator);

    // Inquiry form modal
    const inqModal = document.getElementById('inq-modal');
    document.getElementById('inquiry-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('inq-name').value.trim();
      const purpose = document.getElementById('inq-purpose').value;
      const details = document.getElementById('inq-details').value.trim();
      const text = `السلام عليكم،\n• الاسم: ${name}\n• الطلب: ${purpose}\n• التفاصيل: ${details}`;
      document.getElementById('inq-summary').textContent = text;
      document.getElementById('inq-wa-link').href = `https://wa.me/966500000000?text=${encodeURIComponent(text)}`;
      inqModal.classList.remove('hidden');
      inqModal.classList.add('flex');
    });

    document.getElementById('close-inq-modal').addEventListener('click', () => {
      inqModal.classList.add('hidden');
      inqModal.classList.remove('flex');
    });

    renderCars();
    updateCalculator();
