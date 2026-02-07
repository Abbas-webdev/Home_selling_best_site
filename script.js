
AOS.init();
const mainNav = document.getElementById('mainNav');
const navContainer = document.getElementById('navContainer');

window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
        mainNav.classList.remove('py-6');
        mainNav.classList.add('py-1');
    } else {
        mainNav.classList.add('py-6');
        mainNav.classList.remove('py-2');
    }
});

// Dropdown Elementləri
const dropdownBtn = document.getElementById('dropdownBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

// Klik edəndə aç/bağla
dropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdownMenu.classList.toggle('dropdown-hidden');
});

// Kənara klikləyəndə dropdown bağlansın
window.addEventListener('click', () => {
    if (!dropdownMenu.classList.contains('dropdown-hidden')) {
        dropdownMenu.classList.add('dropdown-hidden');
    }
});

// Mobil Menyu Kodları
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const sideMenu = document.getElementById('sideMenu');
const menuContent = document.getElementById('menuContent');

openMenu.addEventListener('click', () => {
    sideMenu.classList.remove('hidden');
    setTimeout(() => menuContent.classList.remove('translate-x-full'), 10);
});

const closeMenuFunc = () => {
    menuContent.classList.add('translate-x-full');
    setTimeout(() => sideMenu.classList.add('hidden'), 300);
};

closeMenu.addEventListener('click', closeMenuFunc);
sideMenu.addEventListener('click', (e) => {
    if (e.target === sideMenu) closeMenuFunc();
});

// cart_data basladi
let carts = document.getElementById('carts')

function allData(arr) {
    carts.innerHTML = ''
    arr.map(item => {
        carts.innerHTML += `
            <div class="swiper-slide">
                <div class="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300">
                    <div class="relative h-64 overflow-hidden">
                        <img src="${item.image}" alt="Property" class="w-full h-full object-cover">
                    </div>
                    <div class="p-8">
                        <p class="text-[#005555] text-xl font-bold mb-2">${item.price}</p>
                        <p class="text-gray-400 text-xs mb-1">${item.address}</p>
                        <h3 class="text-lg font-bold text-gray-800 mb-4">${item.location}</h3>
                        <div class="flex items-center gap-4 text-gray-500 text-sm mb-6">
                            <span><i class="fas fa-bed"></i> ${item.beds}</span>
                            <span><i class="fas fa-bath"></i> ${item.baths}</span>
                        </div>
                        <a href="#" class="inline-block bg-[#005555] text-white px-6 py-2 rounded-full text-sm font-medium">See details</a>
                    </div>
                </div>
            </div>
        `
    })

    // Bax, bu Swiper-in öz özəlliyidir (CDN-i işlədən budur):
    new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 25,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
}

allData(propertyData);

// cart_data bitti

// user data cart basladi
let carts1 = document.getElementById('carts1')

function allData1(arr1) {
    carts1.innerHTML = ''
    arr1.map(item => {
        carts1.innerHTML += `
              <div class="swiper-slide">
                    <img src="${item.image}" alt="Dave Smith"
                        class="w-24 h-24 rounded-full mb-6 object-cover shadow-lg">
                        <div class="flex text-yellow-400 mb-4 text-sm">
                            <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i
                                class="fas fa-star"></i><i class="fas fa-star"></i>
                        </div>
                        <h3 class="text-xl font-bold text-[#00204a] mb-4">${item.name}</h3>
                        <p class="text-gray-500 italic leading-relaxed mb-6">${item.text}</p>
                        <p class="text-gray-400 text-xs font-medium">${item.position}</p>
                </div>
        `
    })

    new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 25,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });
}

allData1(testimonialData)

// user data cart bitti

// our agents carts basladi
let carts2 = document.getElementById('carts2')

function allData2(arr2) {
    carts2.innerHTML = ''
    arr2.map(item => {
        carts2.innerHTML += `
            <div class="swiper-slide h-auto">
                <div class="h-full bg-white p-10 rounded-xl shadow-sm border border-gray-50 hover:shadow-2xl transition duration-300 h-full flex flex-col justify-between ">
                    <img src="${item.image}" alt="James Doe" class="w-24 h-24 rounded-full mx-auto mb-6 object-cover border-4 border-gray-50">
                        <h4 class="text-xl font-bold text-gray-800">${item.name}</h4>
                        <p class="text-gray-400 text-xs mb-6 font-medium uppercase tracking-wider">${item.position}</p>
                        <p class="text-gray-500 text-sm leading-relaxed mb-8">${item.bio}</p>
                        <div class="flex justify-center gap-3">
                            <a href="#"
                                class="w-10 h-10 rounded-full bg-[#00204a] text-white flex items-center justify-center hover:bg-[#005555] transition"><i
                                    class="fab fa-twitter"></i></a>
                            <a href="#"
                                class="w-10 h-10 rounded-full bg-[#00204a] text-white flex items-center justify-center hover:bg-[#005555] transition"><i
                                    class="fab fa-facebook-f"></i></a>
                            <a href="#"
                                class="w-10 h-10 rounded-full bg-[#00204a] text-white flex items-center justify-center hover:bg-[#005555] transition"><i
                                    class="fab fa-linkedin-in"></i></a>
                            <a href="#"
                                class="w-10 h-10 rounded-full bg-[#00204a] text-white flex items-center justify-center hover:bg-[#005555] transition"><i
                                    class="fab fa-instagram"></i></a>
                        </div>
                </div>
            </div>
        `
    })

    new Swiper(".mySwiper", {
        slidesPerView: 3,
        spaceBetween: 25,
        pagination: { el: ".swiper-pagination", clickable: true },
        breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
            
        }
    });
}

allData2(agentsData)
// our agents carts bitti

//headerin bacrounimage basladi
new Swiper(".heroSwiper", {
    effect: "fade",              // Şəkillər bir-birinin içinə ərisin (Fade effect)
    speed: 1000,                 // Dəyişmə sürəti (1 saniyə ərzində yumşaq keçid)
    autoplay: {
        delay: 3000,             // 3 saniyədən bir dəyişsin
        disableOnInteraction: false, // İstifadəçi toxunsa belə dayanmasın
    },
    allowTouchMove: false,       // İstifadəçi əli ilə sürüşdürə bilməsin (Yalnız fon olsun)
});
// headerin bacrounimage bitti 