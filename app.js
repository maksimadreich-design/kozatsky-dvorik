// ==========================================================================
// INTERACTIVE LOGIC - КОЗАЦЬКИЙ ДВОРИК (СХІДНИЦЯ)
// ==========================================================================

// Global state for Gallery Lightbox
let currentImageIndex = 0;
const galleryImages = [
  { src: "images/exterior_main.jpg", caption: "Вигляд будинку з подвір'я. Триповерховий дерев'яний зруб", category: "exterior" },
  { src: "images/exterior_side.jpg", caption: "Фасад дерев'яного котеджу збоку", category: "exterior" },
  { src: "images/exterior_garden.jpg", caption: "Озеленене подвір'я з альпійською гіркою та міні-водоспадом", category: "exterior" },
  { src: "images/room_double_1.jpg", caption: "Двомісна спальня з великим двоспальним ліжком", category: "rooms" },
  { src: "images/room_double_2.jpg", caption: "Комфортна спальна зона з дерев'яними стінами", category: "rooms" },
  { src: "images/room_triple_1.jpg", caption: "Тримісний сімейний номер: двоспальне та односпальне ліжко", category: "rooms" },
  { src: "images/room_bathroom.jpg", caption: "Охайний санвузол у номері з душовою кабіною", category: "rooms" },
  { src: "images/room_double_3.jpg", caption: "Затишний номер на мансардному поверсі з вікном у небо", category: "rooms" },
  { src: "images/room_double_4.jpg", caption: "Світла спальня з натурального дерева", category: "rooms" },
  { src: "images/room_hallway.jpg", caption: "Коридор та загальний простір на поверсі", category: "rooms" },
  { src: "images/room_single_bed.jpg", caption: "Спальна зона з додатковим ліжком для дитини", category: "rooms" }
];

let activeFilter = 'all';

document.addEventListener("DOMContentLoaded", () => {
  initHeroSlider();
  initMobileMenu();
  initCalculatorDates();
  initScrollSpy();
  calculatePrice();
});

// ==========================================================================
// 1. HERO SLIDESHOW
// ==========================================================================
function initHeroSlider() {
  const slides = document.querySelectorAll("#hero-slider .hero-slide");
  if (slides.length === 0) return;
  
  let currentSlide = 0;
  setInterval(() => {
    slides[currentSlide].classList.remove("active");
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add("active");
  }, 5000); // Change image every 5 seconds
}

// ==========================================================================
// 2. MOBILE MENU
// ==========================================================================
function initMobileMenu() {
  const burger = document.getElementById("burger-menu");
  const nav = document.getElementById("main-nav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!burger || !nav) return;

  burger.addEventListener("click", () => {
    nav.classList.toggle("active");
    burger.classList.toggle("toggle");
  });

  // Close mobile menu when clicking nav link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      burger.classList.remove("toggle");
    });
  });
}

// ==========================================================================
// 3. PHOTO GALLERY & LIGHTBOX
// ==========================================================================
function filterGallery(category) {
  activeFilter = category;
  
  // Update active buttons
  const buttons = document.querySelectorAll(".gallery-filter .filter-btn");
  buttons.forEach(btn => {
    btn.classList.remove("active");
  });
  
  // Highlight clicked button
  if (category === 'all') document.getElementById("filter-all").classList.add("active");
  if (category === 'exterior') document.getElementById("filter-ext").classList.add("active");
  if (category === 'rooms') document.getElementById("filter-rooms").classList.add("active");
  if (category === 'kitchen') document.getElementById("filter-kitchen").classList.add("active");

  const items = document.querySelectorAll("#photo-gallery .gallery-item");
  items.forEach((item, idx) => {
    const itemCategory = item.getAttribute("data-category");
    if (category === 'all' || itemCategory === category) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
}

function openLightbox(index) {
  currentImageIndex = index;
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-image");
  const caption = document.getElementById("lightbox-caption");

  if (!modal || !img || !caption) return;

  img.src = galleryImages[currentImageIndex].src;
  caption.textContent = galleryImages[currentImageIndex].caption;
  modal.classList.add("active");

  // Prevent scroll when lightbox is open
  document.body.style.overflow = "hidden";

  // Keyboard navigation
  document.addEventListener("keydown", handleLightboxKeys);
}

function closeLightbox() {
  const modal = document.getElementById("lightbox-modal");
  if (modal) {
    modal.classList.remove("active");
  }
  document.body.style.overflow = "auto";
  document.removeEventListener("keydown", handleLightboxKeys);
}

function prevLightbox() {
  // Find previous image that fits active filter
  let index = currentImageIndex;
  do {
    index = (index - 1 + galleryImages.length) % galleryImages.length;
  } while (activeFilter !== 'all' && galleryImages[index].category !== activeFilter && index !== currentImageIndex);
  
  openLightbox(index);
}

function nextLightbox() {
  // Find next image that fits active filter
  let index = currentImageIndex;
  do {
    index = (index + 1) % galleryImages.length;
  } while (activeFilter !== 'all' && galleryImages[index].category !== activeFilter && index !== currentImageIndex);
  
  openLightbox(index);
}

function handleLightboxKeys(e) {
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") prevLightbox();
  if (e.key === "ArrowRight") nextLightbox();
}

// ==========================================================================
// 4. BOOKING & DYNAMIC PRICE CALCULATOR
// ==========================================================================
function initCalculatorDates() {
  const checkInInput = document.getElementById("check-in");
  const checkOutInput = document.getElementById("check-out");

  if (!checkInInput || !checkOutInput) return;

  // Set check-in to today
  const today = new Date();
  const yyyy = today.getFullYear();
  let mm = today.getMonth() + 1;
  let dd = today.getDate();

  if (mm < 10) mm = '0' + mm;
  if (dd < 10) dd = '0' + dd;

  checkInInput.min = `${yyyy}-${mm}-${dd}`;
  checkInInput.value = `${yyyy}-${mm}-${dd}`;

  // Set check-out to tomorrow
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  let t_mm = tomorrow.getMonth() + 1;
  let t_dd = tomorrow.getDate();

  if (t_mm < 10) t_mm = '0' + t_mm;
  if (t_dd < 10) t_dd = '0' + t_dd;

  checkOutInput.min = `${yyyy}-${mm}-${t_dd}`;
  checkOutInput.value = `${yyyy}-${t_mm}-${t_dd}`;
}

function selectRoomType(type) {
  const roomSelect = document.getElementById("room-type");
  const guestsSelect = document.getElementById("guests");
  
  if (roomSelect) {
    roomSelect.value = type;
    if (type === 'double' && guestsSelect) {
      guestsSelect.value = "2";
    } else if (type === 'triple' && guestsSelect) {
      guestsSelect.value = "3";
    }
    calculatePrice();
  }
}

function calculatePrice() {
  const roomType = document.getElementById("room-type")?.value || 'double';
  const checkInStr = document.getElementById("check-in")?.value;
  const checkOutStr = document.getElementById("check-out")?.value;
  const guests = parseInt(document.getElementById("guests")?.value || '2', 10);

  // Text Elements
  const summaryRoom = document.getElementById("summary-room");
  const summaryRate = document.getElementById("summary-rate");
  const summaryNights = document.getElementById("summary-nights");
  const summaryTotal = document.getElementById("summary-total");

  if (!checkInStr || !checkOutStr) return;

  // Base Prices logic (UAH per night)
  // Flat rates: double = 600, triple = 800
  let rate = 0;
  if (roomType === 'double') {
    rate = 600;
  } else { // triple
    rate = 800;
  }

  // Calculate nights
  const checkInDate = new Date(checkInStr);
  const checkOutDate = new Date(checkOutStr);
  
  // Set minimum checkout date to check-in + 1 day
  const minCheckOutDate = new Date(checkInDate);
  minCheckOutDate.setDate(minCheckOutDate.getDate() + 1);
  const minCheckOutStr = minCheckOutDate.toISOString().split('T')[0];
  document.getElementById("check-out").min = minCheckOutStr;

  let nights = 0;
  if (checkOutDate > checkInDate) {
    const diffTime = Math.abs(checkOutDate - checkInDate);
    nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  } else {
    // Correct checkout date if user set it before check-in
    document.getElementById("check-out").value = minCheckOutStr;
    nights = 1;
  }

  const total = rate * nights;

  // Update Summary UI
  if (summaryRoom) {
    summaryRoom.textContent = roomType === 'double' ? 'Двомісний Стандарт' : 'Тримісний Сімейний';
  }
  if (summaryRate) summaryRate.textContent = `${rate} грн`;
  if (summaryNights) summaryNights.textContent = `${nights} ${getNightsDeclension(nights)}`;
  if (summaryTotal) summaryTotal.textContent = `${total} грн`;

  // Build Viber Direct Booking Link
  const formattedCheckIn = formatDateUk(checkInDate);
  const formattedCheckOut = formatDateUk(checkOutDate);
  const roomName = roomType === 'double' ? 'двомісний стандарт' : 'тримісний сімейний';
  
  const textMsg = `Вітаю! Цікавить бронювання: номер "${roomName}" з ${formattedCheckIn} по ${formattedCheckOut} (${nights} діб) на ${guests} осіб. Розрахункова вартість: ${total} грн. Чи є вільні місця?`;
  const encodedMsg = encodeURIComponent(textMsg);

  const viberBtn = document.getElementById("viber-book-btn");
  if (viberBtn) {
    viberBtn.href = `viber://chat?number=%2B380968224838`;
    
    viberBtn.onclick = (e) => {
      navigator.clipboard.writeText(textMsg).then(() => {
        alert("Деталі бронювання скопійовано в буфер обміну! Ви можете вставити їх у чат Viber.");
      }).catch(err => {
        console.error('Помилка копіювання: ', err);
      });
    };
  }

  // Build Booking.com Direct Booking Link
  const bookingBtn = document.getElementById("booking-book-btn");
  if (bookingBtn) {
    const room1Param = Array(guests).fill('A').join(',');
    bookingBtn.href = `https://www.booking.com/hotel/ua/kozats-kii-dvorik.uk.html?aid=331505;label=kozats-kii-dvorik;checkin=${checkInStr};checkout=${checkOutStr};group_adults=${guests};no_rooms=1;room1=${room1Param};req_adults=${guests};req_children=0`;
  }

  // Sticky Viber Button Logic
  const stickyViberBtn = document.getElementById("sticky-viber-btn");
  if (stickyViberBtn) {
    stickyViberBtn.href = `viber://chat?number=%2B380968224838`;
    stickyViberBtn.onclick = (e) => {
      navigator.clipboard.writeText(textMsg).then(() => {
        alert("Деталі бронювання скопійовано в буфер обміну! Ви можете вставити їх у чат Viber.");
      }).catch(err => {
        console.error('Помилка копіювання: ', err);
      });
    };
  }
}

// Nights declension helper in Ukrainian (доба, доби, діб)
function getNightsDeclension(number) {
  const lastDigit = number % 10;
  const lastTwoDigits = number % 100;
  
  if (lastTwoDigits >= 11 && lastTwoDigits <= 19) {
    return 'діб';
  }
  if (lastDigit === 1) {
    return 'доба';
  }
  if (lastDigit >= 2 && lastDigit <= 4) {
    return 'доби';
  }
  return 'діб';
}

// Formatting dates to DD.MM.YYYY
function formatDateUk(date) {
  let dd = date.getDate();
  let mm = date.getMonth() + 1;
  const yyyy = date.getFullYear();

  if (dd < 10) dd = '0' + dd;
  if (mm < 10) mm = '0' + mm;

  return `${dd}.${mm}.${yyyy}`;
}

// ==========================================================================
// 5. SCROLL ACTIVE NAV LINK HIGHLIGHT & SCROLL EFFECTS
// ==========================================================================
function initScrollSpy() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let currentId = "";
    const scrollPosition = window.scrollY + 100; // Offset for header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });
}
