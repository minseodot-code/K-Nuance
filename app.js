// K-NUANCE APPLICATION ENGINE

// Meme layout helpers
function getMemeEmoji(category) {
    switch (category) {
        case "food": return "🥣";
        case "body": return "👀";
        case "actions": return "🤦‍♂️";
        case "social": return "🗣️";
        default: return "🤷‍♂️";
    }
}

function getFunnyMemeText(id) {
    const texts = [
        "This meme is still resting on a seaweed soup bowl. Try again later!",
        "The designer was too busy drinking kimchi soup first, so the image is pending.",
        "Meme loading... 99% done, but our feet got too wide and walked away.",
        "We tried to draw this meme, but our shoulders got too heavy under pressure.",
        "Feigning innocence like a pro! Pretend you see a beautiful illustration here.",
        "This meme is just a rice cake in a picture (그림의 떡) for now.",
        "We were drawing the meme but someone grabbed our ankle!",
        "Oops! We got overcharged (바가지) for this illustration, so it's empty.",
        "Is someone gossiping about this missing image? Our ears are itchy!",
        "This illustrator has a narrow well-mind, forgot the ocean of memes."
    ];
    return texts[id % texts.length];
}

function getCategoryLabel(category) {
    switch (category) {
        case "food": return "Food & Meals";
        case "body": return "Body & Health";
        case "actions": return "Attitude & Actions";
        case "social": return "Personality & Social";
        default: return "General";
    }
}

const IDIOM_DATABASE = [
    {
        id: 1,
        korean_phrase: "국물이 시원하다",
        romanized: "gukmul i siwonhada",
        keywords: ["국물", "시원", "soup", "cool", "hot soup", "refreshing", "gukmul", "siwon"],
        literal_translation: "Hot soup is cold/refreshing ❌",
        actual_meaning: "Relieving, satisfying, and warm for the stomach ⭕",
        cultural_context: "Koreans use 'cool (시원하다)' not for temperature, but to describe a satisfying, refreshing feeling after eating hot stew or soup.",
        situation_example: "A: 'Ah~ gukmul siwonhada!'\nB: 'Wait, isn't that hot soup?'",
        pronunciation: "Guk-mul-i si-won-hada",
        image_url: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
        category: "food",
        category_ko: "음식 & 식사",
        tags: ["#국물이시원하다", "#해장", "#시원하다", "#soup"]
    },
    {
        id: 2,
        korean_phrase: "입이 심심하다",
        romanized: "ibi simsimhada",
        keywords: ["입", "심심", "snack", "mouth", "bored", "chew", "ibi", "simsim"],
        literal_translation: "My mouth is bored ❌",
        actual_meaning: "I'm craving a snack / I want something to chew on ⭕",
        cultural_context: "When you are not necessarily hungry, but want to eat something just for fun or distraction.",
        situation_example: "A: 'Ibi simsimhae.'\nB: 'Do you want some chips?'",
        pronunciation: "Ib-i sim-sim-hada",
        image_url: "https://images.unsplash.com/photo-1599490659213-e2b9527bd087?auto=format&fit=crop&w=600&q=80",
        category: "food",
        category_ko: "음식 & 식사",
        tags: ["#입이심심하다", "#간식", "#심심하다", "#bored"]
    },
    {
        id: 3,
        korean_phrase: "손이 크다",
        romanized: "soni keuda",
        keywords: ["손", "크다", "big hand", "generous", "cooking", "portions", "hospitable", "soni", "keuda"],
        literal_translation: "To have big hands ❌",
        actual_meaning: "To be extremely generous (especially when preparing food or hosting) ⭕",
        cultural_context: "Derived from preparing meals in massive portions so no guest leaves hungry. Expresses typical Korean hospitality.",
        situation_example: "A: 'Wow, did you cook all of this for the three of us?'\nB: 'Yeah, my mom has a really big hand (soni keuda)!'",
        pronunciation: "Son-i keu-da",
        image_url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#손이크다", "#인심", "#generous", "#hand"]
    },
    {
        id: 4,
        korean_phrase: "발이 넓다",
        romanized: "bari neolbda",
        keywords: ["발", "넓다", "wide feet", "social circle", "well-connected", "popular", "bari", "neolbda"],
        literal_translation: "To have wide feet ❌",
        actual_meaning: "To be well-connected or have a very wide social circle ⭕",
        cultural_context: "In Korea, having wide feet implies you travel far and wide to meet and connect with a large number of people.",
        situation_example: "A: 'How does Minho know the event planner, the DJ, and the owner?'\nB: 'Oh, Minho has wide feet (bari neolbda)!'",
        pronunciation: "Bal-i neolb-da",
        image_url: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=600&q=80",
        category: "social",
        category_ko: "성격 & 소통",
        tags: ["#발이넓다", "#인맥", "#popular", "#network"]
    },
    {
        id: 5,
        korean_phrase: "눈치가 빠르다",
        romanized: "nunchiga ppareuda",
        keywords: ["눈치", "빠르다", "nunchi", "wits", "tact", "reading room", "quick", "ppareuda"],
        literal_translation: "The tact is fast ❌",
        actual_meaning: "To be quick-witted, highly tactful, or great at reading the room ⭕",
        cultural_context: "'Nunchi' is the Korean social art of sensing others' feelings. Being quick with it means you adjust to situations seamlessly.",
        situation_example: "A: 'Minwoo left right before the couple started arguing.'\nB: 'Minwoo's nunchi is fast (nunchiga ppareuda). He knows when to exit.'",
        pronunciation: "Nun-chi-ga ppau-reu-da",
        image_url: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=600&q=80",
        category: "social",
        category_ko: "성격 & 소통",
        tags: ["#눈치가빠르다", "#센스", "#tactful", "#wits"]
    },
    {
        id: 6,
        korean_phrase: "귀가 얇다",
        romanized: "gwiga yalbda",
        keywords: ["귀", "얇다", "thin ears", "gullible", "swayed", "easily influenced", "gwiga", "yalbda"],
        literal_translation: "To have thin ears ❌",
        actual_meaning: "To be easily swayed or highly gullible to others' advice/suggestions ⭕",
        cultural_context: "Thin ears flutter easily with the wind. Similarly, a person with thin ears cannot stand their ground and easily believes gossip.",
        situation_example: "A: 'Did you buy this expensive massage chair from a door-to-door salesman?'\nB: 'Yeah, my ears are thin (gwiga yalbda). He was so persuasive.'",
        pronunciation: "Gwi-ga yalb-da",
        image_url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
        category: "social",
        category_ko: "성격 & 소통",
        tags: ["#귀가얇다", "#gullible", "#ears", "#swayed"]
    },
    {
        id: 7,
        korean_phrase: "어깨가 무겁다",
        romanized: "eokkaega mugeopda",
        keywords: ["어깨", "무겁다", "heavy shoulders", "responsibility", "duty", "pressure", "burden", "eokkaega", "mugeopda"],
        literal_translation: "Shoulders are heavy ❌",
        actual_meaning: "Bearing a heavy burden of responsibility or expectations ⭕",
        cultural_context: "This relates to carrying physical heavy loads, but is used to represent the psychological weight of leading a group or family.",
        situation_example: "A: 'Congrats on becoming the CEO!'\nB: 'Thanks, but my shoulders feel heavy (eokkaega mugeopda) because of the employees.'",
        pronunciation: "Eo-kkae-ga mu-geop-da",
        image_url: "https://images.unsplash.com/photo-1542435503-956c469947f6?auto=format&fit=crop&w=600&q=80",
        category: "body",
        category_ko: "신체 & 건강",
        tags: ["#어깨가무겁다", "#책임감", "#burden", "#pressure"]
    },
    {
        id: 8,
        korean_phrase: "시치미를 떼다",
        romanized: "sichimireul tteda",
        keywords: ["시치미", "떼다", "sichimi", "feign innocence", "play dumb", "fake", "sichimireul", "tteda"],
        literal_translation: "To detach the falcon name tag ❌",
        actual_meaning: "To play innocent, feign ignorance, or pretend not to know ⭕",
        cultural_context: "In dynastic Korea, falcon hunters attached tags called 'sichimi' to their birds. If a falcon flew to someone else's house, they might detach the tag and claim the bird was theirs.",
        situation_example: "A: 'Who ate the cake? You have frosting on your mouth!'\nB: 'I don't know anything (sichimireul ttemyeo)!'",
        pronunciation: "Si-chi-mi-reul tte-da",
        image_url: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#시치미를떼다", "#play-dumb", "#innocent", "#ignore"]
    },
    {
        id: 9,
        korean_phrase: "간이 크다",
        romanized: "gani keuda",
        keywords: ["간", "크다", "big liver", "brave", "audacious", "bold", "daring", "gani", "keuda"],
        literal_translation: "To have a big liver ❌",
        actual_meaning: "To be extremely brave, daring, or audacious ⭕",
        cultural_context: "Traditional Korean medicine associates the liver with courage and audacity. A large liver implies a person has huge guts.",
        situation_example: "A: 'Sujin decided to skydive without an instructor!'\nB: 'Wow, sujin's liver is big (gani keuda)!'",
        pronunciation: "Gan-i keu-da",
        image_url: "https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#간이크다", "#용감", "#bold", "#guts"]
    },
    {
        id: 10,
        korean_phrase: "그림의 떡",
        romanized: "geurimui tteok",
        keywords: ["그림", "떡", "rice cake in picture", "unreachable", "pie in the sky", "impossible", "geurim", "tteok"],
        literal_translation: "A rice cake in a drawing ❌",
        actual_meaning: "An unreachable desire; a pie in the sky that you can only look at but never obtain ⭕",
        cultural_context: "No matter how appetizing a rice cake in a drawing looks, it can never satisfy your physical hunger.",
        situation_example: "A: 'Check out this 5 million dollar apartment!'\nB: 'Sigh, it's just a rice cake in a picture (geurimui tteok) for us.'",
        pronunciation: "Geu-rim-ui tteok",
        image_url: "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#그림의떡", "#불가능", "#unreachable", "#dream"]
    },
    {
        id: 11,
        korean_phrase: "김치국부터 마시다",
        romanized: "gimchigukbuteo masida",
        keywords: ["김치국", "마시다", "kimchi soup first", "premature", "anticipate", "count chickens", "gimchiguk", "masida"],
        literal_translation: "To drink the kimchi soup first ❌",
        actual_meaning: "Count your chickens before they hatch; anticipating success prematurely ⭕",
        cultural_context: "From the proverb 'the giver doesn't even think of giving a rice cake, but the receiver drinks kimchi soup first' (to avoid choking). It warns against assuming success.",
        situation_example: "A: 'I bought a champagne bottle for when I win the lottery!'\nB: 'Don't drink kimchi soup first (gimchigukbuteo masijima)!'",
        pronunciation: "Gim-chi-guk-bu-teo ma-si-da",
        image_url: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#김치국부터마시다", "#설레발", "#premature", "#kimchi"]
    },
    {
        id: 12,
        korean_phrase: "미역국을 먹다",
        romanized: "miyeokgukeul meokda",
        keywords: ["미역국", "먹다", "seaweed soup", "fail exam", "fail", "rejected", "miyeokguk", "meokda"],
        literal_translation: "To eat seaweed soup ❌",
        actual_meaning: "To fail an exam or get rejected from a competition/job ⭕",
        cultural_context: "Seaweed soup is slippery. Superstition holds that if you eat it on exam day, you will 'slip' (fail) the exam.",
        situation_example: "A: 'How did your driving test go?'\nB: 'Sigh, I ate seaweed soup (miyeokguk meok-eosseo) again.'",
        pronunciation: "Mi-yeok-guk-eul meok-da",
        image_url: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#미역국을먹다", "#시험탈락", "#fail", "#exam"]
    },
    {
        id: 13,
        korean_phrase: "발목을 잡다",
        romanized: "balmokeul jabda",
        keywords: ["발목", "잡다", "ankle grab", "hold back", "hinder", "obstacle", "balmok", "jabda"],
        literal_translation: "To grab someone's ankle ❌",
        actual_meaning: "To hold someone back or prevent them from succeeding/progressing ⭕",
        cultural_context: "Physically catching an ankle stops a runner. In life, persistent issues or past errors hold back your potential.",
        situation_example: "A: 'He is a brilliant engineer, but his lack of English holds him back.'\nB: 'Yeah, it grabs his ankle (balmokeul jab-a) every time.'",
        pronunciation: "Bal-mok-eul jab-da",
        image_url: "",
        category: "body",
        category_ko: "신체 & 건강",
        tags: ["#발목을잡다", "#방해", "#hinder", "#obstacle"]
    },
    {
        id: 14,
        korean_phrase: "바가지를 쓰다",
        romanized: "bagajireul sseuda",
        keywords: ["바가지", "쓰다", "gourd mask", "overcharged", "ripped off", "scammed", "bagaji", "sseuda"],
        literal_translation: "To wear a gourd bowl ❌",
        actual_meaning: "To be ripped off, overcharged, or scammed into paying a high price ⭕",
        cultural_context: "Originates from traditional gambling where gourd bowls were used to conceal scores, tricking buyers into losing money.",
        situation_example: "A: 'They charged 50 dollars for a single cup of coffee!'\nB: 'You wore a gourd bowl (bagaji sseot-ne)!'",
        pronunciation: "Ba-ga-ji-reul sseu-da",
        image_url: "",
        category: "food",
        category_ko: "음식 & 식사",
        tags: ["#바가지를쓰다", "#바가지", "#ripoff", "#scam"]
    },
    {
        id: 15,
        korean_phrase: "우물 안 개구리",
        romanized: "umul an gaeguri",
        keywords: ["우물", "개구리", "well", "frog", "narrow view", "ignorant", "umul", "gaeguri"],
        literal_translation: "A frog in a well ❌",
        actual_meaning: "Someone with a narrow perspective who is ignorant of the wider world ⭕",
        cultural_context: "A frog living inside a deep well only sees a tiny circle of sky and thinks that is the entire world.",
        situation_example: "A: 'He only knows his neighborhood and thinks it's the center of the universe.'\nB: 'He is a frog in a well (umul an gaeguri).'",
        pronunciation: "U-mul an gae-gu-ri",
        image_url: "https://images.unsplash.com/photo-1500479694472-551d1fb6258d?auto=format&fit=crop&w=600&q=80",
        category: "social",
        category_ko: "성격 & 소통",
        tags: ["#우물안개구리", "#좁은시야", "#well", "#frog"]
    },
    {
        id: 16,
        korean_phrase: "식은 죽 먹기",
        romanized: "sikeun juk meokgi",
        keywords: ["죽", "식은죽", "porridge", "easy", "piece of cake", "simple", "sikeun", "juk"],
        literal_translation: "Eating cold porridge ❌",
        actual_meaning: "A piece of cake; an incredibly easy task that requires zero effort ⭕",
        cultural_context: "Warm porridge is hot and requires blowing to cool it down, but cold porridge can be eaten immediately without any effort or caution.",
        situation_example: "A: 'Can you design this simple poster by tomorrow?'\nB: 'Of course, that's eating cold porridge (sikeun juk meokgi)!'",
        pronunciation: "Sik-eun juk meok-gi",
        image_url: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80",
        category: "actions",
        category_ko: "태도 & 행동",
        tags: ["#식은죽먹기", "#쉽다", "#easy", "#porridge"]
    },
    {
        id: 17,
        korean_phrase: "금강산도 식후경",
        romanized: "geumgangsando sikhuyeong",
        keywords: ["금강산", "식후경", "scenery", "eat first", "hungry", "food priority", "geumgangsan", "sikhuyeong"],
        literal_translation: "Even Geumgang Mountain scenery is after eating ❌",
        actual_meaning: "No matter how interesting or beautiful something is, you cannot enjoy it on an empty stomach ⭕",
        cultural_context: "Mount Geumgang is Korea's most beautiful scenic mountain. Yet, even viewing it is secondary to satisfying your hunger first.",
        situation_example: "A: 'Let's tour the museum before lunch!'\nB: 'No way, eating comes first (geumgangsando sikhuyeong)!'",
        pronunciation: "Geum-gang-san-do sik-hu-gyeong",
        image_url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
        category: "food",
        category_ko: "음식 & 식사",
        tags: ["#금강산도식후경", "#금강산", "#식사", "#scenery"]
    },
    {
        id: 18,
        korean_phrase: "귀가 가렵다",
        romanized: "gwiga garyeopda",
        keywords: ["귀", "가렵다", "ears", "itchy", "gossip", "whisper", "talk behind", "gwiga", "garyeopda"],
        literal_translation: "Ears are itchy ❌",
        actual_meaning: "Feeling or suspecting that someone is talking or gossiping about you behind your back ⭕",
        cultural_context: "A popular Korean superstition that if your ears feel itchy without reason, someone else is talking about you.",
        situation_example: "A: 'Why are you rubbing your ears?'\nB: 'They are itchy. Someone must be gossiping about me (gwiga garyeopda)!'",
        pronunciation: "Gwi-ga ga-ryeop-da",
        image_url: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&w=600&q=80",
        category: "body",
        category_ko: "신체 & 건강",
        tags: ["#귀가가렵다", "#뒷담화", "#gossip", "#itchy"]
    },
    {
        id: 19,
        korean_phrase: "바람을 맞다",
        romanized: "barameul majda",
        keywords: ["바람", "맞다", "wind", "stood up", "date", "no show", "baram", "majda"],
        literal_translation: "To be hit by the wind ❌",
        actual_meaning: "To get stood up by someone on a date or an appointment ⭕",
        cultural_context: "Left standing alone in the wind on the street because the person you were waiting for never showed up.",
        situation_example: "A: 'How was your blind date?'\nB: 'I was hit by the wind (baram maj-eosseo). She never came.'",
        pronunciation: "Ba-ram-eul maj-da",
        image_url: "https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=600&q=80",
        category: "social",
        category_ko: "성격 & 소통",
        tags: ["#바람을맞다", "#약속", "#stood-up", "#waiting"]
    },
    {
        id: 20,
        korean_phrase: "피를 말리다",
        romanized: "pireul mallida",
        keywords: ["피", "말리다", "blood", "dry", "anxious", "nervous", "stressed", "suspense", "pireul", "mallida"],
        literal_translation: "To dry out the blood ❌",
        actual_meaning: "Extremely stressful, nerve-wracking, or making one dry up with anxiety ⭕",
        cultural_context: "Feeling so nervous and tense that it feels like the life force (blood) inside you is evaporating.",
        situation_example: "A: 'The score is tied 99-99 in the final second!'\nB: 'This game is drying my blood (pireul mallinda)!'",
        pronunciation: "Pi-reul mal-li-da",
        image_url: "https://images.unsplash.com/photo-1516585421485-0062111a9850?auto=format&fit=crop&w=600&q=80",
        category: "body",
        category_ko: "신체 & 건강",
        tags: ["#피를말리다", "#초조", "#anxious", "#stress"]
    },
    {
        id: 21,
        korean_phrase: "배가 아프다",
        romanized: "baega apeuda",
        keywords: ["배", "아프다", "stomach ache", "jealous", "envy", "green with envy", "baega", "apeuda"],
        literal_translation: "My stomach hurts ❌",
        actual_meaning: "To feel green with envy or jealous of someone else's success ⭕",
        cultural_context: "Originates from the proverb 'if a cousin buys land, one's stomach hurts'. It represents feeling jealous of others' fortune.",
        situation_example: "A: 'Junho just won the lottery and bought a luxury car!'\nB: 'Urgh, my stomach hurts (baega apeuda) from jealousy.'",
        pronunciation: "Bae-ga a-peu-da",
        image_url: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=600&q=80",
        category: "body",
        category_ko: "신체 & 건강",
        tags: ["#배가아프다", "#질투", "#jealous", "#envy"]
    }
];

let currentSearchQuery = "";
let currentCategory = "all";

const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const tagsContainer = document.getElementById("tagsContainer");
const idiomCardsContainer = document.getElementById("idiomCardsContainer");
const categoryTabs = document.querySelectorAll(".category-tab");
const resultsCount = document.getElementById("resultsCount");
const noResultsState = document.getElementById("noResultsState");

const idiomModal = document.getElementById("idiomModal");
const modalCloseBtn = document.getElementById("modalCloseBtn");
const modalIdiom = document.getElementById("modalIdiom");
const modalPronunciation = document.getElementById("modalPronunciation");
const modalLiteral = document.getElementById("modalLiteral");
const modalActual = document.getElementById("modalActual");
const modalContext = document.getElementById("modalContext");
const modalSituation = document.getElementById("modalSituation");
const modalExampleContainer = document.getElementById("modalExampleContainer");
const modalListenBtn = document.getElementById("modalListenBtn");
const modalCopyBtn = document.getElementById("modalCopyBtn");
const modalCategoryBadge = document.getElementById("modalCategoryBadge");

const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeIcon = document.getElementById("themeIcon");

const toast = document.getElementById("toast");

document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    renderRecommendedTags();
    renderIdiomCards();
    setupEventListeners();
});

function initTheme() {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
}

function setTheme(theme) {
    if (theme === "dark") {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
        themeIcon.className = "bi bi-sun-fill";
        localStorage.setItem("theme", "dark");
    } else {
        document.documentElement.classList.add("light");
        document.documentElement.classList.remove("dark");
        themeIcon.className = "bi bi-moon-stars-fill";
        localStorage.setItem("theme", "light");
    }
}

themeToggleBtn.addEventListener("click", () => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "light" : "dark");
});

function renderRecommendedTags() {
    tagsContainer.innerHTML = "";
    
    const suggestedTags = [
        { text: "#입이심심하다", emoji: "🍪" },
        { text: "#국물이시원하다", emoji: "🍲" },
        { text: "#눈치가빠르다", emoji: "⚡" },
        { text: "#발이넓다", emoji: "🤝" },
        { text: "#손이크다", emoji: "👐" },
        { text: "#어깨가무겁다", emoji: "💼" }
    ];

    suggestedTags.forEach(tag => {
        const btn = document.createElement("button");
        btn.className = "px-3.5 py-1.5 text-xs font-semibold rounded-full border transition-all duration-300 glass-card text-gray-700 dark:text-slate-300 border-gray-200/80 dark:border-slate-800/80 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 hover:scale-105 flex items-center gap-1.5 shadow-sm";
        btn.innerHTML = `<span>${tag.emoji}</span> <span>${tag.text}</span>`;
        btn.addEventListener("click", () => {
            searchInput.value = tag.text;
            currentSearchQuery = tag.text;
            clearSearchBtn.classList.remove("hidden");
            filterAndRender();
        });
        tagsContainer.appendChild(btn);
    });
}

function renderIdiomCards() {
    const filteredList = IDIOM_DATABASE.filter(item => {
        if (currentCategory !== "all" && item.category !== currentCategory) {
            return false;
        }

        if (currentSearchQuery.trim() !== "") {
            const query = currentSearchQuery.toLowerCase().trim();
            const normalizedQuery = query.replace(/\s+/g, "");

            if (query.startsWith("#")) {
                return item.tags.some(tag => tag.toLowerCase().includes(query));
            }

            const matchTitle = item.korean_phrase.toLowerCase().includes(query) || item.korean_phrase.replace(/\s+/g, "").includes(normalizedQuery);
            const matchRomanized = item.romanized.toLowerCase().includes(query) || item.romanized.replace(/\s+/g, "").includes(normalizedQuery);
            const matchLiteral = item.literal_translation.toLowerCase().includes(query) || item.literal_translation.replace(/\s+/g, "").includes(normalizedQuery);
            const matchActual = item.actual_meaning.toLowerCase().includes(query) || item.actual_meaning.replace(/\s+/g, "").includes(normalizedQuery);
            const matchKeywords = item.keywords.some(kw => kw.toLowerCase().includes(query) || kw.replace(/\s+/g, "").includes(normalizedQuery));
            const matchTags = item.tags.some(tag => tag.toLowerCase().includes(query));

            return matchTitle || matchRomanized || matchLiteral || matchActual || matchKeywords || matchTags;
        }

        return true;
    });

    resultsCount.textContent = `Showing ${filteredList.length} idiom${filteredList.length !== 1 ? 's' : ''}`;
    idiomCardsContainer.innerHTML = "";

    if (filteredList.length === 0) {
        noResultsState.classList.remove("hidden");
        return;
    } else {
        noResultsState.classList.add("hidden");
    }

    filteredList.forEach((item, index) => {
        const card = document.createElement("div");
        card.className = "bg-white dark:bg-slate-900 border-2 border-slate-950 dark:border-slate-800 rounded-2xl flex flex-col justify-between cursor-pointer animate-fadeInUp overflow-hidden shadow-[5px_5px_0px_0px_rgba(15,23,42,1)] dark:shadow-[5px_5px_0px_0px_rgba(99,102,241,0.3)] transition-all duration-300 hover:translate-x-[-2px] hover:translate-y-[-2px] hover:shadow-[7px_7px_0px_0px_rgba(15,23,42,1)] dark:hover:shadow-[7px_7px_0px_0px_rgba(99,102,241,0.4)] relative";
        card.style.animationDelay = `${index * 40}ms`;
        
        let categoryColorClass = "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400";
        if (item.category === "food") categoryColorClass = "bg-amber-500/10 text-amber-700 dark:bg-amber-500/15 dark:text-amber-400";
        if (item.category === "body") categoryColorClass = "bg-pink-500/10 text-pink-700 dark:bg-pink-500/15 dark:text-pink-400";
        if (item.category === "actions") categoryColorClass = "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-400";

        card.innerHTML = `
            <div class="relative w-full h-44 bg-slate-100 dark:bg-slate-950 border-b-2 border-slate-950 dark:border-slate-800 overflow-hidden flex items-center justify-center">
                ${item.image_url ? `
                    <img src="${item.image_url}" alt="${item.korean_phrase}" class="w-full h-full object-cover filter brightness-95 hover:scale-105 transition-transform duration-500">
                ` : `
                    <div class="flex flex-col items-center justify-center p-4 text-center w-full h-full bg-indigo-500/[0.03] dark:bg-indigo-500/[0.01]">
                        <span class="text-4xl mb-1.5 animate-bounce">${getMemeEmoji(item.category)}</span>
                        <span class="text-[10px] font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest font-mono">Meme In Progress ⚠️</span>
                        <p class="text-[11px] text-gray-500 dark:text-slate-400 mt-1 italic leading-relaxed px-3">${getFunnyMemeText(item.id)}</p>
                    </div>
                `}
            </div>

            <div class="p-5 flex flex-col justify-between flex-grow">
                <div>
                    <div class="flex items-center justify-between mb-4">
                        <span class="px-2.5 py-0.5 text-[11px] font-bold rounded-full ${categoryColorClass}">
                            ${getCategoryLabel(item.category)}
                        </span>
                    </div>

                    <!-- Idiom Heading -->
                    <h3 class="text-2xl font-bold mb-1 text-gray-900 dark:text-white flex items-center justify-between gap-2 group-hover:text-indigo-500">
                        <span class="text-gradient-korean">${item.korean_phrase}</span>
                        <button class="speak-card-btn text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg" data-idiom="${item.korean_phrase}" title="Pronounce">
                            <i class="bi bi-volume-up-fill text-lg"></i>
                        </button>
                    </h3>

                    <!-- Romanized Pronunciation -->
                    <p class="text-xs sm:text-sm font-medium text-indigo-500 dark:text-indigo-400 italic mb-3 font-sans tracking-wide">
                        “${item.pronunciation}”
                    </p>

                    <div class="h-[1px] w-full bg-gray-150/60 dark:bg-slate-800/80 my-3"></div>

                    <div class="space-y-3 mt-4">
                        <div class="p-3 rounded-xl border border-rose-200/80 dark:border-rose-900/30 bg-rose-500/[0.04] dark:bg-rose-500/[0.02]">
                            <span class="text-[9px] uppercase font-extrabold tracking-wider text-rose-500 flex items-center gap-1 mb-1">
                                <i class="bi bi-x-circle-fill"></i> ⚠️ Literal Translation
                            </span>
                            <p class="text-xs sm:text-sm font-semibold text-gray-600 dark:text-slate-300 italic">“${item.literal_translation}”</p>
                        </div>
                        <div class="p-3 rounded-xl border border-emerald-200/80 dark:border-emerald-900/30 bg-emerald-500/[0.04] dark:bg-emerald-500/[0.02]">
                            <span class="text-[9px] uppercase font-extrabold tracking-wider text-emerald-600 dark:text-emerald-400 flex items-center gap-1 mb-1">
                                <i class="bi bi-check-circle-fill"></i> ✅ Actual Situation Meaning
                            </span>
                            <p class="text-xs sm:text-sm font-bold text-gray-800 dark:text-white leading-relaxed">${item.actual_meaning}</p>
                        </div>
                    </div>

                    <!-- Cultural Context & Mini Dialog -->
                    <p class="text-xs text-gray-500 dark:text-slate-400 mt-4 line-clamp-2">
                        <i class="bi bi-info-circle-fill text-indigo-500/80 dark:text-indigo-400/80"></i> <strong>Context:</strong> ${item.cultural_context}
                    </p>

                    <div class="mt-4 p-3 bg-slate-50 dark:bg-slate-900/50 rounded-xl border border-gray-150/60 dark:border-slate-800/40 relative">
                        <span class="text-[9px] uppercase font-extrabold tracking-wider text-gray-400 dark:text-slate-500 block mb-1">
                            💬 Example Situation
                        </span>
                        <p class="text-xs text-gray-600 dark:text-slate-300 italic line-clamp-2 pr-7">
                            ${item.situation_example}
                        </p>
                        <button class="copy-card-dialog-btn absolute top-2.5 right-2.5 text-gray-400 hover:text-indigo-500 dark:hover:text-indigo-400 transition-colors p-1" data-dialog="${item.situation_example}" data-phrase="${item.korean_phrase}" title="Copy Dialogue">
                            <i class="bi bi-clipboard text-xs sm:text-sm"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;

        // Card Click Actions
        card.addEventListener("click", (e) => {
            const isSpeakBtn = e.target.closest(".speak-card-btn");
            const isCopyBtn = e.target.closest(".copy-card-dialog-btn");
            const isTagBadge = e.target.closest(".tag-badge");

            if (isSpeakBtn) {
                e.stopPropagation();
                const text = isSpeakBtn.getAttribute("data-idiom");
                speakIdiom(text);
                return;
            }

            if (isCopyBtn) {
                e.stopPropagation();
                const dialogText = isCopyBtn.getAttribute("data-dialog");
                const phrase = isCopyBtn.getAttribute("data-phrase");
                const copyText = `K-Nuance: ${phrase}\n\nExample Dialogue:\n${dialogText}`;
                navigator.clipboard.writeText(copyText)
                    .then(() => {
                        showToast("📋 Copied example dialogue to clipboard!");
                    })
                    .catch(() => {
                        showToast("❌ Failed to copy to clipboard.");
                    });
                return;
            }

            if (isTagBadge) {
                e.stopPropagation();
                const tagText = isTagBadge.textContent;
                searchInput.value = tagText;
                currentSearchQuery = tagText;
                clearSearchBtn.classList.remove("hidden");
                filterAndRender();
                return;
            }

            openDetailModal(item);
        });

        idiomCardsContainer.appendChild(card);
    });
}

// 8. Event Listener Registrations
function setupEventListeners() {
    // Search input field
    searchInput.addEventListener("input", (e) => {
        currentSearchQuery = e.target.value;
        if (currentSearchQuery.trim() !== "") {
            clearSearchBtn.classList.remove("hidden");
        } else {
            clearSearchBtn.classList.add("hidden");
        }
        filterAndRender();
    });

    // Clear search bar
    clearSearchBtn.addEventListener("click", () => {
        searchInput.value = "";
        currentSearchQuery = "";
        clearSearchBtn.classList.add("hidden");
        filterAndRender();
        searchInput.focus();
    });

    // Keyboard focus shortcut
    document.addEventListener("keydown", (e) => {
        if (e.key === "/" && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
            searchInput.select();
        }
    });

    // Category filtering
    categoryTabs.forEach(tab => {
        tab.addEventListener("click", () => {
            // Remove active classes
            categoryTabs.forEach(t => {
                t.classList.remove("border-indigo-500", "text-indigo-600", "dark:text-indigo-400", "font-bold");
                t.classList.add("border-transparent", "text-gray-500", "dark:text-slate-400");
            });

            // Add active classes
            tab.classList.add("border-indigo-500", "text-indigo-600", "dark:text-indigo-400", "font-bold");
            tab.classList.remove("border-transparent", "text-gray-500", "dark:text-slate-400");

            currentCategory = tab.getAttribute("data-category");
            filterAndRender();
        });
    });

    // Close Modal Events
    modalCloseBtn.addEventListener("click", closeModal);
    idiomModal.addEventListener("click", (e) => {
        if (e.target === idiomModal) closeModal();
    });

    // Escape Key Modal Dismiss
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && !idiomModal.classList.contains("hidden")) {
            closeModal();
        }
    });
}

function filterAndRender() {
    renderIdiomCards();
}

function openDetailModal(item) {
    // Render banner image area
    const modalImageArea = document.getElementById("modalImageArea");
    if (item.image_url) {
        modalImageArea.innerHTML = `<img src="${item.image_url}" alt="${item.korean_phrase}" class="w-full h-full object-cover filter brightness-95">`;
    } else {
        modalImageArea.innerHTML = `
            <div class="flex flex-col items-center justify-center p-6 text-center w-full h-full bg-indigo-500/[0.03] dark:bg-indigo-500/[0.01]">
                <span class="text-5xl mb-2 animate-bounce">${getMemeEmoji(item.category)}</span>
                <span class="text-xs font-black text-indigo-500 dark:text-indigo-400 uppercase tracking-widest font-mono">Meme In Progress ⚠️</span>
                <p class="text-xs text-gray-500 dark:text-slate-400 mt-1 italic leading-relaxed max-w-md px-4">${getFunnyMemeText(item.id)}</p>
            </div>
        `;
    }

    // Render text properties
    modalIdiom.textContent = item.korean_phrase;
    modalPronunciation.textContent = item.pronunciation;
    modalLiteral.textContent = `“${item.literal_translation}”`;
    modalActual.textContent = item.actual_meaning;
    modalContext.textContent = item.cultural_context;

    // Parse structured dialogue example
    const lines = item.situation_example.split("\n");
    let situation = "";
    let dialogLines = [];
    lines.forEach(line => {
        if (line.startsWith("Situation:")) {
            situation = line.replace("Situation:", "").trim();
        } else {
            dialogLines.push(line);
        }
    });

    modalSituation.textContent = situation;
    const chatBubbleHtml = formatDialogue(dialogLines);
    modalExampleContainer.innerHTML = chatBubbleHtml;

    // Render badge category
    modalCategoryBadge.textContent = getCategoryLabel(item.category);
    modalCategoryBadge.className = "px-3 py-1 text-xs font-semibold rounded-full";
    if (item.category === "food") modalCategoryBadge.classList.add("bg-amber-500/10", "text-amber-700", "dark:bg-amber-500/15", "dark:text-amber-400");
    else if (item.category === "body") modalCategoryBadge.classList.add("bg-pink-500/10", "text-pink-700", "dark:bg-pink-500/15", "dark:text-pink-400");
    else if (item.category === "actions") modalCategoryBadge.classList.add("bg-emerald-500/10", "text-emerald-700", "dark:bg-emerald-500/15", "dark:text-emerald-400");
    else modalCategoryBadge.classList.add("bg-indigo-500/10", "text-indigo-600", "dark:bg-indigo-400/10", "dark:text-indigo-400");

    // Listen Button setup
    const newListenBtn = modalListenBtn.cloneNode(true);
    modalListenBtn.parentNode.replaceChild(newListenBtn, modalListenBtn);
    newListenBtn.addEventListener("click", () => {
        speakIdiom(item.korean_phrase);
    });

    // Copy Button setup
    const newCopyBtn = modalCopyBtn.cloneNode(true);
    modalCopyBtn.parentNode.replaceChild(newCopyBtn, modalCopyBtn);
    newCopyBtn.addEventListener("click", () => {
        const copyText = `K-Nuance: ${item.korean_phrase} (${item.pronunciation})\nLiteral: ${item.literal_translation}\nActual Meaning: ${item.actual_meaning}\n\nExample Dialogue:\n${item.situation_example}`;
        navigator.clipboard.writeText(copyText)
            .then(() => {
                showToast("📋 Copied idiom & example dialogue to clipboard!");
            })
            .catch(() => {
                showToast("❌ Failed to copy to clipboard.");
            });
    });

    // Show Modal
    idiomModal.classList.remove("hidden");
    // Trigger paint
    idiomModal.offsetHeight;
    idiomModal.classList.remove("opacity-0");
    idiomModal.querySelector(".modal-card").classList.remove("scale-95", "opacity-0");
}

function closeModal() {
    idiomModal.classList.add("opacity-0");
    idiomModal.querySelector(".modal-card").classList.add("scale-95", "opacity-0");
    
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
    }

    setTimeout(() => {
        idiomModal.classList.add("hidden");
    }, 250);
}

// 10. Dialogue bubble formatter
function formatDialogue(dialogLines) {
    let html = "";
    dialogLines.forEach(line => {
        if (!line.trim()) return;
        const speakerPart = line.split(/:\s*(.*)/);
        if (speakerPart.length < 2) return;
        const speaker = speakerPart[0].trim();
        const content = speakerPart[1].trim();

        // Split into Korean and English by " / "
        const textParts = content.split(/\s*\/\s*(.*)/);
        const krMsg = textParts[0].trim();
        const enMsg = textParts[1] ? textParts[1].trim() : "";

        const isA = speaker === "A";

        // Generate bubble elements
        const containerAlign = isA ? "justify-start" : "justify-end";
        const bubbleBg = isA 
            ? "bg-slate-100 dark:bg-slate-800 text-gray-800 dark:text-slate-100 rounded-br-2xl rounded-tr-2xl rounded-bl-sm border border-slate-200/50 dark:border-slate-700/30"
            : "bg-indigo-600 text-white rounded-bl-2xl rounded-tr-2xl rounded-br-sm shadow-md";
        const speakerColor = isA ? "text-slate-500 dark:text-slate-400" : "text-indigo-300 dark:text-indigo-200";

        html += `
            <div class="flex ${containerAlign} w-full animate-fadeInUp">
                <div class="max-w-[85%] sm:max-w-[70%]">
                    <!-- Speaker -->
                    <span class="text-[10px] font-bold ${speakerColor} block mb-1 uppercase tracking-wider px-1">
                        Speaker ${speaker}
                    </span>
                    <!-- Chat Bubble -->
                    <div class="p-3.5 ${bubbleBg} shadow-sm">
                        <p class="text-sm font-semibold mb-1 leading-relaxed">${krMsg}</p>
                        ${enMsg ? `<p class="text-xs ${isA ? 'text-gray-500 dark:text-slate-400' : 'text-indigo-100'} leading-relaxed">${enMsg}</p>` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    return html;
}

// 11. Speech Synthesis Controller
function speakIdiom(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'ko-KR';

        const voices = window.speechSynthesis.getVoices();
        const koVoice = voices.find(voice => voice.lang === 'ko-KR' || voice.lang.startsWith('ko'));
        if (koVoice) {
            utterance.voice = koVoice;
        }

        utterance.rate = 0.85; // Slightly slower for language learners
        utterance.pitch = 1.0;

        window.speechSynthesis.speak(utterance);
        showToast(`🔊 Pronouncing: "${text}"`);
    } else {
        showToast("❌ Text-to-speech is not supported in this browser.");
    }
}

// 12. Toast Overlay Controller
function showToast(message) {
    toast.querySelector("span").textContent = message;
    toast.classList.remove("opacity-0", "translate-y-4");
    toast.classList.add("opacity-100", "translate-y-0");

    setTimeout(() => {
        toast.classList.remove("opacity-100", "translate-y-0");
        toast.classList.add("opacity-0", "translate-y-4");
    }, 2800);
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}