(function () {
  const calendarEl = document.getElementById("calendar");
  const monthTitleEl = document.getElementById("monthTitle");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");

  const detailDateEl = document.getElementById("detailDate");
  const detailPnlEl = document.getElementById("detailPnl");

  // Start at current month
  let current = new Date();
  current.setDate(1);

  const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  function fmtDateKey(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function render() {
    calendarEl.innerHTML = "";

    // Weekday header row
    for (const w of WEEKDAYS) {
      const wd = document.createElement("div");
      wd.className = "weekday";
      wd.textContent = w;
      calendarEl.appendChild(wd);
    }

    const year = current.getFullYear();
    const month = current.getMonth();

    monthTitleEl.textContent = current.toLocaleString(undefined, { month: "long", year: "numeric" });

    const firstDay = new Date(year, month, 1);
    const startOffset = firstDay.getDay(); // 0..6 (Sun..Sat)
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    // Empty cells before day 1
    for (let i = 0; i < startOffset; i++) {
      const empty = document.createElement("div");
      empty.className = "day-cell";
      empty.style.visibility = "hidden";
      calendarEl.appendChild(empty);
    }

    // Day cells
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      const key = fmtDateKey(d);
      const pnl = (window.DUMMY_PNL && window.DUMMY_PNL[key] !== undefined) ? window.DUMMY_PNL[key] : null;

      const cell = document.createElement("div");
      cell.className = "day-cell";

      const num = document.createElement("div");
      num.className = "day-num";
      num.textContent = day;

      const pnlEl = document.createElement("div");
      pnlEl.className = "day-pnl";

      if (pnl === null) {
        pnlEl.innerHTML = `<span class="pnl-zero">No data</span>`;
      } else if (pnl > 0) {
        pnlEl.innerHTML = `<span class="pnl-pos">+₹${pnl}</span>`;
      } else if (pnl < 0) {
        pnlEl.innerHTML = `<span class="pnl-neg">-₹${Math.abs(pnl)}</span>`;
      } else {
        pnlEl.innerHTML = `<span class="pnl-zero">₹0</span>`;
      }

      cell.appendChild(num);
      cell.appendChild(pnlEl);

      cell.addEventListener("click", () => {
        detailDateEl.textContent = key;
        if (pnl === null) {
          detailPnlEl.textContent = "No PnL data for this date (dummy).";
          detailPnlEl.className = "muted";
        } else {
          detailPnlEl.textContent = `PnL: ${pnl > 0 ? "+" : ""}₹${pnl}`;
          detailPnlEl.className = pnl > 0 ? "pnl-pos" : (pnl < 0 ? "pnl-neg" : "pnl-zero");
        }
      });

      calendarEl.appendChild(cell);
    }
  }

  prevBtn.addEventListener("click", () => {
    current.setMonth(current.getMonth() - 1);
    current.setDate(1);
    render();
  });

  nextBtn.addEventListener("click", () => {
    current.setMonth(current.getMonth() + 1);
    current.setDate(1);
    render();
  });

  render();
})();
