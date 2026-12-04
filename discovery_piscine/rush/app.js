const ROWS = ["A", "B", "C", "D", "E"]; // 5 แถว
const COLS = 10; // แถวละ 10 ที่นั่ง = รวม 50 ที่นั่ง
const TICKET_PRICE = 1500;
const STORAGE_KEY = "pwongwea_rush_booked_seats_v1";
const INITIAL_BOOKED = ["A3", "A4", "B7", "C5", "D2", "E10"];

const seatMapEl = document.getElementById("seat-map");
const selectedSeatsTextEl = document.getElementById("selected-seats-text");
const seatCountTextEl = document.getElementById("seat-count-text");
const totalPriceTextEl = document.getElementById("total-price-text");
const bookingFormEl = document.getElementById("booking-form");
const buyerNameEl = document.getElementById("buyer-name");
const buyerContactEl = document.getElementById("buyer-contact");
const confirmBtnEl = document.getElementById("confirm-btn");
const clearSelectionBtnEl = document.getElementById("clear-selection-btn");
const resetDemoBtnEl = document.getElementById("reset-demo-btn");
const statusMessageEl = document.getElementById("status-message");

let bookedSeats = loadBookedSeats();
let selectedSeats = new Set();

function loadBookedSeats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [...INITIAL_BOOKED];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [...INITIAL_BOOKED];
  } catch {
    return [...INITIAL_BOOKED];
  }
}

function saveBookedSeats() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bookedSeats));
}

function getAll50SeatIds() {
  const ids = [];
  for (const row of ROWS) {
    for (let col = 1; col <= COLS; col++) {
      ids.push(`${row}${col}`);
    }
  }
  return ids;
}

function renderSeats() {
  seatMapEl.innerHTML = "";
  const allSeats = getAll50SeatIds();

  for (const seatId of allSeats) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "seat";
    btn.textContent = seatId;
    btn.dataset.seat = seatId;

    const isBooked = bookedSeats.includes(seatId);
    const isSelected = selectedSeats.has(seatId);

    if (isBooked) {
      btn.classList.add("booked");
      btn.disabled = true;
    } else if (isSelected) {
      btn.classList.add("selected");
    }

    btn.addEventListener("click", () => toggleSeat(seatId));
    seatMapEl.appendChild(btn);
  }

  updateSummary();
}

function toggleSeat(seatId) {
  if (bookedSeats.includes(seatId)) return;

  if (selectedSeats.has(seatId)) {
    selectedSeats.delete(seatId);
  } else {
    selectedSeats.add(seatId);
  }

  statusMessageEl.textContent = "";
  renderSeats();
}

function updateSummary() {
  const sorted = Array.from(selectedSeats).sort();
  const count = sorted.length;
  const total = count * TICKET_PRICE;

  selectedSeatsTextEl.textContent = count > 0 ? sorted.join(", ") : "ยังไม่ได้เลือก";
  seatCountTextEl.textContent = `${count} ใบ`;
  totalPriceTextEl.textContent = `${total.toLocaleString("th-TH")} บาท`;
  confirmBtnEl.disabled = count === 0;
}

bookingFormEl.addEventListener("submit", (event) => {
  event.preventDefault();
  if (selectedSeats.size === 0) return;

  const name = buyerNameEl.value.trim();
  const contact = buyerContactEl.value.trim();
  if (!name || !contact) return;

  const confirmedList = Array.from(selectedSeats).sort();
  const paidAmount = confirmedList.length * TICKET_PRICE;

  bookedSeats = Array.from(new Set([...bookedSeats, ...confirmedList]));
  saveBookedSeats();
  selectedSeats.clear();

  bookingFormEl.reset();
  renderSeats();

  statusMessageEl.textContent = `จองสำเร็จ! คุณ ${name} จองที่นั่ง ${confirmedList.join(", ")} รวม ${paidAmount.toLocaleString("th-TH")} บาท`;
});

clearSelectionBtnEl.addEventListener("click", () => {
  selectedSeats.clear();
  statusMessageEl.textContent = "";
  renderSeats();
});

resetDemoBtnEl.addEventListener("click", () => {
  bookedSeats = [...INITIAL_BOOKED];
  selectedSeats.clear();
  saveBookedSeats();
  statusMessageEl.textContent = "รีเซ็ตสถานะที่นั่งจำลอง 50 ที่นั่งเรียบร้อยแล้ว";
  renderSeats();
});

renderSeats();
