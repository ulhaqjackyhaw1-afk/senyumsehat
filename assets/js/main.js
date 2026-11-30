/* ==========================================================================
   Senyum Sehat Nusantara — Widget & Interactive Scripts
   - Jam Digital WIB, Kalender Bulan Berjalan, Statistik Kunjungan,
     Filter Label & Pencarian, Menu Mobile, Widget Chat, Terjemahan Ringkas
   ========================================================================== */

(function () {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  if (navToggle && mainNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      mainNav.classList.toggle("open");
    });
  }

  // 2. Digital Clock (WIB)
  const clockTimeEl = document.getElementById("widgetClockTime");
  const clockDateEl = document.getElementById("widgetClockDate");
  function updateClock() {
    if (!clockTimeEl) return;
    const now = new Date();
    const timeStr = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    }).format(now).replace(/\./g, ":");
    const dateStr = new Intl.DateTimeFormat("id-ID", {
      timeZone: "Asia/Jakarta",
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    }).format(now);
    clockTimeEl.textContent = timeStr + " WIB";
    if (clockDateEl) clockDateEl.textContent = dateStr;
  }
  updateClock();
  if (clockTimeEl) setInterval(updateClock, 1000);

  // 3. Calendar Widget
  const calContainer = document.getElementById("widgetCalendar");
  if (calContainer) {
    const now = new Date();
    const year = now.getFullYear();
    const month = now.getMonth();
    const today = now.getDate();
    const monthNames = [
      "Januari", "Februari", "Maret", "April", "Mei", "Juni",
      "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];
    const dayNames = ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"];
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    let html = '<div class="cal-header"><span>' + monthNames[month] + " " + year + "</span><span>📅</span></div>";
    html += '<div class="cal-grid">';
    dayNames.forEach(function (d) {
      html += '<div class="cal-day-name">' + d + "</div>";
    });
    for (let i = 0; i < firstDay; i++) {
      html += '<div class="cal-cell"></div>';
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const cls = d === today ? "cal-cell cal-today" : "cal-cell";
      html += '<div class="' + cls + '">' + d + "</div>";
    }
    html += "</div>";
    calContainer.innerHTML = html;
  }

  // 4. Visitor Counter (LocalStorage demo + baseline)
  const statTotalEl = document.getElementById("statTotalViews");
  const statTodayEl = document.getElementById("statTodayViews");
  if (statTotalEl) {
    let views = parseInt(localStorage.getItem("ssn_views") || "248", 10);
    if (!sessionStorage.getItem("ssn_counted")) {
      views += 1;
      localStorage.setItem("ssn_views", String(views));
      sessionStorage.setItem("ssn_counted", "1");
    }
    statTotalEl.textContent = views.toLocaleString("id-ID");
    if (statTodayEl) statTodayEl.textContent = "18";
  }

  // 5. Filter & Search on Home Page
  const postCards = Array.from(document.querySelectorAll(".post-card[data-category]"));
  const filterBtns = Array.from(document.querySelectorAll(".filter-btn[data-filter]"));
  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");
  const emptyNotice = document.getElementById("emptyPostNotice");

  let activeFilter = "all";

  function applyFilters() {
    if (!postCards.length) return;
    const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;
    postCards.forEach(function (card) {
      const cat = card.getAttribute("data-category");
      const text = card.textContent.toLowerCase();
      const matchCat = activeFilter === "all" || cat === activeFilter;
      const matchQuery = !query || text.includes(query);
      const show = matchCat && matchQuery;
      card.style.display = show ? "" : "none";
      if (show) visibleCount++;
    });
    if (emptyNotice) {
      emptyNotice.style.display = visibleCount === 0 ? "block" : "none";
    }
  }

  filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter");
      filterBtns.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");
      applyFilters();
    });
  });

  // Check URL ?label=...
  const params = new URLSearchParams(window.location.search);
  const urlLabel = params.get("label");
  if (urlLabel && filterBtns.length) {
    const matchBtn = filterBtns.find(function (b) {
      return b.getAttribute("data-filter") === urlLabel;
    });
    if (matchBtn) matchBtn.click();
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }
  if (searchForm) {
    searchForm.addEventListener("submit", function (e) {
      if (!postCards.length) return;
      e.preventDefault();
      applyFilters();
    });
  }

  // 6. Floating Chat Widget
  const chatFab = document.getElementById("chatFab");
  const chatBox = document.getElementById("chatBox");
  const chatClose = document.getElementById("chatClose");
  const chatForm = document.getElementById("chatForm");
  const chatInput = document.getElementById("chatInput");
  const chatMessages = document.getElementById("chatMessages");

  if (chatFab && chatBox) {
    chatFab.addEventListener("click", function () {
      chatBox.classList.toggle("open");
    });
    if (chatClose) {
      chatClose.addEventListener("click", function () {
        chatBox.classList.remove("open");
      });
    }
    if (chatForm && chatInput && chatMessages) {
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;
        const userBubble = document.createElement("div");
        userBubble.className = "chat-msg";
        userBubble.style.background = "#FFE4DE";
        userBubble.textContent = "Anda: " + msg;
        chatMessages.appendChild(userBubble);

        const botReply = document.createElement("div");
        botReply.className = "chat-msg";
        botReply.textContent = "Terima kasih! Pertanyaan Anda tercatat. Untuk keluhan darurat, silakan kunjungi Poli Gigi Puskesmas terdekat.";
        chatMessages.appendChild(botReply);
        chatInput.value = "";
      });
    }
  }

  // 7. Translate Notice (ID / EN toggle for key UI labels)
  const translateSelect = document.getElementById("translateSelect");
  if (translateSelect) {
    translateSelect.addEventListener("change", function () {
      if (translateSelect.value === "en") {
        document.documentElement.lang = "en";
        alert("Mode terjemahan Inggris aktif. Pada versi Blogspot live, widget Google Translate akan menerjemahkan seluruh artikel secara otomatis.");
      } else {
        document.documentElement.lang = "id";
      }
    });
  }
})();
