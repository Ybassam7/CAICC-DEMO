document.addEventListener("DOMContentLoaded", function () {
  // Faculty Carousel Logic
  const carousel = document.getElementById("faculty-carousel");
  const btnNext = document.getElementById("btn-next");
  const btnPrev = document.getElementById("btn-prev");

  if (carousel && btnNext && btnPrev) {
    // عرض الكارت تقريباً + المسافة (Gap)
    const scrollAmount = 344;
    let autoScrollTimer;

    // دالة التحرك للأمام
    const scrollNext = () => {
      // لو وصلنا للآخر، ارجع لأول كارت
      if (
        carousel.scrollLeft + carousel.clientWidth >=
        carousel.scrollWidth - 10
      ) {
        carousel.scrollTo({ left: 0, behavior: "smooth" });
      } else {
        carousel.scrollBy({ left: scrollAmount, behavior: "smooth" });
      }
    };

    // دالة التحرك للخلف
    const scrollPrev = () => {
      carousel.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    };

    // تشغيل الأزرار اليدوية
    btnNext.addEventListener("click", () => {
      scrollNext();
      resetAutoScroll(); // تريست التايمر عشان ما يسحبش مرتين ورا بعض بسرعة
    });

    btnPrev.addEventListener("click", () => {
      scrollPrev();
      resetAutoScroll();
    });

    // --- إعدادات الـ Auto Scroll ---

    // تشغيل السحب التلقائي (كل 3 ثواني)
    const startAutoScroll = () => {
      autoScrollTimer = setInterval(scrollNext, 3000);
    };

    // إيقاف السحب التلقائي
    const stopAutoScroll = () => {
      clearInterval(autoScrollTimer);
    };

    // إعادة ضبط السحب التلقائي
    const resetAutoScroll = () => {
      stopAutoScroll();
      startAutoScroll();
    };

    // UX Trick: وقف السحب لما اليوزر يحط الماوس عشان يقرأ
    carousel.addEventListener("mouseenter", stopAutoScroll);
    carousel.addEventListener("mouseleave", startAutoScroll);

    // وقف السحب برضه لو اليوزر لمس الشاشة (للموبايل)
    carousel.addEventListener("touchstart", stopAutoScroll);
    carousel.addEventListener("touchend", startAutoScroll);

    // ابدأ السحب التلقائي أول ما الصفحة تحمل
    startAutoScroll();
  }
});

// Function to switch between agenda days
// Function to switch between agenda days
// Function to switch between agenda days
function switchDay(dayNumber) {
  // 1. Update Buttons Styling
  const buttons = document.querySelectorAll(".day-tab");
  buttons.forEach((btn, index) => {
    if (index + 1 === dayNumber) {
      btn.classList.add("bg-blue-600", "text-white", "shadow-md");
      btn.classList.remove("text-slate-600", "hover:bg-white/50");
    } else {
      btn.classList.remove("bg-blue-600", "text-white", "shadow-md");
      btn.classList.add("text-slate-600", "hover:bg-white/50");
    }
  });

  // 2. Agenda Content Data
  const dayData = {
    1: `
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-6 border-l-4 border-l-blue-600">
                <div class="text-blue-600 font-bold text-sm shrink-0 w-24">09:00 AM</div>
                <div>
                    <h4 class="font-bold text-slate-900 text-lg">Opening Session</h4>
                    <p class="text-slate-500 text-sm mt-1">Introduction and Congress Welcome Speech.</p>
                </div>
            </div>

            <div class="bg-white p-8 rounded-2xl border border-slate-100 shadow-sm">
                <div class="flex gap-6 mb-6">
                    <div class="text-blue-600 font-bold text-sm shrink-0 w-24">10:00 AM</div>
                    <div>
                        <span class="px-2 py-0.5 bg-blue-100 text-blue-700 text-[10px] font-bold rounded uppercase">Main Session</span>
                        <h4 class="font-bold text-slate-900 text-xl mt-2">Board Review</h4>
                    </div>
                </div>
                
                <div class="ml-10 md:ml-24 space-y-8 border-l-2 border-slate-100 pl-6">
                    <div class="relative">
                        <span class="absolute -left-[31px] top-2 w-2.5 h-2.5 bg-blue-400 rounded-full"></span>
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                            <h5 class="font-bold text-slate-800">Panel 1: Clinical Fundamentals</h5>
                            <span class="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">10:00 - 12:00</span>
                        </div>
                        <p class="text-slate-500 text-sm mt-1">Comprehensive review of core pediatric surgical principles.</p>
                    </div>

                    <div class="relative">
                        <span class="absolute -left-[31px] top-2 w-2.5 h-2.5 bg-blue-400 rounded-full"></span>
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                            <h5 class="font-bold text-slate-800">Panel 2: Advanced Case Studies</h5>
                            <span class="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">12:30 - 02:30</span>
                        </div>
                        <p class="text-slate-500 text-sm mt-1">In-depth analysis of complex surgical scenarios.</p>
                    </div>

                    <div class="relative">
                        <span class="absolute -left-[31px] top-2 w-2.5 h-2.5 bg-blue-400 rounded-full"></span>
                        <div class="flex flex-col sm:flex-row sm:items-center gap-2">
                            <h5 class="font-bold text-slate-800">Panel 3: Interactive Q&A</h5>
                            <span class="text-[11px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">03:00 - 05:00</span>
                        </div>
                        <p class="text-slate-500 text-sm mt-1">Open discussion with international board experts.</p>
                    </div>
                </div>
            </div>

            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-6">
                <div class="text-blue-600 font-bold text-sm shrink-0 w-24">05:15 PM</div>
                <div>
                    <span class="px-2 py-0.5 bg-purple-100 text-purple-700 text-[10px] font-bold rounded uppercase">Nursing</span>
                    <h4 class="font-bold text-slate-900 mt-2 text-lg">Nursing Workshop</h4>
                    <p class="text-slate-500 text-sm mt-1">Specialized hands-on training for pediatric surgical nursing staff.</p>
                </div>
            </div>
        `,
    2: `
            <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex gap-6">
                <div class="text-blue-600 font-bold text-sm shrink-0 w-24">09:00 AM</div>
                <div>
                    <h4 class="font-bold text-slate-900">Abstract Presentations Day</h4>
                    <p class="text-slate-500 text-sm mt-1">Oral and Poster sessions showcasing the latest research.</p>
                </div>
            </div>
        `,
  };

  // 3. Update Content with Animation
  const container = document.getElementById("agenda-container");
  container.style.opacity = 0;
  setTimeout(() => {
    container.innerHTML =
      dayData[dayNumber] ||
      `
            <div class="p-20 text-center">
                <div class="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg class="w-8 h-8 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                </div>
                <h3 class="text-slate-900 font-bold">Detailed Agenda Coming Soon</h3>
                <p class="text-slate-500 text-sm mt-1">Stay tuned for more updates!</p>
            </div>`;
    container.style.opacity = 1;
  }, 200);
}

// Initialize on load
switchDay(1);

document.addEventListener("DOMContentLoaded", function () {
  // --- Dynamic Pricing Calculator ---
  const filterNat = document.getElementById("filter-nationality");
  const filterCat = document.getElementById("filter-category");
  const filterAtt = document.getElementById("filter-attendance");
  const filterFlexDays = document.getElementById("filter-flexible-days");

  // Base Prices Object
  const pricingData = {
    egp: {
      doctor: {
        fullExp: 7000,
        oldExp: 8100,
        fullConf: 2500,
        oldConf: 3100,
        bundle: 900,
        oldBundle: 1100,
        single: 600,
        oldSingle: "",
      },
      nurse: {
        fullExp: 1000,
        oldExp: "",
        fullConf: 1000,
        oldConf: "",
        bundle: 1000,
        oldBundle: "",
        single: 1000,
        oldSingle: "",
      },
    },
    usd: {
      doctor: {
        fullExp: 650,
        oldExp: 750,
        fullConf: 230,
        oldConf: 250,
        bundle: 190,
        oldBundle: 200,
        single: 50,
        oldSingle: "",
      },
      nurse: {
        fullExp: 100,
        oldExp: "",
        fullConf: 100,
        oldConf: "",
        bundle: 100,
        oldBundle: "",
        single: 100,
        oldSingle: "",
      },
    },
  };

  function updatePricing() {
    const nat = filterNat.value; // egp or usd
    const cat = filterCat.value; // doctor or nurse
    const att = filterAtt.value; // individual or group
    const flexPlan = filterFlexDays.value; // single or bundle

    // Calculate Discount Multiplier
    let discount = 1;
    let discountMsg = "Standard rates applied.";

    if (att === "group") {
      discount = nat === "egp" ? 0.9 : 0.95; // 10% EGP, 5% USD
      discountMsg = `<strong class="text-blue-600">Group Discount Active!</strong> You are getting ${nat === "egp" ? "10%" : "5%"} OFF the standard rates.`;
    }

    if (cat === "nurse") {
      discountMsg = `<strong class="text-purple-600">Nursing Rate Active.</strong> A unified rate applies to the comprehensive nursing program.`;
      discount = 1; // Assuming nursing rate is already heavily discounted and fixed
    }

    document.getElementById("discount-message").innerHTML = discountMsg;

    // Get current data slice
    const data = pricingData[nat][cat];

    // Helper function to animate numbers
    function animateUpdate(elementId, newText, isOldPrice = false) {
      const el = document.getElementById(elementId);
      if (!el) return;

      el.style.opacity = "0";
      setTimeout(() => {
        if (newText === "" || newText === 0) {
          el.innerText = isOldPrice ? "Best Value" : "";
        } else {
          el.innerText = isOldPrice
            ? `Instead of ${newText.toLocaleString()} ${nat.toUpperCase()}`
            : newText.toLocaleString();
        }
        el.style.opacity = "1";
      }, 200);
    }

    // Update Full Conference Card
    animateUpdate("price-conf", data.fullConf * discount);
    animateUpdate("old-price-conf", data.oldConf, true);

    // Update Full Experience Card
    animateUpdate("price-exp", data.fullExp * discount);
    animateUpdate("old-price-exp", data.oldExp, true);

    // Update Flexible Card based on its own internal dropdown
    animateUpdate("price-flex", data[flexPlan] * discount);
    animateUpdate(
      "old-price-flex",
      data[flexPlan === "single" ? "oldSingle" : "oldBundle"],
      true,
    );

    // Update Currency Labels globally
    document.querySelectorAll(".dynamic-currency").forEach((el) => {
      el.style.opacity = "0";
      setTimeout(() => {
        el.innerText = nat.toUpperCase();
        el.style.opacity = "1";
      }, 200);
    });
  }

  // Attach Event Listeners
  if (filterNat && filterCat && filterAtt && filterFlexDays) {
    [filterNat, filterCat, filterAtt, filterFlexDays].forEach((select) => {
      select.addEventListener("change", updatePricing);
    });
  }

  // Initialize
  updatePricing();
});
