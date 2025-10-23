document.querySelectorAll(".drop-down").forEach(menu => {
    menu.querySelectorAll("li").forEach((item, index) => {
        item.style.transitionDelay = `${(index + 1) * 0.1}s`;
    });
});


// ____________mainslider___________

const games = [
  {
    title: "Elden Ring",
    src: "pic2/wp11286170-elden-ring-4k-wallpapers.jpg",
    description: "Elden Ring is a massive open-world RPG where you explore the Lands Between, uncover hidden secrets, and face powerful bosses in a dark fantasy world."
  },
  {
    title: "Cyberpunk 2077",
    src: "pic2/wp6195888-cyberpunk-aesthetic-4k-wallpapers.png",
    description: "Step into Night City as V, a mercenary navigating a futuristic world of cyberware, crime, and choices that shape your story."
  },
  {
    title: "God of War",
    src: "pic2/wp2625111-god-of-war-4-wallpaper-hd.jpg",
    description: "Join Kratos and his son Atreus on a journey through Norse mythology, battling gods and monsters while discovering the meaning of family."
  },
  {
    title: "The Witcher 3",
    src: "pic2/wp7233644-minimalist-desktop-ps4-wallpapers.jpg",
    description: "Play as Geralt of Rivia, a monster hunter exploring a vast open world filled with dangerous creatures, political intrigue, and tough choices."
  },
  {
    title: "Horizon Zero Dawn",
    src: "pic2/wp1897918-horizon-zero-dawn-wallpapers.jpg",
    description: "Follow Aloy, a skilled hunter, as she fights robotic beasts and uncovers the mysteries of a world ruled by machines."
  },
  {
    title: "Red Dead Redemption 2",
    src: "pic2/wp3770498-red-dead-redemption-2-4k-wallpapers.jpg",
    description: "Experience the story of Arthur Morgan, an outlaw struggling with loyalty and survival in the fading days of the Wild West."
  }
];

const wrapper = document.getElementById("swiper-wrapper");
const thumbs = document.getElementById("thumbs");

games.forEach(game => {
  wrapper.insertAdjacentHTML("beforeend", `
    <div class="swiper-slide">
      <img src="${game.src}" alt="${game.title}">
      <div class="game-info">
        <strong>${game.title}</strong>
        <span>${game.description}</span>
        <div class="buttons">
          <button class="buy-btn" data-title="${game.title}" data-src="${game.src}">Buy</button>
        </div>
      </div>
    </div>
  `);

  thumbs.insertAdjacentHTML("beforeend", `
    <div class="thumb">
      <img src="${game.src}" alt="${game.title}">
      <div class="thumb-title">${game.title}</div>
    </div>
  `);
});

const swiper = new Swiper(".mySwiper", {
  spaceBetween: 30,
  centeredSlides: true,
  autoplay: { delay: 3000, disableOnInteraction: false },
  pagination: { el: ".swiper-pagination", clickable: true },
  on: {
    slideChange: () => {
      document.querySelectorAll(".thumb").forEach((t, i) =>
        t.classList.toggle("active", i === swiper.realIndex)
      );
    }
  }
});

document.querySelectorAll(".thumb").forEach((t, i) => {
  t.addEventListener("click", () => swiper.slideTo(i));
});

document.querySelector(".thumb").classList.add("active");

// _____________top-sellers swiper_____________

const games2 = [
  {
    title: "Elden Ring",
    src: "pic2/wp11286170-elden-ring-4k-wallpapers.jpg",
    price: "$59.99",
    discount: "$39.99"
  },
  {
    title: "Cyberpunk 2077",
    src: "pic2/wp6195888-cyberpunk-aesthetic-4k-wallpapers.png",
    price: "$49.99",
    discount: "$29.99"
  },
  {
    title: "God of War",
    src: "pic2/wp2625111-god-of-war-4-wallpaper-hd.jpg",
    price: "$39.99",
    discount: "$19.99"
  },
  {
    title: "The Witcher 3",
    src: "pic2/wp7233644-minimalist-desktop-ps4-wallpapers.jpg",
    price: "$29.99",
    discount: "$14.99"
  },
  {
    title: "Horizon Zero Dawn",
    src: "pic2/wp1897918-horizon-zero-dawn-wallpapers.jpg",
    price: "$34.99",
    discount: "$19.99"
  },
  {
    title: "Red Dead Redemption 2",
    src: "pic2/wp3770498-red-dead-redemption-2-4k-wallpapers.jpg",
    price: "$54.99",
    discount: "$34.99"
  },
  {
    title: "Elden Ring",
    src: "pic2/wp11286170-elden-ring-4k-wallpapers.jpg",
    price: "$59.99",
    discount: "$39.99"
  },
  {
    title: "Cyberpunk 2077",
    src: "pic2/wp6195888-cyberpunk-aesthetic-4k-wallpapers.png",
    price: "$49.99",
    discount: "$29.99"
  },
  {
    title: "God of War",
    src: "pic2/wp2625111-god-of-war-4-wallpaper-hd.jpg",
    price: "$39.99",
    discount: "$19.99"
  },
  {
    title: "The Witcher 3",
    src: "pic2/wp7233644-minimalist-desktop-ps4-wallpapers.jpg",
    price: "$29.99",
    discount: "$14.99"
  }
];

const topWrapper = document.getElementById("top-sellers-wrapper");

games2.forEach(game => {
  topWrapper.insertAdjacentHTML("beforeend", `
    <div class="swiper-slide">
      <div class="card">
        <img src="${game.src}" alt="${game.title}">
        <div class="title">${game.title}</div>
        <div class="price-box">
          <span class="old-price">${game.price}</span>
          <span class="discount">${game.discount}</span>
        </div>
        <div class="action-buttons">
          <button class="action-btn buy-btn" data-title="${game.title}" data-src="${game.src}">Buy</button>
        </div>
      </div>
    </div>
  `);
});

const topSellersSwiper = new Swiper(".topSellersSwiper", {
  slidesPerView: 5,
  spaceBetween: 20,
  navigation: {
    nextEl: "#topNext",
    prevEl: "#topPrev",
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    320: { slidesPerView: 1.5 },
    480: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
    1280: { slidesPerView: 5 },
  },
});

/* ______________divided-section______________ */

const games3 = [
  {
    title: "Elden Ring",
    src: "pic2/wp11286170-elden-ring-4k-wallpapers.jpg",
    description: "Elden Ring is a massive open-world RPG where you explore the Lands Between, uncover hidden secrets, and face powerful bosses in a dark fantasy world."
  },
  {
    title: "Cyberpunk 2077",
    src: "pic2/wp6195888-cyberpunk-aesthetic-4k-wallpapers.png",
    description: "Step into Night City as V, a mercenary navigating a futuristic world of cyberware, crime, and choices that shape your story."
  },
  {
    title: "God of War",
    src: "pic2/wp2625111-god-of-war-4-wallpaper-hd.jpg",
    description: "Join Kratos and his son Atreus on a journey through Norse mythology, battling gods and monsters while discovering the meaning of family."
  },
  {
    title: "The Witcher 3",
    src: "pic2/wp7233644-minimalist-desktop-ps4-wallpapers.jpg",
    description: "Play as Geralt of Rivia, a monster hunter exploring a vast open world filled with dangerous creatures, political intrigue, and tough choices."
  },
  {
    title: "Horizon Zero Dawn",
    src: "pic2/wp1897918-horizon-zero-dawn-wallpapers.jpg",
    description: "Follow Aloy, a skilled hunter, as she fights robotic beasts and uncovers the mysteries of a world ruled by machines."
  }
];

const ips = document.getElementById("div-games");
games3.forEach(game => {
  ips.insertAdjacentHTML("beforeend", `
    <div class="thumb2">
      <img src="${game.src}" alt="${game.title}">
      <div class="thumb2-title">${game.title}</div>
    </div>
  `);
});

const ips2 = document.getElementById("div-games2");
games3.forEach(game => {
  ips2.insertAdjacentHTML("beforeend", `
    <div class="thumb2">
      <img src="${game.src}" alt="${game.title}">
      <div class="thumb2-title">${game.title}</div>
    </div>
  `);
});

const ips3 = document.getElementById("div-games3");
games3.forEach(game => {
  ips3.insertAdjacentHTML("beforeend", `
    <div class="thumb2">
      <img src="${game.src}" alt="${game.title}">
      <div class="thumb2-title">${game.title}</div>
    </div>
  `);
});

// ______________Trending Now_____________

const topTrending = document.getElementById("top-trending-wrapper");

games2.forEach(game => {
  topTrending.insertAdjacentHTML("beforeend", `
    <div class="swiper-slide">
      <div class="card">
        <img src="${game.src}" alt="${game.title}">
        <div class="title">${game.title}</div>
        <div class="price-box">
          <span class="old-price">${game.price}</span>
          <span class="discount">${game.discount}</span>
        </div>
        <div class="action-buttons">
          <button class="action-btn buy-btn" data-title="${game.title}" data-src="${game.src}">Buy</button>
        </div>
      </div>
    </div>
  `);
});

const toptrendingSwiper = new Swiper(".toptrendingSwiper", {
  slidesPerView: 5,
  spaceBetween: 20,
  navigation: {
    nextEl: "#topNext",
    prevEl: "#topPrev",
  },
  autoplay: {
    delay: 2500,
    disableOnInteraction: false,
  },
  breakpoints: {
    320: { slidesPerView: 1.5 },
    480: { slidesPerView: 2 },
    768: { slidesPerView: 3 },
    1024: { slidesPerView: 4 },
    1280: { slidesPerView: 5 },
  },
});




// ____________ Add to Library __________


document.addEventListener("click", (e) => {
  if (e.target.classList.contains("buy-btn")) {
    const title = e.target.getAttribute("data-title");
    const src = e.target.getAttribute("data-src");

    let library = JSON.parse(localStorage.getItem("library")) || [];

    const exists = library.some((g) => g.title === title);
    if (!exists) {
      library.push({ title, src });
      localStorage.setItem("library", JSON.stringify(library));
      showMessage(`${title} has been added to your library`, "success");
    } else {
      showMessage(`${title} is already in your Library`, "error");
    }
  }
});



function showMessage(text, type = "success") {
  const box = document.getElementById("message-box");
  box.textContent = text;
  box.style.background = type === "success" ? "rgba(255, 255, 255, 0.2)" : "rgba(200, 0, 0, 0.3)";
  box.classList.remove("hidden");
  box.classList.add("show");

  setTimeout(() => {
    box.classList.remove("show");
    setTimeout(() => box.classList.add("hidden"), 400);
  }, 2000);
}

