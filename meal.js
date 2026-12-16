tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
      colors: {
        obsidian: '#090506',
        maroon: {
          950: '#140609',
          900: '#21090f',
          800: '#330e17',
          700: '#4a1522',
        },
        rosegold: {
          200: '#f7d8cc',
          300: '#eab8a6',
          400: '#d89b84',
          500: '#c47e65',
          600: '#9e5d46',
        }
      },
      boxShadow: {
        'rosegold-glow': '0 0 24px -4px rgba(216, 155, 132, 0.28)',
        'rosegold-sm': '0 0 12px -2px rgba(216, 155, 132, 0.22)',
      }
    }
  }
};

/**
 * Storage Keys & Constants
 */
const STORAGE_KEYS = {
  RECIPES: 'kusina_palengke_recipes_v1',
  WEEK_PLAN: 'kusina_palengke_week_plan_v1',
  GROCERY: 'kusina_palengke_grocery_v1',
  ACTIVE_TAB: 'kusina_palengke_active_tab_v1',
};

const DAYS = ['Lunes', 'Martes', 'Miyerkules', 'Huwebes', 'Biyernes', 'Sabado', 'Linggo'];
const MEAL_SLOTS = [
  { key: 'almusal', label: 'Almusal', icon: '🌅' },
  { key: 'tanghalian', label: 'Tanghalian', icon: '☀️' },
  { key: 'hapunan', label: 'Hapunan', icon: '🌙' },
];

const GROCERY_CATEGORIES = [
  'Karne, Isda at Manok',
  'Gulay at Prutas',
  'Pantry at Pampalasa',
  'PCOS Staples',
];

/**
 * Default Built-in Filipino Ulam Recipes + PCOS-Friendly Recipes
 * Each ingredient has name, qty, and market category for seamless Grocery integration.
 */
const DEFAULT_RECIPES = [
  {
    id: 'tinola',
    name: 'Tinola (Chicken Tinola)',
    category: 'Classic',
    cookTime: '40 mins',
    summary: 'Malinamnam at mainit na sabaw ng manok na may luya, sayote o papaya, at dahon ng malunggay.',
    ingredients: [
      { name: 'Manok (cut for tinola)', qty: '1 kg', cat: 'Karne, Isda at Manok' },
      { name: 'Sayote o hilaw na papaya', qty: '2 pcs', cat: 'Gulay at Prutas' },
      { name: 'Dahon ng malunggay', qty: '2 tasang dahon', cat: 'Gulay at Prutas' },
      { name: 'Luya (hiniwang manipis)', qty: '1 thumb-size', cat: 'Gulay at Prutas' },
      { name: 'Bawang (tinadtad)', qty: '4 cloves', cat: 'Gulay at Prutas' },
      { name: 'Sibuyas (hiniwa)', qty: '1 pc', cat: 'Gulay at Prutas' },
      { name: 'Patis o asin', qty: '2 tbsp', cat: 'Pantry at Pampalasa' },
      { name: 'Tubig', qty: '5 tasang tubig', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Igisa ang luya, bawang, at sibuyas sa kaunting mantika hanggang bumango.',
      'Ilagay ang manok at igisa hanggang bahagyang magbago ang kulay.',
      'Timplahan ng patis o asin, haluin, at ibuhos ang tubig. Pakuluan at alisin ang scum o bula sa ibabaw.',
      'Hinaan ang apoy at pakuluan hanggang lumambot ang manok (mga 25–30 minuto).',
      'Ilagay ang sayote o papaya at lutuin hanggang maluto pero medyo lutong pa rin.',
      'Patayin ang apoy, ihulog ang dahon ng malunggay, takpan ng 1–2 minuto, at ihain nang mainit.'
    ]
  },
  {
    id: 'sinigang',
    name: 'Sinigang (Baboy o Hipon)',
    category: 'Classic',
    cookTime: '45 mins',
    summary: 'Maasim at nakakaganang sabaw na may sampalok o sinigang mix, labanos, sitaw, at kangkong.',
    ingredients: [
      { name: 'Liempo o buto-buto ng baboy (o hipon)', qty: '750g', cat: 'Karne, Isda at Manok' },
      { name: 'Sinigang sa sampalok mix o sariwang sampalok', qty: '1 pack', cat: 'Pantry at Pampalasa' },
      { name: 'Labanos (hiniwa)', qty: '1 pc', cat: 'Gulay at Prutas' },
      { name: 'Sitaw (pinutol)', qty: '1 tali', cat: 'Gulay at Prutas' },
      { name: 'Kangkong', qty: '1 tali', cat: 'Gulay at Prutas' },
      { name: 'Kamatis', qty: '2 pcs', cat: 'Gulay at Prutas' },
      { name: 'Sibuyas', qty: '1 pc', cat: 'Gulay at Prutas' },
      { name: 'Patis at paminta', qty: 'to taste', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Sa kaldero, ilagay ang baboy, kamatis, sibuyas, at sapat na tubig. Pakuluan at tanggalin ang bula.',
      'Hinaan ang apoy at pakuluan ang baboy hanggang lumambot.',
      'Ilagay ang labanos at sitaw; pakuluan ng 4–5 minuto.',
      'Idagdag ang asim mula sa sampalok o sinigang mix, at timplahan ng patis at paminta ayon sa gustong asim at alat.',
      'Kung hipon ang gamit, ilagay ito sa huling 3–4 minuto upang hindi tumigas.',
      'Ihulog ang kangkong, patayin ang apoy, at hayaang maluto sa natitirang init bago ihain.'
    ]
  },
  {
    id: 'nilaga',
    name: 'Nilaga (Baka o Baboy)',
    category: 'Classic',
    cookTime: '60 mins',
    summary: 'Malinaw at malinamnam na sabaw na may patatas, repolyo, saging na saba o mais, at buong paminta.',
    ingredients: [
      { name: 'Baka o baboy (pang-nilaga)', qty: '1 kg', cat: 'Karne, Isda at Manok' },
      { name: 'Patatas (hiniwa)', qty: '2 pcs', cat: 'Gulay at Prutas' },
      { name: 'Repolyo (hiniwa)', qty: '1/2 pc', cat: 'Gulay at Prutas' },
      { name: 'Saging na saba o mais', qty: '2 pcs', cat: 'Gulay at Prutas' },
      { name: 'Sibuyas', qty: '1 pc', cat: 'Gulay at Prutas' },
      { name: 'Buong paminta', qty: '1 tsp', cat: 'Pantry at Pampalasa' },
      { name: 'Patis o asin', qty: 'to taste', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Pakuluan ang karne ng baka o baboy sa tubig kasama ang sibuyas at buong paminta; alisin ang lumulutang na bula.',
      'Pakuluan sa mahinang apoy hanggang lumambot nang husto ang karne.',
      'Ilagay ang saba o mais at pakuluan ng 6–8 minuto.',
      'Idagdag ang patatas at timplahan ng patis o asin.',
      'Kapag malambot na ang patatas, ilagay ang repolyo at lutuin ng 2–3 minuto lang.',
      'Ihain nang mainit kasama ang sawsawang patis na may sili at kalamansi.'
    ]
  },
  {
    id: 'ginisang-sayote',
    name: 'Ginisang Sayote',
    category: 'Classic',
    cookTime: '20 mins',
    summary: 'Mabilis, magaan, at masustansyang ginisang sayote na may giniling na baboy o hipon/itlog.',
    ingredients: [
      { name: 'Sayote (binalatan at hiniwa)', qty: '3 pcs', cat: 'Gulay at Prutas' },
      { name: 'Giniling na baboy o hipon (o 2 itlog)', qty: '200g', cat: 'Karne, Isda at Manok' },
      { name: 'Bawang', qty: '4 cloves', cat: 'Gulay at Prutas' },
      { name: 'Sibuyas', qty: '1 pc', cat: 'Gulay at Prutas' },
      { name: 'Kamatis', qty: '2 pcs', cat: 'Gulay at Prutas' },
      { name: 'Patis at paminta', qty: 'to taste', cat: 'Pantry at Pampalasa' },
      { name: 'Mantika', qty: '1.5 tbsp', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Igisa ang bawang, sibuyas, at kamatis sa mantika hanggang lumambot ang kamatis.',
      'Ilagay ang giniling na baboy o hipon at lutuin hanggang pumula o maluto.',
      'Timplahan ng kaunting patis at paminta.',
      'Ilagay ang hiniwang sayote at haluin nang maigi; magdagdag ng 2–4 kutsarang tubig kung kinakailangan.',
      'Takpan at lutuin sa katamtamang apoy ng 5–7 minuto hanggang lumambot ang sayote pero hindi durog.'
    ]
  },
  {
    id: 'hamonado',
    name: 'Hamonado (Pineapple Glazed Pork/Chicken)',
    category: 'Classic',
    cookTime: '45 mins',
    summary: 'Matamis-malinamnam na hamonado na may pinya, toyo, bawang, at paminta.',
    ingredients: [
      { name: 'Kasim/liempo ng baboy o hita ng manok', qty: '800g', cat: 'Karne, Isda at Manok' },
      { name: 'Pineapple juice at chunks', qty: '1 can (227g–567g)', cat: 'Gulay at Prutas' },
      { name: 'Toyo', qty: '3 tbsp', cat: 'Pantry at Pampalasa' },
      { name: 'Brown sugar', qty: '2–3 tbsp', cat: 'Pantry at Pampalasa' },
      { name: 'Bawang (tinadtad)', qty: '5 cloves', cat: 'Gulay at Prutas' },
      { name: 'Pamintang durog', qty: '1/2 tsp', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Igisa ang bawang sa kaunting mantika hanggang maging light golden.',
      'Ilagay ang karne at i-sear hanggang magkaroon ng magandang kulay.',
      'Ibuhos ang toyo at pineapple juice; haluin at pakuluan.',
      'Hinaan ang apoy, takpan, at lutuin hanggang lumambot ang karne.',
      'Ilagay ang brown sugar, paminta, at pineapple chunks; pakuluan nang walang takip hanggang lumapot ang glaze.',
      'Tikman at balansehin ang alat at tamis bago ihain.'
    ]
  },
  {
    id: 'adobo',
    name: 'Adobo (Classic Filipino Adobo)',
    category: 'Classic',
    cookTime: '45 mins',
    summary: 'Pambansang ulam na pinakuluan sa toyo, suka, bawang, dahon ng laurel, at paminta.',
    ingredients: [
      { name: 'Manok o baboy (liempo/kasim)', qty: '1 kg', cat: 'Karne, Isda at Manok' },
      { name: 'Toyo', qty: '1/3 cup', cat: 'Pantry at Pampalasa' },
      { name: 'Sukang puti o sukang paombong', qty: '1/4 cup', cat: 'Pantry at Pampalasa' },
      { name: 'Bawang (dinikdik)', qty: '6–8 cloves', cat: 'Gulay at Prutas' },
      { name: 'Dahon ng laurel', qty: '3 pcs', cat: 'Pantry at Pampalasa' },
      { name: 'Buong paminta', qty: '1 tsp', cat: 'Pantry at Pampalasa' },
      { name: 'Mantika', qty: '1 tbsp', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Pagsamahin ang karne, toyo, bawang, laurel, at paminta; i-marinate nang kahit 20–30 minuto.',
      'Sa kawali o kaldero, igisa ang bawang at karne sa mantika nang ilang minuto.',
      'Ibuhos ang pinagbabaran (marinade) at kaunting tubig kung kailangan; pakuluan at hinaan ang apoy.',
      'Kapag malambot na ang karne, ibuhos ang suka nang hindi hinahalo agad; hayaang kumulo nang 5–8 minuto.',
      'Haluin nang marahan at pakuluan hanggang mabawasan ang sarsa o lumabas ang mantika ayon sa gusto.'
    ]
  },
  {
    id: 'pcos-turmeric-chicken',
    name: 'PCOS Anti-Inflammatory Luya & Turmeric Chicken',
    category: 'PCOS-Friendly',
    cookTime: '30 mins',
    summary: 'Lean chicken breast/thigh na may luya, turmeric, garlic, at maraming non-starchy greens.',
    ingredients: [
      { name: 'Chicken breast o skinless thigh', qty: '600g', cat: 'Karne, Isda at Manok' },
      { name: 'Turmeric powder o sariwang luyang dilaw', qty: '1 tsp', cat: 'PCOS Staples' },
      { name: 'Luya at bawang', qty: '1 tbsp each', cat: 'Gulay at Prutas' },
      { name: 'Broccoli o bok choy', qty: '2 tasang hiniwa', cat: 'PCOS Staples' },
      { name: 'Olive oil o virgin coconut oil', qty: '1.5 tbsp', cat: 'PCOS Staples' },
      { name: 'Asin, paminta, at lemon/kalamansi', qty: 'to taste', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Igisa ang bawang, luya, at turmeric sa olive oil o VCO sa mahina hanggang katamtamang apoy.',
      'Ilagay ang manok at lutuin hanggang maluto at maging tender.',
      'Ilagay ang broccoli o bok choy at kaunting tubig; takpan ng 3–4 minuto para manatiling berde at high-fiber.',
      'Timplahan ng asin, paminta, at piga ng kalamansi o lemon bago ihain.'
    ]
  },
  {
    id: 'pcos-baked-bangus',
    name: 'PCOS Herb & Garlic Bangus w/ Steamed Veggies',
    category: 'PCOS-Friendly',
    cookTime: '25 mins',
    summary: 'Omega-3 rich bangus na may kamatis, sibuyas, bawang, at talong/okra—balanced at busog.',
    ingredients: [
      { name: 'Bangus (clean/slice)', qty: '2 pcs', cat: 'Karne, Isda at Manok' },
      { name: 'Kamatis, sibuyas, at bawang', qty: '2 tomatoes, 1 onion, 4 garlic', cat: 'Gulay at Prutas' },
      { name: 'Talong o okra', qty: '4 pcs', cat: 'PCOS Staples' },
      { name: 'Olive oil', qty: '1 tbsp', cat: 'PCOS Staples' },
      { name: 'Asin at paminta', qty: 'to taste', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Pahiran ng kaunting asin, paminta, at olive oil ang bangus.',
      'I-pan-sear o i-air-fry/bake sa 180°C ng 15–18 minuto hanggang lutong-luto.',
      'I-steam o i-grill ang talong o okra kasama ang hiniwang kamatis at sibuyas.',
      'Ihain ang bangus at gulay na may 1/2 cup brown rice o cauliflower rice kung nais.'
    ]
  },
  {
    id: 'pcos-ginisang-monggo-lean',
    name: 'PCOS Fiber-Rich Monggo w/ Spinach & Tinapa',
    category: 'PCOS-Friendly',
    cookTime: '40 mins',
    summary: 'Plant protein + fiber mula sa munggo at dahon ng malunggay/spinach, pinasarap ng konting tinapa.',
    ingredients: [
      { name: 'Munggo (balatong)', qty: '1 cup', cat: 'PCOS Staples' },
      { name: 'Tinapa flakes', qty: '100g', cat: 'Karne, Isda at Manok' },
      { name: 'Spinach o malunggay', qty: '2 cups', cat: 'Gulay at Prutas' },
      { name: 'Bawang, sibuyas, at kamatis', qty: '1 set', cat: 'Gulay at Prutas' },
      { name: 'Tubig at patis', qty: 'to taste', cat: 'Pantry at Pampalasa' },
    ],
    steps: [
      'Pakuluan ang munggo sa tubig hanggang lumambot at medyo malapot.',
      'Sa hiwalay na kawali, igisa ang bawang, sibuyas, kamatis, at tinapa flakes.',
      'Ihalo ang ginisa sa malambot na munggo, timplahan ng kaunting patis at paminta.',
      'Ilagay ang spinach o malunggay sa huling 1–2 minuto at patayin ang apoy.'
    ]
  }
];

/**
 * Default 7-day PCOS Schedule (using recipe IDs or descriptive PCOS meals)
 */
const DEFAULT_PCOS_WEEK = {
  Lunes: {
    almusal: '2 boiled/scrambled eggs + avocado slices + 1 slice whole-grain/seed toast',
    tanghalian: 'recipe:pcos-turmeric-chicken',
    hapunan: 'Ginisang Sayote (lean ground pork) + 1/2 cup brown/cauliflower rice'
  },
  Martes: {
    almusal: 'Greek yogurt / unsweetened soy yogurt + chia seeds + berries/sliced apple',
    tanghalian: 'recipe:pcos-baked-bangus',
    hapunan: 'Tinola (chicken breast/thigh, sayote, malunggay) + small rice portion'
  },
  Miyerkules: {
    almusal: 'Omelet with spinach, tomatoes & mushrooms + green tea/coffee (less sugar)',
    tanghalian: 'recipe:pcos-ginisang-monggo-lean',
    hapunan: 'Grilled fish/chicken + steamed sitaw & kalabasa'
  },
  Huwebes: {
    almusal: 'Chia pudding / rolled oats with cinnamon, nuts & boiled egg on side',
    tanghalian: 'Sinigang (lean pork/shrimp, labanos, kangkong, sitaw)',
    hapunan: 'recipe:pcos-turmeric-chicken'
  },
  Biyernes: {
    almusal: '2 eggs + sautéed kamatis & sibuyas + cucumber slices',
    tanghalian: 'recipe:pcos-baked-bangus',
    hapunan: 'Adobo (lean chicken/pork, more veggies on plate, controlled rice)'
  },
  Sabado: {
    almusal: 'Scrambled eggs w/ malunggay + nuts/seeds',
    tanghalian: 'recipe:pcos-ginisang-monggo-lean',
    hapunan: 'Nilaga (lean beef/pork, repolyo, patatas in moderation)'
  },
  Linggo: {
    almusal: '2 eggs + avocado + herbal/green tea',
    tanghalian: 'Tinola w/ extra malunggay & sayote',
    hapunan: 'recipe:pcos-baked-bangus'
  }
};

/**
 * Initial Weekly Plan (Lunes - Linggo)
 */
const DEFAULT_WEEK_PLAN = {
  Lunes: { almusal: 'Sinangag, Itlog at Kape', tanghalian: 'recipe:tinola', hapunan: 'recipe:ginisang-sayote' },
  Martes: { almusal: 'Pandesal at Kesong Puti', tanghalian: 'recipe:sinigang', hapunan: 'recipe:adobo' },
  Miyerkules: { almusal: 'Champorado o Oats', tanghalian: 'recipe:nilaga', hapunan: 'recipe:ginisang-sayote' },
  Huwebes: { almusal: '2 Fried Eggs & Kamatis', tanghalian: 'recipe:adobo', hapunan: 'recipe:tinola' },
  Biyernes: { almusal: 'Tapsilog / Lean Tapa & Egg', tanghalian: 'recipe:hamonado', hapunan: 'recipe:sinigang' },
  Sabado: { almusal: 'Garlic Rice & Daing/Tuyo', tanghalian: 'recipe:nilaga', hapunan: 'recipe:hamonado' },
  Linggo: { almusal: 'Pancake / Pandesal & Tsokolate', tanghalian: 'recipe:adobo', hapunan: 'recipe:tinola' },
};

/**
 * Initial Grocery Checklist Items
 */
const DEFAULT_GROCERY = [
  { id: 'g1', name: 'Manok (Tinola cut)', qty: '1 kg', cat: 'Karne, Isda at Manok', checked: false },
  { id: 'g2', name: 'Baboy (Liempo / Kasim)', qty: '1.5 kg', cat: 'Karne, Isda at Manok', checked: false },
  { id: 'g3', name: 'Sayote', qty: '3 pcs', cat: 'Gulay at Prutas', checked: false },
  { id: 'g4', name: 'Malunggay at Kangkong', qty: '1 tali each', cat: 'Gulay at Prutas', checked: false },
  { id: 'g5', name: 'Luya, Bawang, Sibuyas, Kamatis', qty: '1 pack each', cat: 'Gulay at Prutas', checked: false },
  { id: 'g6', name: 'Toyo, Suka, Patis, Sinigang Mix', qty: '1 each', cat: 'Pantry at Pampalasa', checked: false },
  { id: 'g7', name: 'Turmeric / Olive Oil / Chia Seeds', qty: '1 each', cat: 'PCOS Staples', checked: false },
];

/**
 * Application State
 */
let state = {
  recipes: [],
  weekPlan: {},
  grocery: [],
  activeTab: 'planner',
  recipeFilter: 'all',
  recipeSearch: '',
  mobileDay: 'Lunes',
  assignTarget: null, // { day, slot }
};

/**
 * Safe localStorage wrappers with try/catch
 */
function loadFromStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading localStorage:', err);
    return structuredClone(fallback);
  }
}

function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error('Error saving to localStorage:', err);
  }
}

/**
 * Show Toast Notification (replaces alert())
 */
function showToast(message, type = 'info') {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  const borderColor = type === 'success'
    ? 'border-emerald-400/50'
    : type === 'warn'
    ? 'border-amber-400/50'
    : 'border-rosegold-400/50';

  toast.className = `pointer-events-auto glass-panel ${borderColor} rounded-xl px-4 py-3 text-xs sm:text-sm text-white shadow-rosegold-glow flex items-center justify-between gap-3 transition-all duration-300`;
  toast.innerHTML = `<span>${escapeHTML(message)}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(8px)';
    setTimeout(() => toast.remove(), 250);
  }, 2800);
}

/**
 * Escape HTML to prevent XSS when rendering user inputs
 */
function escapeHTML(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

/**
 * Resolve meal value ("recipe:tinola" or plain text) into readable label & recipe object
 */
function resolveMealEntry(mealValue) {
  if (!mealValue) {
    return { isEmpty: true, label: 'Walang nakalagay', recipe: null };
  }
  if (mealValue.startsWith('recipe:')) {
    const id = mealValue.replace('recipe:', '');
    const found = state.recipes.find((r) => r.id === id);
    if (found) {
      return { isEmpty: false, label: found.name, recipe: found };
    }
    return { isEmpty: false, label: id, recipe: null };
  }
  return { isEmpty: false, label: mealValue, recipe: null };
}

/**
 * Tab Navigation Logic
 */
function setActiveTab(tabName) {
  state.activeTab = tabName;
  saveToStorage(STORAGE_KEYS.ACTIVE_TAB, tabName);

  document.querySelectorAll('.tab-panel').forEach((panel) => {
    panel.classList.toggle('hidden', panel.id !== `tab-${tabName}`);
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    const isActive = btn.dataset.tab === tabName;
    if (isActive) {
      btn.className = 'tab-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition cursor-pointer flex items-center gap-2 rosegold-btn shadow-rosegold-sm';
    } else {
      btn.className = 'tab-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition cursor-pointer flex items-center gap-2 bg-maroon-900/80 hover:bg-maroon-800 text-rosegold-200 border border-rosegold-400/20';
    }
  });
}

/**
 * Render Weekly Planner (Lunes to Linggo)
 */
function renderWeeklyPlanner() {
  // Mobile day pills
  const mobilePills = document.getElementById('mobileDayPills');
  mobilePills.innerHTML = DAYS.map((day) => {
    const active = state.mobileDay === day;
    return `
      <button type="button" data-mobile-day="${day}" class="mobile-day-btn px-3 py-1.5 rounded-lg text-xs font-semibold shrink-0 cursor-pointer transition ${
        active
          ? 'rosegold-btn'
          : 'bg-maroon-900 text-rosegold-200 border border-rosegold-400/20'
      }">
        ${day}
      </button>
    `;
  }).join('');

  const grid = document.getElementById('weeklyGrid');
  grid.innerHTML = DAYS.map((day) => {
    const dayMeals = state.weekPlan[day] || { almusal: '', tanghalian: '', hapunan: '' };
    const hideOnMobileClass = state.mobileDay === day ? '' : 'hidden lg:flex';

    const slotsHTML = MEAL_SLOTS.map((slot) => {
      const entry = resolveMealEntry(dayMeals[slot.key]);
      return `
        <div class="rounded-xl bg-obsidian/75 border border-rosegold-400/15 p-3 space-y-2">
          <div class="flex items-center justify-between text-xs text-rosegold-300/90 font-medium">
            <span>${slot.icon} ${slot.label}</span>
            <button type="button" data-assign-day="${day}" data-assign-slot="${slot.key}" class="assign-trigger text-[11px] text-rosegold-300 hover:text-white underline cursor-pointer">
              ${entry.isEmpty ? '+ Piliin' : 'Palitan'}
            </button>
          </div>
          <div class="text-xs sm:text-sm font-medium ${entry.isEmpty ? 'text-rosegold-200/40 italic' : 'text-white'}">
            ${escapeHTML(entry.label)}
          </div>
          ${
            entry.recipe
              ? `<div class="flex items-center gap-2 pt-0.5">
                   <button type="button" data-view-recipe="${entry.recipe.id}" class="view-recipe-btn text-[11px] px-2 py-0.5 rounded-md bg-maroon-800 hover:bg-maroon-700 text-rosegold-200 border border-rosegold-400/25 cursor-pointer">
                     Paano Lutuin
                   </button>
                   <button type="button" data-add-recipe-grocery="${entry.recipe.id}" class="add-recipe-grocery-btn text-[11px] px-2 py-0.5 rounded-md bg-maroon-900 hover:bg-maroon-800 text-rosegold-300 border border-rosegold-400/20 cursor-pointer">
                     + Market
                   </button>
                 </div>`
              : ''
          }
        </div>
      `;
    }).join('');

    return `
      <div class="${hideOnMobileClass} flex-col glass-card rounded-2xl p-4 space-y-3">
        <div class="flex items-center justify-between border-b border-rosegold-400/15 pb-2.5">
          <h3 class="font-serif text-lg font-bold text-rosegold-200">${day}</h3>
          <span class="text-[11px] px-2 py-0.5 rounded-full bg-maroon-800/80 text-rosegold-300 border border-rosegold-400/20">3 Meals</span>
        </div>
        <div class="space-y-2.5 flex-1">
          ${slotsHTML}
        </div>
      </div>
    `;
  }).join('');
}

/**
 * Build Recipe Card HTML (used in both Recipes tab and PCOS tab)
 */
function buildRecipeCardHTML(recipe) {
  const badgeClass =
    recipe.category === 'PCOS-Friendly'
      ? 'bg-emerald-950/80 text-emerald-200 border-emerald-400/35'
      : recipe.category === 'Custom'
      ? 'bg-rosegold-500/20 text-rosegold-200 border-rosegold-400/40'
      : 'bg-maroon-800/90 text-rosegold-200 border-rosegold-400/25';

  const ingredientsHTML = (recipe.ingredients || [])
    .map(
      (ing) => `
      <li class="flex items-start justify-between gap-2 text-xs sm:text-sm text-rosegold-100/90 py-1 border-b border-rosegold-400/10 last:border-none">
        <span>• ${escapeHTML(ing.name)}</span>
        <span class="text-rosegold-300/80 text-xs shrink-0">${escapeHTML(ing.qty || '')}</span>
      </li>
    `
    )
    .join('');

  const stepsHTML = (recipe.steps || [])
    .map(
      (step, idx) => `
      <li class="flex items-start gap-2.5 text-xs sm:text-sm text-rosegold-100/90 leading-relaxed">
        <span class="w-5 h-5 rounded-full bg-rosegold-500/25 border border-rosegold-400/40 text-rosegold-200 text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          ${idx + 1}
        </span>
        <span>${escapeHTML(step)}</span>
      </li>
    `
    )
    .join('');

  const isCustom = recipe.category === 'Custom' || !DEFAULT_RECIPES.some((d) => d.id === recipe.id);

  return `
    <article id="recipe-card-${escapeHTML(recipe.id)}" class="glass-card rounded-2xl p-5 flex flex-col justify-between gap-4">
      <div class="space-y-3">
        <div class="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div class="flex flex-wrap items-center gap-2">
              <h3 class="font-serif text-xl font-bold text-white">${escapeHTML(recipe.name)}</h3>
              <span class="text-[11px] px-2.5 py-0.5 rounded-full border font-medium ${badgeClass}">
                ${escapeHTML(recipe.category || 'Classic')}
              </span>
            </div>
            ${recipe.cookTime ? `<p class="text-xs text-rosegold-300/80 mt-0.5">⏱️ Tinatayang oras: ${escapeHTML(recipe.cookTime)}</p>` : ''}
          </div>
          ${
            isCustom
              ? `<button type="button" data-delete-recipe="${escapeHTML(recipe.id)}" class="delete-recipe-btn text-xs px-2.5 py-1 rounded-lg bg-maroon-950 hover:bg-red-950/70 text-rosegold-300 border border-rosegold-400/20 cursor-pointer">
                   Delete
                 </button>`
              : ''
          }
        </div>

        ${recipe.summary ? `<p class="text-xs sm:text-sm text-rosegold-200/80">${escapeHTML(recipe.summary)}</p>` : ''}

        <!-- Ingredients Box -->
        <div class="rounded-xl bg-obsidian/70 border border-rosegold-400/15 p-3.5">
          <h4 class="text-xs uppercase tracking-wider font-semibold text-rosegold-300 mb-2">
            Mga Sangkap
          </h4>
          <ul class="space-y-0.5">
            ${ingredientsHTML}
          </ul>
        </div>

        <!-- Paano Lutuin Box -->
        <div class="rounded-xl bg-maroon-950/75 border border-rosegold-400/15 p-3.5">
          <h4 class="text-xs uppercase tracking-wider font-semibold text-rosegold-300 mb-2.5">
            Paano Lutuin (Step-by-Step)
          </h4>
          <ol class="space-y-2">
            ${stepsHTML}
          </ol>
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="flex flex-wrap items-center gap-2 pt-1">
        <button type="button" data-add-recipe-grocery="${escapeHTML(recipe.id)}" class="add-recipe-grocery-btn rosegold-btn px-3.5 py-2 rounded-xl text-xs cursor-pointer">
          🛒 Idagdag ang Sangkap sa Market
        </button>
        <button type="button" data-quick-assign-recipe="${escapeHTML(recipe.id)}" class="quick-assign-btn px-3.5 py-2 rounded-xl text-xs bg-maroon-800 hover:bg-maroon-700 text-rosegold-100 border border-rosegold-400/30 font-medium transition cursor-pointer">
          📅 Ilagay sa Weekly Plan (Lunes Tanghalian)
        </button>
      </div>
    </article>
  `;
}

/**
 * Render Recipes & "Paano Lutuin" Tab
 */
function renderRecipesTab() {
  // Update filter chip styles
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    const active = chip.dataset.filter === state.recipeFilter;
    chip.className = `filter-chip px-3.5 py-2 rounded-xl text-xs font-semibold border transition cursor-pointer ${
      active
        ? 'rosegold-btn border-transparent'
        : 'bg-maroon-900/80 hover:bg-maroon-800 text-rosegold-200 border-rosegold-400/25'
    }`;
  });

  const query = state.recipeSearch.trim().toLowerCase();
  const filtered = state.recipes.filter((r) => {
    const matchesCat = state.recipeFilter === 'all' || r.category === state.recipeFilter;
    if (!matchesCat) return false;
    if (!query) return true;

    const inName = (r.name || '').toLowerCase().includes(query);
    const inSummary = (r.summary || '').toLowerCase().includes(query);
    const inIngs = (r.ingredients || []).some((i) => (i.name || '').toLowerCase().includes(query));
    const inSteps = (r.steps || []).some((s) => (s || '').toLowerCase().includes(query));
    return inName || inSummary || inIngs || inSteps;
  });

  const container = document.getElementById('recipesList');
  if (filtered.length === 0) {
    container.innerHTML = `
      <div class="col-span-full glass-panel rounded-2xl p-8 text-center space-y-2">
        <p class="text-base font-semibold text-rosegold-200">Walang nahanap na recipe para sa "${escapeHTML(state.recipeSearch)}"</p>
        <p class="text-xs text-rosegold-200/65">Subukan ang ibang keyword o mag-add ng sarili mong ulam.</p>
      </div>
    `;
  } else {
    container.innerHTML = filtered.map(buildRecipeCardHTML).join('');
  }

  // Also populate the quick recipe-to-grocery selector in Grocery tab
  const selectEl = document.getElementById('quickRecipeToGrocerySelect');
  if (selectEl) {
    selectEl.innerHTML = state.recipes
      .map((r) => `<option value="${escapeHTML(r.id)}">${escapeHTML(r.name)} (${(r.ingredients || []).length} sangkap)</option>`)
      .join('');
  }
}

/**
 * Render PCOS Meal Plan Tab
 */
function renderPcosTab() {
  const scheduleEl = document.getElementById('pcosScheduleGrid');
  scheduleEl.innerHTML = DAYS.map((day) => {
    const meals = DEFAULT_PCOS_WEEK[day];
    const formatItem = (val) => {
      const resolved = resolveMealEntry(val);
      return resolved.label;
    };

    return `
      <div class="glass-card rounded-xl p-3.5 space-y-2.5 flex flex-col justify-between">
        <div>
          <h4 class="font-serif text-base font-bold text-rosegold-200 border-b border-rosegold-400/15 pb-1.5 mb-2.5">
            ${day}
          </h4>
          <div class="space-y-2 text-xs">
            <div>
              <span class="text-rosegold-300 font-semibold block">🌅 Almusal</span>
              <span class="text-rosegold-100/90">${escapeHTML(formatItem(meals.almusal))}</span>
            </div>
            <div>
              <span class="text-rosegold-300 font-semibold block">☀️ Tanghalian</span>
              <span class="text-rosegold-100/90">${escapeHTML(formatItem(meals.tanghalian))}</span>
            </div>
            <div>
              <span class="text-rosegold-300 font-semibold block">🌙 Hapunan</span>
              <span class="text-rosegold-100/90">${escapeHTML(formatItem(meals.hapunan))}</span>
            </div>
          </div>
        </div>
        <button type="button" data-apply-pcos-day="${day}" class="apply-pcos-day-btn mt-2 w-full py-1.5 rounded-lg text-[11px] bg-maroon-800 hover:bg-maroon-700 text-rosegold-100 border border-rosegold-400/25 cursor-pointer">
          I-copy sa ${day} Planner
        </button>
      </div>
    `;
  }).join('');

  const pcosRecipes = state.recipes.filter((r) => r.category === 'PCOS-Friendly');
  document.getElementById('pcosRecipesContainer').innerHTML = pcosRecipes.map(buildRecipeCardHTML).join('');
}

/**
 * Render Grocery & Market Checklist Tab + Header Badge
 */
function renderGroceryTab() {
  const remainingCount = state.grocery.filter((item) => !item.checked).length;
  const badge = document.getElementById('groceryBadge');
  if (badge) badge.textContent = String(remainingCount);

  const container = document.getElementById('groceryCategoriesContainer');
  container.innerHTML = GROCERY_CATEGORIES.map((category) => {
    const items = state.grocery.filter((g) => g.cat === category);

    const rowsHTML = items.length
      ? items
          .map(
            (item) => `
            <li class="flex items-center justify-between gap-3 py-2 px-3 rounded-xl bg-obsidian/70 border border-rosegold-400/15">
              <label class="flex items-center gap-3 flex-1 cursor-pointer min-w-0">
                <input
                  type="checkbox"
                  data-toggle-grocery="${escapeHTML(item.id)}"
                  ${item.checked ? 'checked' : ''}
                  class="grocery-checkbox w-4 h-4 accent-[#d89b84] rounded cursor-pointer shrink-0"
                />
                <span class="text-xs sm:text-sm truncate ${item.checked ? 'line-through text-rosegold-200/40' : 'text-white font-medium'}">
                  ${escapeHTML(item.name)}
                </span>
                ${
                  item.qty
                    ? `<span class="text-xs text-rosegold-300/80 shrink-0">(${escapeHTML(item.qty)})</span>`
                    : ''
                }
              </label>
              <button type="button" data-delete-grocery="${escapeHTML(item.id)}" class="delete-grocery-btn text-xs text-rosegold-300/70 hover:text-red-300 px-1.5 cursor-pointer no-print" title="Alisin">
                ✕
              </button>
            </li>
          `
          )
          .join('')
      : `<li class="text-xs text-rosegold-200/45 italic py-2">Walang nakalista sa kategoryang ito.</li>`;

    return `
      <div class="glass-card rounded-2xl p-5 space-y-3">
        <div class="flex items-center justify-between border-b border-rosegold-400/15 pb-2">
          <h3 class="font-serif text-lg font-bold text-rosegold-200">${escapeHTML(category)}</h3>
          <span class="text-xs text-rosegold-300/80">${items.filter((i) => !i.checked).length} natitira</span>
        </div>
        <ul class="space-y-2">
          ${rowsHTML}
        </ul>
      </div>
    `;
  }).join('');
}

/**
 * Add Recipe Ingredients to Grocery Checklist (avoids duplicate unchecked names)
 */
function addRecipeIngredientsToGrocery(recipeId) {
  const recipe = state.recipes.find((r) => r.id === recipeId);
  if (!recipe || !Array.isArray(recipe.ingredients)) return;

  let addedCount = 0;
  recipe.ingredients.forEach((ing) => {
    const cleanName = (ing.name || '').trim();
    if (!cleanName) return;
    const alreadyExists = state.grocery.some(
      (g) => !g.checked && g.name.toLowerCase() === cleanName.toLowerCase()
    );
    if (!alreadyExists) {
      state.grocery.push({
        id: `g_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        name: cleanName,
        qty: ing.qty || '',
        cat: GROCERY_CATEGORIES.includes(ing.cat) ? ing.cat : 'Pantry at Pampalasa',
        checked: false,
      });
      addedCount++;
    }
  });

  saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
  renderGroceryTab();
  showToast(
    addedCount > 0
      ? `Nadagdag ang ${addedCount} sangkap ng ${recipe.name} sa Market List!`
      : `Nasa Market List na ang mga sangkap ng ${recipe.name}.`,
    'success'
  );
}

/**
 * Open Assign Ulam Modal
 */
function openAssignModal(day, slot) {
  state.assignTarget = { day, slot };
  const slotLabel = MEAL_SLOTS.find((s) => s.key === slot)?.label || slot;
  document.getElementById('assignModalSubtitle').textContent = `${day} • ${slotLabel}`;

  const select = document.getElementById('assignRecipeSelect');
  select.innerHTML =
    `<option value="">-- Pumili ng Ulam --</option>` +
    state.recipes
      .map((r) => `<option value="recipe:${escapeHTML(r.id)}">${escapeHTML(r.name)} [${escapeHTML(r.category || 'Classic')}]</option>`)
      .join('');

  const currentVal = (state.weekPlan[day] && state.weekPlan[day][slot]) || '';
  if (currentVal.startsWith('recipe:')) {
    select.value = currentVal;
    document.getElementById('assignCustomInput').value = '';
  } else {
    select.value = '';
    document.getElementById('assignCustomInput').value = currentVal;
  }

  const modal = document.getElementById('assignModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeAssignModal() {
  state.assignTarget = null;
  const modal = document.getElementById('assignModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

/**
 * Open / Close Add Custom Ulam Modal
 */
function openAddUlamModal() {
  const modal = document.getElementById('addUlamModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.getElementById('newUlamName').focus();
}

function closeAddUlamModal() {
  const modal = document.getElementById('addUlamModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  document.getElementById('addUlamForm').reset();
}

/**
 * Parse raw ingredient text (lines or commas) into structured ingredient array
 */
function parseIngredientsInput(rawText, category) {
  const defaultCat = category === 'PCOS-Friendly' ? 'PCOS Staples' : 'Pantry at Pampalasa';
  return rawText
    .split(/\n|,/)
    .map((part) => part.trim())
    .filter(Boolean)
    .map((line) => ({
      name: line,
      qty: '',
      cat: defaultCat,
    }));
}

/**
 * Parse raw "Paano Lutuin" steps into numbered step strings
 */
function parseStepsInput(rawText) {
  return rawText
    .split(/\n/)
    .map((line) => line.replace(/^\d+[\).\-\s]+/, '').trim())
    .filter(Boolean);
}

/**
 * Full UI Render
 */
function renderAll() {
  renderWeeklyPlanner();
  renderRecipesTab();
  renderPcosTab();
  renderGroceryTab();
  setActiveTab(state.activeTab);
}

/**
 * Initialize Application & Event Listeners
 */
document.addEventListener('DOMContentLoaded', () => {
  state.recipes = loadFromStorage(STORAGE_KEYS.RECIPES, DEFAULT_RECIPES);
  state.weekPlan = loadFromStorage(STORAGE_KEYS.WEEK_PLAN, DEFAULT_WEEK_PLAN);
  state.grocery = loadFromStorage(STORAGE_KEYS.GROCERY, DEFAULT_GROCERY);
  state.activeTab = loadFromStorage(STORAGE_KEYS.ACTIVE_TAB, 'planner');

  renderAll();

  // Tab buttons
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveTab(btn.dataset.tab));
  });

  // Open Add Ulam modal buttons
  document.getElementById('btnOpenAddUlam').addEventListener('click', openAddUlamModal);
  document.getElementById('btnOpenAddUlamSecondary').addEventListener('click', openAddUlamModal);
  document.getElementById('closeAddUlamModal').addEventListener('click', closeAddUlamModal);
  document.getElementById('cancelAddUlamBtn').addEventListener('click', closeAddUlamModal);

  // Add Custom Ulam Form Submit
  document.getElementById('addUlamForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('newUlamName').value.trim();
    const category = document.getElementById('newUlamCategory').value;
    const cookTime = document.getElementById('newUlamTime').value.trim() || '30 mins';
    const rawIngredients = document.getElementById('newUlamIngredients').value;
    const rawSteps = document.getElementById('newUlamSteps').value;

    if (!name || !rawIngredients.trim() || !rawSteps.trim()) {
      showToast('Pakikumpleto ang pangalan, sangkap, at paano lutuin.', 'warn');
      return;
    }

    const newRecipe = {
      id: `custom_${Date.now()}`,
      name,
      category,
      cookTime,
      summary: `Idinagdag mong recipe (${category}).`,
      ingredients: parseIngredientsInput(rawIngredients, category),
      steps: parseStepsInput(rawSteps),
    };

    state.recipes.unshift(newRecipe);
    saveToStorage(STORAGE_KEYS.RECIPES, state.recipes);
    renderRecipesTab();
    renderPcosTab();
    closeAddUlamModal();
    showToast(`Na-save ang "${name}" sa iyong Ulam Library!`, 'success');
  });

  // Assign Modal controls
  document.getElementById('closeAssignModal').addEventListener('click', closeAssignModal);
  document.getElementById('cancelAssignBtn').addEventListener('click', closeAssignModal);

  document.getElementById('saveAssignBtn').addEventListener('click', () => {
    if (!state.assignTarget) return;
    const { day, slot } = state.assignTarget;
    const customText = document.getElementById('assignCustomInput').value.trim();
    const selectedRecipe = document.getElementById('assignRecipeSelect').value;

    const finalVal = customText || selectedRecipe || '';
    if (!state.weekPlan[day]) state.weekPlan[day] = { almusal: '', tanghalian: '', hapunan: '' };
    state.weekPlan[day][slot] = finalVal;
    saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
    renderWeeklyPlanner();
    closeAssignModal();
    showToast(`Na-update ang ${slot} ng ${day}.`, 'success');
  });

  document.getElementById('clearSlotBtn').addEventListener('click', () => {
    if (!state.assignTarget) return;
    const { day, slot } = state.assignTarget;
    if (!state.weekPlan[day]) state.weekPlan[day] = { almusal: '', tanghalian: '', hapunan: '' };
    state.weekPlan[day][slot] = '';
    saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
    renderWeeklyPlanner();
    closeAssignModal();
    showToast(`Na-clear ang ${slot} ng ${day}.`, 'info');
  });

  // Auto-fill Pinoy classics button
  document.getElementById('btnAutoFillClassic').addEventListener('click', () => {
    state.weekPlan = structuredClone(DEFAULT_WEEK_PLAN);
    saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
    renderWeeklyPlanner();
    showToast('Na-fill ang linggo ng mga Pinoy classic ulam!', 'success');
  });

  // Send all weekly planned recipe ingredients to Grocery
  document.getElementById('btnPlanToGrocery').addEventListener('click', () => {
    const recipeIds = new Set();
    DAYS.forEach((day) => {
      const d = state.weekPlan[day] || {};
      MEAL_SLOTS.forEach((slot) => {
        const val = d[slot.key] || '';
        if (val.startsWith('recipe:')) {
          recipeIds.add(val.replace('recipe:', ''));
        }
      });
    });

    if (recipeIds.size === 0) {
      showToast('Walang naka-assign na ulam mula sa library sa linggong ito.', 'warn');
      return;
    }

    recipeIds.forEach((id) => addRecipeIngredientsToGrocery(id));
    setActiveTab('grocery');
  });

  // Recipe Search & Category Filter
  document.getElementById('recipeSearchInput').addEventListener('input', (e) => {
    state.recipeSearch = e.target.value;
    renderRecipesTab();
  });

  document.getElementById('recipeCategoryFilters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-chip');
    if (!btn) return;
    state.recipeFilter = btn.dataset.filter;
    renderRecipesTab();
  });

  // PCOS: Apply full 7-day PCOS plan to Weekly Planner
  document.getElementById('btnApplyPcosToWeek').addEventListener('click', () => {
    state.weekPlan = structuredClone(DEFAULT_PCOS_WEEK);
    saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
    renderWeeklyPlanner();
    setActiveTab('planner');
    showToast('Nailipat ang 7-Day PCOS Meal Plan sa Weekly Planner!', 'success');
  });

  // Grocery: Add manual item
  document.getElementById('addGroceryForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('groceryItemName');
    const qtyInput = document.getElementById('groceryItemQty');
    const catInput = document.getElementById('groceryItemCategory');

    const name = nameInput.value.trim();
    if (!name) return;

    state.grocery.push({
      id: `g_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name,
      qty: qtyInput.value.trim(),
      cat: catInput.value,
      checked: false,
    });

    saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
    renderGroceryTab();
    nameInput.value = '';
    qtyInput.value = '';
    nameInput.focus();
    showToast(`Nadagdag ang "${name}" sa listahan.`, 'success');
  });

  // Grocery: Add ingredients from dropdown recipe
  document.getElementById('btnAddSelectedRecipeIngredients').addEventListener('click', () => {
    const recipeId = document.getElementById('quickRecipeToGrocerySelect').value;
    if (recipeId) addRecipeIngredientsToGrocery(recipeId);
  });

  // Grocery: Clear checked items
  document.getElementById('btnClearCheckedGrocery').addEventListener('click', () => {
    state.grocery = state.grocery.filter((item) => !item.checked);
    saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
    renderGroceryTab();
    showToast('Inalis ang mga item na nabili na.', 'info');
  });

  // Grocery: Clear all items
  document.getElementById('btnClearAllGrocery').addEventListener('click', () => {
    state.grocery = [];
    saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
    renderGroceryTab();
    showToast('Nabura lahat ng item sa Market List.', 'info');
  });

  // Grocery: Copy to clipboard (using execCommand fallback for iframe compatibility)
  document.getElementById('btnCopyGrocery').addEventListener('click', () => {
    if (state.grocery.length === 0) {
      showToast('Walang laman ang Market List para kopyahin.', 'warn');
      return;
    }
    const lines = ['LISTAHAN SA PALENGKE / GROCERY:'];
    GROCERY_CATEGORIES.forEach((cat) => {
      const items = state.grocery.filter((i) => i.cat === cat);
      if (items.length) {
        lines.push(`\n[${cat}]`);
        items.forEach((i) => {
          lines.push(`${i.checked ? '[x]' : '[ ]'} ${i.name}${i.qty ? ` (${i.qty})` : ''}`);
        });
      }
    });

    const tempTextarea = document.createElement('textarea');
    tempTextarea.value = lines.join('\n');
    document.body.appendChild(tempTextarea);
    tempTextarea.select();
    try {
      document.execCommand('copy');
      showToast('Nakopya ang Market List sa clipboard!', 'success');
    } catch (err) {
      showToast('Hindi nakopya ang listahan.', 'warn');
    }
    tempTextarea.remove();
  });

  // Grocery: Print
  document.getElementById('btnPrintGrocery').addEventListener('click', () => {
    window.print();
  });

  // Export JSON
  document.getElementById('btnExportData').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      recipes: state.recipes,
      weekPlan: state.weekPlan,
      grocery: state.grocery,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kusina-palengke-meal-plan.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast('Na-export ang iyong meal plan at recipes!', 'success');
  });

  // Import JSON
  document.getElementById('importFileInput').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (Array.isArray(parsed.recipes)) state.recipes = parsed.recipes;
        if (parsed.weekPlan && typeof parsed.weekPlan === 'object') state.weekPlan = parsed.weekPlan;
        if (Array.isArray(parsed.grocery)) state.grocery = parsed.grocery;

        saveToStorage(STORAGE_KEYS.RECIPES, state.recipes);
        saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
        saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
        renderAll();
        showToast('Matagumpay na na-import ang data!', 'success');
      } catch (err) {
        showToast('Invalid JSON file ang napili.', 'warn');
      }
      e.target.value = '';
    };
    reader.readAsText(file);
  });

  // Reset to Defaults
  document.getElementById('btnResetData').addEventListener('click', () => {
    state.recipes = structuredClone(DEFAULT_RECIPES);
    state.weekPlan = structuredClone(DEFAULT_WEEK_PLAN);
    state.grocery = structuredClone(DEFAULT_GROCERY);
    state.recipeFilter = 'all';
    state.recipeSearch = '';
    document.getElementById('recipeSearchInput').value = '';

    saveToStorage(STORAGE_KEYS.RECIPES, state.recipes);
    saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
    saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
    renderAll();
    showToast('Na-reset sa default recipes, plan, at market list.', 'info');
  });

  /**
   * Event Delegation for Dynamic Buttons Across All Sections
   */
  document.body.addEventListener('click', (e) => {
    // Mobile day selector
    const mobileDayBtn = e.target.closest('.mobile-day-btn');
    if (mobileDayBtn) {
      state.mobileDay = mobileDayBtn.dataset.mobileDay;
      renderWeeklyPlanner();
      return;
    }

    // Assign slot trigger
    const assignBtn = e.target.closest('.assign-trigger');
    if (assignBtn) {
      openAssignModal(assignBtn.dataset.assignDay, assignBtn.dataset.assignSlot);
      return;
    }

    // View recipe from planner -> jump to recipes tab and scroll to card
    const viewRecipeBtn = e.target.closest('.view-recipe-btn');
    if (viewRecipeBtn) {
      const recId = viewRecipeBtn.dataset.viewRecipe;
      state.recipeFilter = 'all';
      state.recipeSearch = '';
      document.getElementById('recipeSearchInput').value = '';
      setActiveTab('recipes');
      renderRecipesTab();
      setTimeout(() => {
        const card = document.getElementById(`recipe-card-${recId}`);
        if (card) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 80);
      return;
    }

    // Add recipe ingredients to grocery
    const addGroBtn = e.target.closest('.add-recipe-grocery-btn');
    if (addGroBtn) {
      addRecipeIngredientsToGrocery(addGroBtn.dataset.addRecipeGrocery);
      return;
    }

    // Quick assign recipe to Lunes Tanghalian
    const quickAssignBtn = e.target.closest('.quick-assign-btn');
    if (quickAssignBtn) {
      const recId = quickAssignBtn.dataset.quickAssignRecipe;
      const rec = state.recipes.find((r) => r.id === recId);
      if (!state.weekPlan.Lunes) state.weekPlan.Lunes = { almusal: '', tanghalian: '', hapunan: '' };
      state.weekPlan.Lunes.tanghalian = `recipe:${recId}`;
      saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
      renderWeeklyPlanner();
      showToast(`Nailagay ang "${rec ? rec.name : recId}" sa Lunes Tanghalian!`, 'success');
      return;
    }

    // Delete custom recipe
    const delRecBtn = e.target.closest('.delete-recipe-btn');
    if (delRecBtn) {
      const recId = delRecBtn.dataset.deleteRecipe;
      state.recipes = state.recipes.filter((r) => r.id !== recId);
      saveToStorage(STORAGE_KEYS.RECIPES, state.recipes);
      renderRecipesTab();
      renderPcosTab();
      showToast('Natanggal ang custom recipe.', 'info');
      return;
    }

    // Apply single PCOS day to Weekly Planner
    const applyPcosDayBtn = e.target.closest('.apply-pcos-day-btn');
    if (applyPcosDayBtn) {
      const day = applyPcosDayBtn.dataset.applyPcosDay;
      state.weekPlan[day] = structuredClone(DEFAULT_PCOS_WEEK[day]);
      saveToStorage(STORAGE_KEYS.WEEK_PLAN, state.weekPlan);
      renderWeeklyPlanner();
      setActiveTab('planner');
      showToast(`Na-apply ang PCOS plan para sa ${day}!`, 'success');
      return;
    }

    // Toggle grocery checkbox
    const checkbox = e.target.closest('.grocery-checkbox');
    if (checkbox) {
      const id = checkbox.dataset.toggleGrocery;
      const target = state.grocery.find((g) => g.id === id);
      if (target) {
        target.checked = checkbox.checked;
        saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
        renderGroceryTab();
      }
      return;
    }

    // Delete single grocery item
    const delGroBtn = e.target.closest('.delete-grocery-btn');
    if (delGroBtn) {
      const id = delGroBtn.dataset.deleteGrocery;
      state.grocery = state.grocery.filter((g) => g.id !== id);
      saveToStorage(STORAGE_KEYS.GROCERY, state.grocery);
      renderGroceryTab();
      return;
    }
  });
});
