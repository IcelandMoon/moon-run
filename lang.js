/**
 * ════════════════════════════════════════════════════════════════════════════
 * 🌍 lang.js - DonDal Run v3.0 Final Edition
 * ════════════════════════════════════════════════════════════════════════════
 * 20개 카테고리 × 6개 언어 완전판
 * 아이콘은 getIcon() 함수를 통해 관리 → 나중에 이미지로 쉽게 교체 가능
 * ════════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 📊 상수 정의 (Constants)
// ═══════════════════════════════════════════════════════════════════════════

// 20개 카테고리 순서
const CATEGORY_ORDER = [
    'life',       // 생명
    'plant',      // 식물
    'mineral',    // 광물
    'vehicle',    // 탈것
    'weapon',     // 무기
    'building',   // 건물
    'planet',     // 행성
    'knowledge',  // 지식
    'food',       // 음식
    'tech',       // 기술
    'accessory',  // 악세서리
    'doll',       // 인형
    'music',      // 🆕 음악
    'art',        // 🆕 미술
    'finance',    // 🆕 재정
    'magic',      // 🆕 마법
    'ocean',      // 🆕 바다
    'insect',     // 🆕 곤충
    'time',       // 🆕 시간
    'sport'       // 🆕 스포츠
];

// 카테고리 가격 (life는 기본 해금)
const CATEGORY_PRICES = {
    life: 0,
    plant: 300,
    mineral: 300,
    vehicle: 500,
    weapon: 500,
    building: 800,
    planet: 1000,
    knowledge: 400,
    food: 400,
    tech: 600,
    accessory: 500,
    doll: 500,
    music: 600,
    art: 600,
    finance: 800,
    magic: 1000,
    ocean: 700,
    insect: 500,
    time: 1200,
    sport: 600
};

// 6개 테마
const THEME_ORDER = ['dark', 'neon', 'gold', 'nature', 'pink', 'white'];

// 티어별 필요 경험치
const TIER_XP = {
    1: 0,
    2: 30,
    3: 100,
    4: 300
};

// ═══════════════════════════════════════════════════════════════════════════
// 🖼️ 아이콘 시스템 (이미지 교체 준비)
// ═══════════════════════════════════════════════════════════════════════════
// 현재는 이모지를 반환하지만, 나중에 이 함수만 수정하면 이미지로 교체 가능
// 예: return `<img src="assets/icons/${category}/${tier}.png" class="tier-icon-img">`

const ICONS = {
    life: { 1: '🥚', 2: '🐣', 3: '🐉', 4: '✨🐉✨', fail: '🍳' },
    plant: { 1: '🌱', 2: '🌿', 3: '🌳', 4: '🌺', fail: '🥀' },
    mineral: { 1: '🪨', 2: '💎', 3: '💍', 4: '✨💎✨', fail: '💨' },
    vehicle: { 1: '🛴', 2: '🏍️', 3: '🏎️', 4: '🚀', fail: '🛞' },
    weapon: { 1: '🗡️', 2: '⚔️', 3: '🔮', 4: '✨⚔️✨', fail: '🔧' },
    building: { 1: '🏠', 2: '🏛️', 3: '🏰', 4: '✨🏰✨', fail: '🧱' },
    planet: { 1: '🌑', 2: '🌙', 3: '🪐', 4: '☀️', fail: '✨' },
    knowledge: { 1: '📒', 2: '📖', 3: '📚', 4: '✨📜✨', fail: '🗑️' },
    food: { 1: '🍞', 2: '🍰', 3: '🍽️', 4: '✨🍷✨', fail: '🤢' },
    tech: { 1: '💡', 2: '💻', 3: '🤖', 4: '✨🌌✨', fail: '⚙️' },
    accessory: { 1: '💍', 2: '✨', 3: '📿', 4: '👑💎', fail: '🔗' },
    doll: { 1: '🧸', 2: '🐰', 3: '👸', 4: '🧚✨', fail: '🪡' },
    music: { 1: '🎵', 2: '🎸', 3: '🎹', 4: '🎻✨', fail: '📢' },
    art: { 1: '🖍️', 2: '🎨', 3: '🖼️', 4: '✨🏛️✨', fail: '💧' },
    finance: { 1: '💰', 2: '💵', 3: '💳', 4: '💎💰✨', fail: '📉' },
    magic: { 1: '✨', 2: '🔮', 3: '🧙', 4: '⚡🌟', fail: '💨' },
    ocean: { 1: '🐚', 2: '🐟', 3: '🐬', 4: '🐋✨', fail: '🦴' },
    insect: { 1: '🐛', 2: '🐝', 3: '🦋', 4: '✨🦋✨', fail: '💀' },
    time: { 1: '⏰', 2: '⏳', 3: '🕰️', 4: '♾️✨', fail: '⚡' },
    sport: { 1: '⚽', 2: '🏀', 3: '🏆', 4: '👑🏆', fail: '🩹' }
};

// 아이콘 가져오기 함수 (이미지 교체 시 이 함수만 수정)
function getIcon(category, tier) {
    // tier가 'fail'이면 실패 아이콘, 숫자면 해당 티어 아이콘
    if (ICONS[category]) {
        return ICONS[category][tier] || '❓';
    }
    return '❓';
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌍 다국어 데이터 (LANG 객체)
// ═══════════════════════════════════════════════════════════════════════════

const LANG = {

// ═══════════════════════════════════════════════════════════════════════════
// 🇰🇷 한국어 (Korean)
// ═══════════════════════════════════════════════════════════════════════════
ko: {
    app: { title: '돈달런', userSpace: '의 공간' },
    
    welcome: {
        title: '환영합니다!',
        desc: '집중하지 않으면, 모든 것이 썩어갑니다.',
        nicknamePlaceholder: '닉네임 입력',
        hint: '2~10자로 입력해주세요',
        hintOk: '✓ 완벽해요!',
        langLabel: '언어 선택',
        startBtn: '시작하기'
    },
    
    tabs: {
        main: '타이머',
        pokedex: '도감',
        shop: '상점',
        fame: '명예',
        shame: '수치',
        settings: '설정'
    },
    
    main: {
        selectCategory: '카테고리 선택',
        setTime: '집중 시간 설정',
        minutes: '분',
        start: '시작하기',
        nextTier: '다음 티어까지',
        maxTier: '🎉 최고 티어 달성!',
        nextPreview: '다음 진화',
        mystery: '???'
    },
    
    timer: {
        remaining: '남은 시간',
        progress: '부화 진행도',
        currentForm: '현재 형태',
        pause: '일시정지',
        resume: '계속하기',
        giveUp: '포기',
        paused: '⏸️ 일시정지됨',
        confirmGiveUp: '정말 포기하시겠습니까?\n지금까지의 진행이 사라집니다.',
        instantSuccess: '⚡ 즉시 성공'
    },
    
    result: {
        successTitle: '🎉 진화 완료!',
        successDesc: '당신의 집중이 새로운 형태를 탄생시켰습니다!',
        failTitle: '💀 부화 실패...',
        failDesc: '집중력 부족으로 모든 것이 썩어버렸습니다.',
        newForm: '새 형태',
        earned: '획득 Don',
        totalXP: '누적 경험치',
        backToHome: '홈으로'
    },
    
    pokedex: {
        title: '창조물 도감',
        collected: '수집 현황'
    },
    
    shop: {
        title: '상점',
        categories: '카테고리 해금',
        themes: 'UI 테마',
        buy: '구매',
        owned: '보유중',
        equipped: '장착중',
        equip: '장착',
        notEnough: 'Don이 부족합니다!'
    },
    
    shopItems: {
        themes: {
            dark: { name: '다크 모드', price: 0 },
            neon: { name: '네온 사이버', price: 1000 },
            gold: { name: '로얄 골드', price: 2000 },
            nature: { name: '포레스트', price: 1500 },
            pink: { name: '블라썸 핑크', price: 1500 },
            white: { name: '퓨어 화이트', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 명예의 전당',
        subtitle: '당신의 영광스러운 기록',
        noRecords: '아직 기록이 없습니다.\n첫 번째 도전을 시작해보세요!',
        totalSuccess: '총 성공',
        totalTime: '총 집중 시간',
        bestTier: '최고 티어',
        boast: '의 위대한 여정',
        achievements: '🏅 업적',
        achievementLocked: '미달성',
        ranks: {
            beginner: '🌱 초심자',
            intermediate: '🌿 수련생',
            advanced: '🌳 숙련자',
            expert: '⭐ 전문가',
            master: '👑 마스터',
            legendary: '🏆 전설'
        }
    },
    
    shame: {
        title: '💀 수치의 전당',
        subtitle: '파괴된 것들의 무덤',
        totalFails: '총 실패',
        empty: '실패 기록이 없습니다.\n이대로 유지하세요!',
        clear: '기록 삭제'
    },
    
    settings: {
        title: '설정',
        nickname: '닉네임',
        language: '언어',
        sound: '효과음',
        vibration: '진동',
        reset: '데이터 초기화',
        confirmReset: '정말 모든 데이터를 삭제하시겠습니까?\n이 작업은 되돌릴 수 없습니다.',
        devMode: '개발자 모드',
        devModeDesc: 'Don 10,000,000 + 전체 해금 + 즉시성공 버튼'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 드래곤 테이머', desc: '생명 카테고리 T4 달성' },
        speedDemon: { name: '🚀 스피드광', desc: '탈것 카테고리 T4 달성' },
        landlord: { name: '🏰 건물주', desc: '건물 카테고리 T4 달성' },
        rich: { name: '💰 부자', desc: '재정 카테고리 T4 달성' },
        wizard: { name: '🧙 대마법사', desc: '마법 카테고리 T4 달성' },
        athlete: { name: '🏆 만능 스포츠맨', desc: '스포츠 카테고리 T4 달성' },
        persistent: { name: '💪 끈기의 화신', desc: '총 집중 시간 1000분 돌파' },
        collector: { name: '📚 수집가', desc: '10개 카테고리 T4 달성' },
        master: { name: '👑 만물의 주인', desc: '모든 카테고리 T4 달성' },
        firstStep: { name: '👣 첫 걸음', desc: '첫 번째 집중 성공' },
        tenSuccess: { name: '🔟 열 번의 승리', desc: '10회 집중 성공' },
        hundredSuccess: { name: '💯 백전백승', desc: '100회 집중 성공' }
    },
    
    // ═══════════════════════════════════════════════════════════════════════
    // 🇰🇷 20개 카테고리 (한국어)
    // ═══════════════════════════════════════════════════════════════════════
    categories: {
        life: {
            name: '생명',
            icon: '🥚',
            tiers: {
                1: { name: '알', icon: '🥚' },
                2: { name: '아기 드래곤', icon: '🐣' },
                3: { name: '성체 드래곤', icon: '🐉' },
                4: { name: '신룡', icon: '✨🐉✨' }
            },
            failure: { name: '깨진 계란', icon: '🍳' }
        },
        plant: {
            name: '식물',
            icon: '🌱',
            tiers: {
                1: { name: '새싹', icon: '🌱' },
                2: { name: '풀', icon: '🌿' },
                3: { name: '나무', icon: '🌳' },
                4: { name: '세계수', icon: '🌺' }
            },
            failure: { name: '시든 잡초', icon: '🥀' }
        },
        mineral: {
            name: '광물',
            icon: '🪨',
            tiers: {
                1: { name: '돌멩이', icon: '🪨' },
                2: { name: '원석', icon: '💎' },
                3: { name: '보석', icon: '💍' },
                4: { name: '현자의 돌', icon: '✨💎✨' }
            },
            failure: { name: '먼지', icon: '💨' }
        },
        vehicle: {
            name: '탈것',
            icon: '🛴',
            tiers: {
                1: { name: '킥보드', icon: '🛴' },
                2: { name: '오토바이', icon: '🏍️' },
                3: { name: '스포츠카', icon: '🏎️' },
                4: { name: '우주선', icon: '🚀' }
            },
            failure: { name: '고장난 바퀴', icon: '🛞' }
        },
        weapon: {
            name: '무기',
            icon: '🗡️',
            tiers: {
                1: { name: '나무 검', icon: '🗡️' },
                2: { name: '철검', icon: '⚔️' },
                3: { name: '마검', icon: '🔮' },
                4: { name: '전설의 검', icon: '✨⚔️✨' }
            },
            failure: { name: '부러진 칼', icon: '🔧' }
        },
        building: {
            name: '건물',
            icon: '🏠',
            tiers: {
                1: { name: '오두막', icon: '🏠' },
                2: { name: '저택', icon: '🏛️' },
                3: { name: '성', icon: '🏰' },
                4: { name: '천상의 궁전', icon: '✨🏰✨' }
            },
            failure: { name: '폐허', icon: '🧱' }
        },
        planet: {
            name: '행성',
            icon: '🌑',
            tiers: {
                1: { name: '소행성', icon: '🌑' },
                2: { name: '달', icon: '🌙' },
                3: { name: '행성', icon: '🪐' },
                4: { name: '태양', icon: '☀️' }
            },
            failure: { name: '우주 먼지', icon: '✨' }
        },
        knowledge: {
            name: '지식',
            icon: '📒',
            tiers: {
                1: { name: '낡은 노트', icon: '📒' },
                2: { name: '두꺼운 책', icon: '📖' },
                3: { name: '고서', icon: '📚' },
                4: { name: '진리의 서', icon: '✨📜✨' }
            },
            failure: { name: '찢어진 쪽지', icon: '🗑️' }
        },
        food: {
            name: '음식',
            icon: '🍞',
            tiers: {
                1: { name: '빵', icon: '🍞' },
                2: { name: '케이크', icon: '🍰' },
                3: { name: '만찬', icon: '🍽️' },
                4: { name: '신의 암브로시아', icon: '✨🍷✨' }
            },
            failure: { name: '상한 음식', icon: '🤢' }
        },
        tech: {
            name: '기술',
            icon: '💡',
            tiers: {
                1: { name: '전구', icon: '💡' },
                2: { name: '컴퓨터', icon: '💻' },
                3: { name: '로봇', icon: '🤖' },
                4: { name: '특이점', icon: '✨🌌✨' }
            },
            failure: { name: '고장난 기계', icon: '⚙️' }
        },
        accessory: {
            name: '악세서리',
            icon: '💍',
            tiers: {
                1: { name: '실반지', icon: '💍' },
                2: { name: '은귀걸이', icon: '✨' },
                3: { name: '루비 팔찌', icon: '📿' },
                4: { name: '여신의 목걸이', icon: '👑💎' }
            },
            failure: { name: '녹슨 철사', icon: '🔗' }
        },
        doll: {
            name: '인형',
            icon: '🧸',
            tiers: {
                1: { name: '낡은 곰인형', icon: '🧸' },
                2: { name: '토끼 인형', icon: '🐰' },
                3: { name: '공주 인형', icon: '👸' },
                4: { name: '요정 인형', icon: '🧚✨' }
            },
            failure: { name: '헝겊 조각', icon: '🪡' }
        },
        // 🆕 신규 8개 카테고리
        music: {
            name: '음악',
            icon: '🎵',
            tiers: {
                1: { name: '음표', icon: '🎵' },
                2: { name: '기타', icon: '🎸' },
                3: { name: '피아노', icon: '🎹' },
                4: { name: '오케스트라', icon: '🎻✨' }
            },
            failure: { name: '소음', icon: '📢' }
        },
        art: {
            name: '미술',
            icon: '🖍️',
            tiers: {
                1: { name: '크레용', icon: '🖍️' },
                2: { name: '팔레트', icon: '🎨' },
                3: { name: '명화', icon: '🖼️' },
                4: { name: '걸작', icon: '✨🏛️✨' }
            },
            failure: { name: '물감 얼룩', icon: '💧' }
        },
        finance: {
            name: '재정',
            icon: '💰',
            tiers: {
                1: { name: '동전 주머니', icon: '💰' },
                2: { name: '지폐 다발', icon: '💵' },
                3: { name: '금카드', icon: '💳' },
                4: { name: '무한 재산', icon: '💎💰✨' }
            },
            failure: { name: '파산', icon: '📉' }
        },
        magic: {
            name: '마법',
            icon: '✨',
            tiers: {
                1: { name: '반짝임', icon: '✨' },
                2: { name: '수정구', icon: '🔮' },
                3: { name: '마법사', icon: '🧙' },
                4: { name: '대마법', icon: '⚡🌟' }
            },
            failure: { name: '마력 소진', icon: '💨' }
        },
        ocean: {
            name: '바다',
            icon: '🐚',
            tiers: {
                1: { name: '조개', icon: '🐚' },
                2: { name: '물고기', icon: '🐟' },
                3: { name: '돌고래', icon: '🐬' },
                4: { name: '고래', icon: '🐋✨' }
            },
            failure: { name: '물고기 뼈', icon: '🦴' }
        },
        insect: {
            name: '곤충',
            icon: '🐛',
            tiers: {
                1: { name: '애벌레', icon: '🐛' },
                2: { name: '꿀벌', icon: '🐝' },
                3: { name: '나비', icon: '🦋' },
                4: { name: '황금 나비', icon: '✨🦋✨' }
            },
            failure: { name: '죽은 벌레', icon: '💀' }
        },
        time: {
            name: '시간',
            icon: '⏰',
            tiers: {
                1: { name: '알람시계', icon: '⏰' },
                2: { name: '모래시계', icon: '⏳' },
                3: { name: '괘종시계', icon: '🕰️' },
                4: { name: '영원', icon: '♾️✨' }
            },
            failure: { name: '깨진 시간', icon: '⚡' }
        },
        sport: {
            name: '스포츠',
            icon: '⚽',
            tiers: {
                1: { name: '축구공', icon: '⚽' },
                2: { name: '농구공', icon: '🏀' },
                3: { name: '트로피', icon: '🏆' },
                4: { name: '챔피언', icon: '👑🏆' }
            },
            failure: { name: '부상', icon: '🩹' }
        }
    },
    
    // 성공 격언
    quotes: [
        '지금 이 순간이 미래를 만든다.',
        '포기하면 끝이다. 버텨라.',
        '고통은 일시적이다. 포기는 영원하다.',
        '네가 쉴 때, 누군가는 달린다.',
        '오늘의 땀이 내일의 보석이 된다.',
        '집중은 평범함을 비범함으로 바꾼다.',
        '시작이 반이다. 끝까지 가자.',
        '작은 진전도 진전이다.'
    ],
    
    // 실패 격언 (랜덤)
    failureQuotes: [
        '게으름이 알을 깼습니다...',
        '미래가 박살 났습니다.',
        '집중력 부족이 모든 것을 파괴했습니다.',
        '당신의 꿈이 먼지가 되었습니다.',
        '노력 없이는 아무것도 얻을 수 없습니다.',
        '다음엔 끝까지 버텨보세요.',
        '포기는 실패의 어머니입니다.',
        '시간은 기다려주지 않습니다.'
    ]
},

// ═══════════════════════════════════════════════════════════════════════════
// 🇺🇸 영어 (English)
// ═══════════════════════════════════════════════════════════════════════════
en: {
    app: { title: 'DonDal Run', userSpace: "'s Space" },
    
    welcome: {
        title: 'Welcome!',
        desc: 'Without focus, everything rots away.',
        nicknamePlaceholder: 'Enter nickname',
        hint: '2-10 characters please',
        hintOk: '✓ Perfect!',
        langLabel: 'Select Language',
        startBtn: 'START'
    },
    
    tabs: {
        main: 'Timer',
        pokedex: 'Codex',
        shop: 'Shop',
        fame: 'Fame',
        shame: 'Shame',
        settings: 'Settings'
    },
    
    main: {
        selectCategory: 'Select Category',
        setTime: 'Set Focus Time',
        minutes: 'min',
        start: 'START',
        nextTier: 'Next tier in',
        maxTier: '🎉 Max Tier!',
        nextPreview: 'Next Evolution',
        mystery: '???'
    },
    
    timer: {
        remaining: 'Time Left',
        progress: 'Hatching Progress',
        currentForm: 'Current Form',
        pause: 'Pause',
        resume: 'Resume',
        giveUp: 'Give Up',
        paused: '⏸️ Paused',
        confirmGiveUp: 'Really give up?\nAll progress will be lost.',
        instantSuccess: '⚡ Instant Success'
    },
    
    result: {
        successTitle: '🎉 Evolution Complete!',
        successDesc: 'Your focus birthed a new form!',
        failTitle: '💀 Hatching Failed...',
        failDesc: 'Lack of focus rotted everything.',
        newForm: 'New Form',
        earned: 'Earned Don',
        totalXP: 'Total XP',
        backToHome: 'Home'
    },
    
    pokedex: { title: 'Creature Codex', collected: 'Collected' },
    
    shop: {
        title: 'Shop',
        categories: 'Unlock Categories',
        themes: 'UI Themes',
        buy: 'Buy',
        owned: 'Owned',
        equipped: 'Equipped',
        equip: 'Equip',
        notEnough: 'Not enough Don!'
    },
    
    shopItems: {
        themes: {
            dark: { name: 'Dark Mode', price: 0 },
            neon: { name: 'Neon Cyber', price: 1000 },
            gold: { name: 'Royal Gold', price: 2000 },
            nature: { name: 'Forest', price: 1500 },
            pink: { name: 'Blossom Pink', price: 1500 },
            white: { name: 'Pure White', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 Hall of Fame',
        subtitle: 'Your glorious records',
        noRecords: 'No records yet.\nStart your first challenge!',
        totalSuccess: 'Total Success',
        totalTime: 'Total Focus Time',
        bestTier: 'Best Tier',
        boast: "'s Great Journey",
        achievements: '🏅 Achievements',
        achievementLocked: 'Locked',
        ranks: {
            beginner: '🌱 Beginner',
            intermediate: '🌿 Trainee',
            advanced: '🌳 Skilled',
            expert: '⭐ Expert',
            master: '👑 Master',
            legendary: '🏆 Legend'
        }
    },
    
    shame: {
        title: '💀 Hall of Shame',
        subtitle: 'Graveyard of the fallen',
        totalFails: 'Total Fails',
        empty: 'No failures yet.\nKeep it that way!',
        clear: 'Clear Records'
    },
    
    settings: {
        title: 'Settings',
        nickname: 'Nickname',
        language: 'Language',
        sound: 'Sound',
        vibration: 'Vibration',
        reset: 'Reset Data',
        confirmReset: 'Delete all data?\nThis cannot be undone.',
        devMode: 'Developer Mode',
        devModeDesc: 'Don 10,000,000 + Full Unlock + Instant Success'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 Dragon Tamer', desc: 'Reach T4 in Life category' },
        speedDemon: { name: '🚀 Speed Demon', desc: 'Reach T4 in Vehicle category' },
        landlord: { name: '🏰 Landlord', desc: 'Reach T4 in Building category' },
        rich: { name: '💰 Rich', desc: 'Reach T4 in Finance category' },
        wizard: { name: '🧙 Grand Wizard', desc: 'Reach T4 in Magic category' },
        athlete: { name: '🏆 All-Star Athlete', desc: 'Reach T4 in Sport category' },
        persistent: { name: '💪 Persistent', desc: 'Focus for 1000+ minutes total' },
        collector: { name: '📚 Collector', desc: 'Reach T4 in 10 categories' },
        master: { name: '👑 Master of All', desc: 'Reach T4 in all categories' },
        firstStep: { name: '👣 First Step', desc: 'Complete first focus session' },
        tenSuccess: { name: '🔟 Ten Wins', desc: 'Complete 10 focus sessions' },
        hundredSuccess: { name: '💯 Centurion', desc: 'Complete 100 focus sessions' }
    },
    
    // ═══════════════════════════════════════════════════════════════════════
    // 🇺🇸 20개 카테고리 (영어)
    // ═══════════════════════════════════════════════════════════════════════
    categories: {
        life: {
            name: 'Life',
            icon: '🥚',
            tiers: {
                1: { name: 'Egg', icon: '🥚' },
                2: { name: 'Baby Dragon', icon: '🐣' },
                3: { name: 'Adult Dragon', icon: '🐉' },
                4: { name: 'Divine Dragon', icon: '✨🐉✨' }
            },
            failure: { name: 'Broken Egg', icon: '🍳' }
        },
        plant: {
            name: 'Plant',
            icon: '🌱',
            tiers: {
                1: { name: 'Sprout', icon: '🌱' },
                2: { name: 'Grass', icon: '🌿' },
                3: { name: 'Tree', icon: '🌳' },
                4: { name: 'World Tree', icon: '🌺' }
            },
            failure: { name: 'Wilted Weed', icon: '🥀' }
        },
        mineral: {
            name: 'Mineral',
            icon: '🪨',
            tiers: {
                1: { name: 'Pebble', icon: '🪨' },
                2: { name: 'Gem', icon: '💎' },
                3: { name: 'Jewel', icon: '💍' },
                4: { name: "Philosopher's Stone", icon: '✨💎✨' }
            },
            failure: { name: 'Dust', icon: '💨' }
        },
        vehicle: {
            name: 'Vehicle',
            icon: '🛴',
            tiers: {
                1: { name: 'Scooter', icon: '🛴' },
                2: { name: 'Motorcycle', icon: '🏍️' },
                3: { name: 'Sports Car', icon: '🏎️' },
                4: { name: 'Spaceship', icon: '🚀' }
            },
            failure: { name: 'Broken Wheel', icon: '🛞' }
        },
        weapon: {
            name: 'Weapon',
            icon: '🗡️',
            tiers: {
                1: { name: 'Wooden Sword', icon: '🗡️' },
                2: { name: 'Iron Sword', icon: '⚔️' },
                3: { name: 'Magic Blade', icon: '🔮' },
                4: { name: 'Legendary Sword', icon: '✨⚔️✨' }
            },
            failure: { name: 'Broken Blade', icon: '🔧' }
        },
        building: {
            name: 'Building',
            icon: '🏠',
            tiers: {
                1: { name: 'Hut', icon: '🏠' },
                2: { name: 'Mansion', icon: '🏛️' },
                3: { name: 'Castle', icon: '🏰' },
                4: { name: 'Celestial Palace', icon: '✨🏰✨' }
            },
            failure: { name: 'Ruins', icon: '🧱' }
        },
        planet: {
            name: 'Planet',
            icon: '🌑',
            tiers: {
                1: { name: 'Asteroid', icon: '🌑' },
                2: { name: 'Moon', icon: '🌙' },
                3: { name: 'Planet', icon: '🪐' },
                4: { name: 'Sun', icon: '☀️' }
            },
            failure: { name: 'Space Dust', icon: '✨' }
        },
        knowledge: {
            name: 'Knowledge',
            icon: '📒',
            tiers: {
                1: { name: 'Old Note', icon: '📒' },
                2: { name: 'Thick Book', icon: '📖' },
                3: { name: 'Ancient Tome', icon: '📚' },
                4: { name: 'Book of Truth', icon: '✨📜✨' }
            },
            failure: { name: 'Torn Paper', icon: '🗑️' }
        },
        food: {
            name: 'Food',
            icon: '🍞',
            tiers: {
                1: { name: 'Bread', icon: '🍞' },
                2: { name: 'Cake', icon: '🍰' },
                3: { name: 'Feast', icon: '🍽️' },
                4: { name: 'Ambrosia', icon: '✨🍷✨' }
            },
            failure: { name: 'Rotten Food', icon: '🤢' }
        },
        tech: {
            name: 'Tech',
            icon: '💡',
            tiers: {
                1: { name: 'Light Bulb', icon: '💡' },
                2: { name: 'Computer', icon: '💻' },
                3: { name: 'Robot', icon: '🤖' },
                4: { name: 'Singularity', icon: '✨🌌✨' }
            },
            failure: { name: 'Broken Machine', icon: '⚙️' }
        },
        accessory: {
            name: 'Accessory',
            icon: '💍',
            tiers: {
                1: { name: 'Silver Ring', icon: '💍' },
                2: { name: 'Pearl Earring', icon: '✨' },
                3: { name: 'Ruby Bracelet', icon: '📿' },
                4: { name: "Goddess Necklace", icon: '👑💎' }
            },
            failure: { name: 'Rusty Wire', icon: '🔗' }
        },
        doll: {
            name: 'Doll',
            icon: '🧸',
            tiers: {
                1: { name: 'Old Teddy', icon: '🧸' },
                2: { name: 'Bunny Doll', icon: '🐰' },
                3: { name: 'Princess Doll', icon: '👸' },
                4: { name: 'Fairy Doll', icon: '🧚✨' }
            },
            failure: { name: 'Cloth Scraps', icon: '🪡' }
        },
        // 🆕 NEW 8 Categories
        music: {
            name: 'Music',
            icon: '🎵',
            tiers: {
                1: { name: 'Note', icon: '🎵' },
                2: { name: 'Guitar', icon: '🎸' },
                3: { name: 'Piano', icon: '🎹' },
                4: { name: 'Orchestra', icon: '🎻✨' }
            },
            failure: { name: 'Noise', icon: '📢' }
        },
        art: {
            name: 'Art',
            icon: '🖍️',
            tiers: {
                1: { name: 'Crayon', icon: '🖍️' },
                2: { name: 'Palette', icon: '🎨' },
                3: { name: 'Painting', icon: '🖼️' },
                4: { name: 'Masterpiece', icon: '✨🏛️✨' }
            },
            failure: { name: 'Paint Stain', icon: '💧' }
        },
        finance: {
            name: 'Finance',
            icon: '💰',
            tiers: {
                1: { name: 'Coin Purse', icon: '💰' },
                2: { name: 'Cash Bundle', icon: '💵' },
                3: { name: 'Gold Card', icon: '💳' },
                4: { name: 'Infinite Wealth', icon: '💎💰✨' }
            },
            failure: { name: 'Bankruptcy', icon: '📉' }
        },
        magic: {
            name: 'Magic',
            icon: '✨',
            tiers: {
                1: { name: 'Sparkle', icon: '✨' },
                2: { name: 'Crystal Ball', icon: '🔮' },
                3: { name: 'Wizard', icon: '🧙' },
                4: { name: 'Grand Magic', icon: '⚡🌟' }
            },
            failure: { name: 'Mana Drain', icon: '💨' }
        },
        ocean: {
            name: 'Ocean',
            icon: '🐚',
            tiers: {
                1: { name: 'Shell', icon: '🐚' },
                2: { name: 'Fish', icon: '🐟' },
                3: { name: 'Dolphin', icon: '🐬' },
                4: { name: 'Whale', icon: '🐋✨' }
            },
            failure: { name: 'Fish Bones', icon: '🦴' }
        },
        insect: {
            name: 'Insect',
            icon: '🐛',
            tiers: {
                1: { name: 'Caterpillar', icon: '🐛' },
                2: { name: 'Bee', icon: '🐝' },
                3: { name: 'Butterfly', icon: '🦋' },
                4: { name: 'Golden Butterfly', icon: '✨🦋✨' }
            },
            failure: { name: 'Dead Bug', icon: '💀' }
        },
        time: {
            name: 'Time',
            icon: '⏰',
            tiers: {
                1: { name: 'Alarm Clock', icon: '⏰' },
                2: { name: 'Hourglass', icon: '⏳' },
                3: { name: 'Grandfather Clock', icon: '🕰️' },
                4: { name: 'Eternity', icon: '♾️✨' }
            },
            failure: { name: 'Broken Time', icon: '⚡' }
        },
        sport: {
            name: 'Sport',
            icon: '⚽',
            tiers: {
                1: { name: 'Soccer Ball', icon: '⚽' },
                2: { name: 'Basketball', icon: '🏀' },
                3: { name: 'Trophy', icon: '🏆' },
                4: { name: 'Champion', icon: '👑🏆' }
            },
            failure: { name: 'Injury', icon: '🩹' }
        }
    },
    
    quotes: [
        'This moment creates your future.',
        'Give up and it ends. Hold on.',
        'Pain is temporary. Quitting is forever.',
        'While you rest, someone runs.',
        "Today's sweat becomes tomorrow's gem.",
        'Focus turns ordinary into extraordinary.',
        'Starting is half the battle.',
        'Small progress is still progress.'
    ],
    
    failureQuotes: [
        'Laziness cracked the egg...',
        'Your future is shattered.',
        'Lack of focus destroyed everything.',
        'Your dreams turned to dust.',
        'Nothing is gained without effort.',
        'Try to hold on until the end next time.',
        'Quitting is the mother of failure.',
        'Time waits for no one.'
    ]
},

// ═══════════════════════════════════════════════════════════════════════════
// 🇯🇵 일본어 (Japanese) - Part 1에 포함
// ═══════════════════════════════════════════════════════════════════════════
ja: {
    app: { title: 'ドンダルラン', userSpace: 'のスペース' },
    
    welcome: {
        title: 'ようこそ！',
        desc: '集中しなければ、全てが腐っていく。',
        nicknamePlaceholder: 'ニックネーム入力',
        hint: '2〜10文字で入力してください',
        hintOk: '✓ 完璧です！',
        langLabel: '言語選択',
        startBtn: 'スタート'
    },
    
    tabs: {
        main: 'タイマー',
        pokedex: '図鑑',
        shop: 'ショップ',
        fame: '栄誉',
        shame: '恥辱',
        settings: '設定'
    },
    
    main: {
        selectCategory: 'カテゴリー選択',
        setTime: '集中時間設定',
        minutes: '分',
        start: 'スタート',
        nextTier: '次のティアまで',
        maxTier: '🎉 最高ティア達成！',
        nextPreview: '次の進化',
        mystery: '???'
    },
    
    timer: {
        remaining: '残り時間',
        progress: '孵化進行度',
        currentForm: '現在の形態',
        pause: '一時停止',
        resume: '再開',
        giveUp: '諦める',
        paused: '⏸️ 一時停止中',
        confirmGiveUp: '本当に諦めますか？\n今までの進行が消えます。',
        instantSuccess: '⚡ 即時成功'
    },
    
    result: {
        successTitle: '🎉 進化完了！',
        successDesc: 'あなたの集中が新しい形態を生み出しました！',
        failTitle: '💀 孵化失敗...',
        failDesc: '集中力不足で全てが腐ってしまいました。',
        newForm: '新形態',
        earned: '獲得Don',
        totalXP: '累計経験値',
        backToHome: 'ホームへ'
    },
    
    pokedex: { title: '創造物図鑑', collected: '収集状況' },
    
    shop: {
        title: 'ショップ',
        categories: 'カテゴリー解放',
        themes: 'UIテーマ',
        buy: '購入',
        owned: '所持中',
        equipped: '装着中',
        equip: '装着',
        notEnough: 'Donが足りません！'
    },
    
    shopItems: {
        themes: {
            dark: { name: 'ダークモード', price: 0 },
            neon: { name: 'ネオンサイバー', price: 1000 },
            gold: { name: 'ロイヤルゴールド', price: 2000 },
            nature: { name: 'フォレスト', price: 1500 },
            pink: { name: 'ブロッサムピンク', price: 1500 },
            white: { name: 'ピュアホワイト', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 栄誉の殿堂',
        subtitle: 'あなたの輝かしい記録',
        noRecords: 'まだ記録がありません。\n最初の挑戦を始めましょう！',
        totalSuccess: '総成功',
        totalTime: '総集中時間',
        bestTier: '最高ティア',
        boast: 'の偉大な旅',
        achievements: '🏅 実績',
        achievementLocked: '未達成',
        ranks: {
            beginner: '🌱 初心者',
            intermediate: '🌿 修練生',
            advanced: '🌳 熟練者',
            expert: '⭐ 専門家',
            master: '👑 マスター',
            legendary: '🏆 伝説'
        }
    },
    
    shame: {
        title: '💀 恥辱の殿堂',
        subtitle: '破壊されたものの墓',
        totalFails: '総失敗',
        empty: '失敗記録がありません。\nこのまま維持しましょう！',
        clear: '記録削除'
    },
    
    settings: {
        title: '設定',
        nickname: 'ニックネーム',
        language: '言語',
        sound: '効果音',
        vibration: '振動',
        reset: 'データ初期化',
        confirmReset: '本当に全てのデータを削除しますか？\nこの操作は元に戻せません。',
        devMode: '開発者モード',
        devModeDesc: 'Don 10,000,000 + 全解放 + 即時成功'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 ドラゴンテイマー', desc: '生命カテゴリーT4達成' },
        speedDemon: { name: '🚀 スピード狂', desc: '乗り物カテゴリーT4達成' },
        landlord: { name: '🏰 大地主', desc: '建物カテゴリーT4達成' },
        rich: { name: '💰 大富豪', desc: '財政カテゴリーT4達成' },
        wizard: { name: '🧙 大魔法使い', desc: '魔法カテゴリーT4達成' },
        athlete: { name: '🏆 万能アスリート', desc: 'スポーツカテゴリーT4達成' },
        persistent: { name: '💪 根気の化身', desc: '総集中時間1000分突破' },
        collector: { name: '📚 コレクター', desc: '10カテゴリーT4達成' },
        master: { name: '👑 万物の主', desc: '全カテゴリーT4達成' },
        firstStep: { name: '👣 最初の一歩', desc: '初めての集中成功' },
        tenSuccess: { name: '🔟 十の勝利', desc: '10回集中成功' },
        hundredSuccess: { name: '💯 百戦錬磨', desc: '100回集中成功' }
    },
    
    categories: {
        life: {
            name: '生命', icon: '🥚',
            tiers: { 1: { name: '卵', icon: '🥚' }, 2: { name: 'ベビードラゴン', icon: '🐣' }, 3: { name: '成体ドラゴン', icon: '🐉' }, 4: { name: '神龍', icon: '✨🐉✨' } },
            failure: { name: '割れた卵', icon: '🍳' }
        },
        plant: {
            name: '植物', icon: '🌱',
            tiers: { 1: { name: '芽', icon: '🌱' }, 2: { name: '草', icon: '🌿' }, 3: { name: '木', icon: '🌳' }, 4: { name: '世界樹', icon: '🌺' } },
            failure: { name: '枯れた雑草', icon: '🥀' }
        },
        mineral: {
            name: '鉱物', icon: '🪨',
            tiers: { 1: { name: '小石', icon: '🪨' }, 2: { name: '原石', icon: '💎' }, 3: { name: '宝石', icon: '💍' }, 4: { name: '賢者の石', icon: '✨💎✨' } },
            failure: { name: '塵', icon: '💨' }
        },
        vehicle: {
            name: '乗り物', icon: '🛴',
            tiers: { 1: { name: 'キックボード', icon: '🛴' }, 2: { name: 'バイク', icon: '🏍️' }, 3: { name: 'スポーツカー', icon: '🏎️' }, 4: { name: '宇宙船', icon: '🚀' } },
            failure: { name: '壊れた車輪', icon: '🛞' }
        },
        weapon: {
            name: '武器', icon: '🗡️',
            tiers: { 1: { name: '木の剣', icon: '🗡️' }, 2: { name: '鉄の剣', icon: '⚔️' }, 3: { name: '魔剣', icon: '🔮' }, 4: { name: '伝説の剣', icon: '✨⚔️✨' } },
            failure: { name: '折れた刃', icon: '🔧' }
        },
        building: {
            name: '建物', icon: '🏠',
            tiers: { 1: { name: '小屋', icon: '🏠' }, 2: { name: '邸宅', icon: '🏛️' }, 3: { name: '城', icon: '🏰' }, 4: { name: '天上の宮殿', icon: '✨🏰✨' } },
            failure: { name: '廃墟', icon: '🧱' }
        },
        planet: {
            name: '惑星', icon: '🌑',
            tiers: { 1: { name: '小惑星', icon: '🌑' }, 2: { name: '月', icon: '🌙' }, 3: { name: '惑星', icon: '🪐' }, 4: { name: '太陽', icon: '☀️' } },
            failure: { name: '宇宙塵', icon: '✨' }
        },
        knowledge: {
            name: '知識', icon: '📒',
            tiers: { 1: { name: '古いノート', icon: '📒' }, 2: { name: '分厚い本', icon: '📖' }, 3: { name: '古書', icon: '📚' }, 4: { name: '真理の書', icon: '✨📜✨' } },
            failure: { name: '破れたメモ', icon: '🗑️' }
        },
        food: {
            name: '食べ物', icon: '🍞',
            tiers: { 1: { name: 'パン', icon: '🍞' }, 2: { name: 'ケーキ', icon: '🍰' }, 3: { name: '晩餐', icon: '🍽️' }, 4: { name: 'アンブロシア', icon: '✨🍷✨' } },
            failure: { name: '腐った食べ物', icon: '🤢' }
        },
        tech: {
            name: '技術', icon: '💡',
            tiers: { 1: { name: '電球', icon: '💡' }, 2: { name: 'コンピュータ', icon: '💻' }, 3: { name: 'ロボット', icon: '🤖' }, 4: { name: 'シンギュラリティ', icon: '✨🌌✨' } },
            failure: { name: '壊れた機械', icon: '⚙️' }
        },
        accessory: {
            name: 'アクセサリー', icon: '💍',
            tiers: { 1: { name: 'シルバーリング', icon: '💍' }, 2: { name: 'パールピアス', icon: '✨' }, 3: { name: 'ルビーブレスレット', icon: '📿' }, 4: { name: '女神のネックレス', icon: '👑💎' } },
            failure: { name: '錆びた針金', icon: '🔗' }
        },
        doll: {
            name: '人形', icon: '🧸',
            tiers: { 1: { name: '古いテディベア', icon: '🧸' }, 2: { name: 'うさぎ人形', icon: '🐰' }, 3: { name: 'お姫様人形', icon: '👸' }, 4: { name: '妖精人形', icon: '🧚✨' } },
            failure: { name: '布切れ', icon: '🪡' }
        },
        music: {
            name: '音楽', icon: '🎵',
            tiers: { 1: { name: '音符', icon: '🎵' }, 2: { name: 'ギター', icon: '🎸' }, 3: { name: 'ピアノ', icon: '🎹' }, 4: { name: 'オーケストラ', icon: '🎻✨' } },
            failure: { name: '騒音', icon: '📢' }
        },
        art: {
            name: '美術', icon: '🖍️',
            tiers: { 1: { name: 'クレヨン', icon: '🖍️' }, 2: { name: 'パレット', icon: '🎨' }, 3: { name: '名画', icon: '🖼️' }, 4: { name: '傑作', icon: '✨🏛️✨' } },
            failure: { name: '絵の具の染み', icon: '💧' }
        },
        finance: {
            name: '財政', icon: '💰',
            tiers: { 1: { name: 'コイン袋', icon: '💰' }, 2: { name: '札束', icon: '💵' }, 3: { name: 'ゴールドカード', icon: '💳' }, 4: { name: '無限の富', icon: '💎💰✨' } },
            failure: { name: '破産', icon: '📉' }
        },
        magic: {
            name: '魔法', icon: '✨',
            tiers: { 1: { name: 'きらめき', icon: '✨' }, 2: { name: '水晶玉', icon: '🔮' }, 3: { name: '魔法使い', icon: '🧙' }, 4: { name: '大魔法', icon: '⚡🌟' } },
            failure: { name: 'マナ切れ', icon: '💨' }
        },
        ocean: {
            name: '海', icon: '🐚',
            tiers: { 1: { name: '貝殻', icon: '🐚' }, 2: { name: '魚', icon: '🐟' }, 3: { name: 'イルカ', icon: '🐬' }, 4: { name: 'クジラ', icon: '🐋✨' } },
            failure: { name: '魚の骨', icon: '🦴' }
        },
        insect: {
            name: '昆虫', icon: '🐛',
            tiers: { 1: { name: '芋虫', icon: '🐛' }, 2: { name: 'ミツバチ', icon: '🐝' }, 3: { name: '蝶', icon: '🦋' }, 4: { name: '黄金の蝶', icon: '✨🦋✨' } },
            failure: { name: '死んだ虫', icon: '💀' }
        },
        time: {
            name: '時間', icon: '⏰',
            tiers: { 1: { name: '目覚まし時計', icon: '⏰' }, 2: { name: '砂時計', icon: '⏳' }, 3: { name: '柱時計', icon: '🕰️' }, 4: { name: '永遠', icon: '♾️✨' } },
            failure: { name: '壊れた時間', icon: '⚡' }
        },
        sport: {
            name: 'スポーツ', icon: '⚽',
            tiers: { 1: { name: 'サッカーボール', icon: '⚽' }, 2: { name: 'バスケットボール', icon: '🏀' }, 3: { name: 'トロフィー', icon: '🏆' }, 4: { name: 'チャンピオン', icon: '👑🏆' } },
            failure: { name: '怪我', icon: '🩹' }
        }
    },
    
    quotes: [
        '今この瞬間が未来を作る。',
        '諦めたら終わり。耐えろ。',
        '痛みは一時的。諦めは永遠。',
        'あなたが休む時、誰かは走る。',
        '今日の汗が明日の宝石になる。',
        '集中は平凡を非凡に変える。',
        '始まりは半分だ。最後まで行こう。',
        '小さな進歩も進歩だ。'
    ],
    
    failureQuotes: [
        '怠惰が卵を割りました...',
        'あなたの未来は粉々になりました。',
        '集中力不足がすべてを破壊しました。',
        'あなたの夢は塵になりました。',
        '努力なしには何も得られません。',
        '次は最後まで耐えてみてください。',
        '諦めは失敗の母です。',
        '時間は誰も待ってくれません。'
    ]
},

// ═══════════════════════════════════════════════════════════════════════════
// Part 1 끝 - Part 2에서 중국어(zh), 스페인어(es), 힌디어(hi) 계속...
// ═══════════════════════════════════════════════════════════════════════════
zh: {
    app: { title: '冬达伦', userSpace: '的空间' },
    
    welcome: {
        title: '欢迎！',
        desc: '不专注，一切都会腐烂。',
        nicknamePlaceholder: '输入昵称',
        hint: '请输入2-10个字符',
        hintOk: '✓ 完美！',
        langLabel: '选择语言',
        startBtn: '开始'
    },
    
    tabs: {
        main: '计时器',
        pokedex: '图鉴',
        shop: '商店',
        fame: '荣耀',
        shame: '耻辱',
        settings: '设置'
    },
    
    main: {
        selectCategory: '选择类别',
        setTime: '设置专注时间',
        minutes: '分钟',
        start: '开始',
        nextTier: '下一阶段还需',
        maxTier: '🎉 已达最高阶段！',
        nextPreview: '下一进化',
        mystery: '???'
    },
    
    timer: {
        remaining: '剩余时间',
        progress: '孵化进度',
        currentForm: '当前形态',
        pause: '暂停',
        resume: '继续',
        giveUp: '放弃',
        paused: '⏸️ 已暂停',
        confirmGiveUp: '确定要放弃吗？\
所有进度将会丢失。',
        instantSuccess: '⚡ 立即成功'
    },
    
    result: {
        successTitle: '🎉 进化完成！',
        successDesc: '你的专注孕育了新的形态！',
        failTitle: '💀 孵化失败...',
        failDesc: '缺乏专注导致一切腐烂。',
        newForm: '新形态',
        earned: '获得Don',
        totalXP: '累计经验值',
        backToHome: '返回首页'
    },
    
    pokedex: { title: '创造物图鉴', collected: '收集状况' },
    
    shop: {
        title: '商店',
        categories: '解锁类别',
        themes: 'UI主题',
        buy: '购买',
        owned: '已拥有',
        equipped: '已装备',
        equip: '装备',
        notEnough: 'Don不足！'
    },
    
    shopItems: {
        themes: {
            dark: { name: '暗黑模式', price: 0 },
            neon: { name: '霓虹赛博', price: 1000 },
            gold: { name: '皇家金色', price: 2000 },
            nature: { name: '森林', price: 1500 },
            pink: { name: '樱花粉', price: 1500 },
            white: { name: '纯白', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 荣耀殿堂',
        subtitle: '你的光辉记录',
        noRecords: '暂无记录。\
开始你的第一次挑战吧！',
        totalSuccess: '总成功',
        totalTime: '总专注时间',
        bestTier: '最高阶段',
        boast: '的伟大旅程',
        achievements: '🏅 成就',
        achievementLocked: '未解锁',
        ranks: {
            beginner: '🌱 初学者',
            intermediate: '🌿 学徒',
            advanced: '🌳 熟练者',
            expert: '⭐ 专家',
            master: '👑 大师',
            legendary: '🏆 传奇'
        }
    },
    
    shame: {
        title: '💀 耻辱殿堂',
        subtitle: '被毁灭者的墓地',
        totalFails: '总失败',
        empty: '没有失败记录。\
继续保持！',
        clear: '清除记录'
    },
    
    settings: {
        title: '设置',
        nickname: '昵称',
        language: '语言',
        sound: '音效',
        vibration: '振动',
        reset: '重置数据',
        confirmReset: '确定要删除所有数据吗？\
此操作无法撤销。',
        devMode: '开发者模式',
        devModeDesc: 'Don 10,000,000 + 全部解锁 + 立即成功'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 驯龙者', desc: '生命类别达到T4' },
        speedDemon: { name: '🚀 速度狂魔', desc: '载具类别达到T4' },
        landlord: { name: '🏰 大地主', desc: '建筑类别达到T4' },
        rich: { name: '💰 富豪', desc: '财政类别达到T4' },
        wizard: { name: '🧙 大法师', desc: '魔法类别达到T4' },
        athlete: { name: '🏆 全能运动员', desc: '运动类别达到T4' },
        persistent: { name: '💪 坚持不懈', desc: '总专注时间超过1000分钟' },
        collector: { name: '📚 收藏家', desc: '10个类别达到T4' },
        master: { name: '👑 万物之主', desc: '所有类别达到T4' },
        firstStep: { name: '👣 第一步', desc: '完成第一次专注' },
        tenSuccess: { name: '🔟 十连胜', desc: '完成10次专注' },
        hundredSuccess: { name: '💯 百战百胜', desc: '完成100次专注' }
    },
    
    categories: {
        life: {
            name: '生命', icon: '🥚',
            tiers: { 1: { name: '蛋', icon: '🥚' }, 2: { name: '幼龙', icon: '🐣' }, 3: { name: '成年龙', icon: '🐉' }, 4: { name: '神龙', icon: '✨🐉✨' } },
            failure: { name: '碎蛋', icon: '🍳' }
        },
        plant: {
            name: '植物', icon: '🌱',
            tiers: { 1: { name: '嫩芽', icon: '🌱' }, 2: { name: '草', icon: '🌿' }, 3: { name: '树', icon: '🌳' }, 4: { name: '世界树', icon: '🌺' } },
            failure: { name: '枯草', icon: '🥀' }
        },
        mineral: {
            name: '矿物', icon: '🪨',
            tiers: { 1: { name: '石子', icon: '🪨' }, 2: { name: '原石', icon: '💎' }, 3: { name: '宝石', icon: '💍' }, 4: { name: '贤者之石', icon: '✨💎✨' } },
            failure: { name: '尘土', icon: '💨' }
        },
        vehicle: {
            name: '载具', icon: '🛴',
            tiers: { 1: { name: '滑板车', icon: '🛴' }, 2: { name: '摩托车', icon: '🏍️' }, 3: { name: '跑车', icon: '🏎️' }, 4: { name: '宇宙飞船', icon: '🚀' } },
            failure: { name: '破轮子', icon: '🛞' }
        },
        weapon: {
            name: '武器', icon: '🗡️',
            tiers: { 1: { name: '木剑', icon: '🗡️' }, 2: { name: '铁剑', icon: '⚔️' }, 3: { name: '魔剑', icon: '🔮' }, 4: { name: '传说之剑', icon: '✨⚔️✨' } },
            failure: { name: '断剑', icon: '🔧' }
        },
        building: {
            name: '建筑', icon: '🏠',
            tiers: { 1: { name: '小屋', icon: '🏠' }, 2: { name: '豪宅', icon: '🏛️' }, 3: { name: '城堡', icon: '🏰' }, 4: { name: '天宫', icon: '✨🏰✨' } },
            failure: { name: '废墟', icon: '🧱' }
        },
        planet: {
            name: '星球', icon: '🌑',
            tiers: { 1: { name: '小行星', icon: '🌑' }, 2: { name: '月亮', icon: '🌙' }, 3: { name: '行星', icon: '🪐' }, 4: { name: '太阳', icon: '☀️' } },
            failure: { name: '宇宙尘', icon: '✨' }
        },
        knowledge: {
            name: '知识', icon: '📒',
            tiers: { 1: { name: '旧笔记', icon: '📒' }, 2: { name: '厚书', icon: '📖' }, 3: { name: '古籍', icon: '📚' }, 4: { name: '真理之书', icon: '✨📜✨' } },
            failure: { name: '碎纸', icon: '🗑️' }
        },
        food: {
            name: '食物', icon: '🍞',
            tiers: { 1: { name: '面包', icon: '🍞' }, 2: { name: '蛋糕', icon: '🍰' }, 3: { name: '盛宴', icon: '🍽️' }, 4: { name: '神之甘露', icon: '✨🍷✨' } },
            failure: { name: '腐烂食物', icon: '🤢' }
        },
        tech: {
            name: '科技', icon: '💡',
            tiers: { 1: { name: '灯泡', icon: '💡' }, 2: { name: '电脑', icon: '💻' }, 3: { name: '机器人', icon: '🤖' }, 4: { name: '奇点', icon: '✨🌌✨' } },
            failure: { name: '坏机器', icon: '⚙️' }
        },
        accessory: {
            name: '饰品', icon: '💍',
            tiers: { 1: { name: '银戒指', icon: '💍' }, 2: { name: '珍珠耳环', icon: '✨' }, 3: { name: '红宝石手链', icon: '📿' }, 4: { name: '女神项链', icon: '👑💎' } },
            failure: { name: '生锈铁丝', icon: '🔗' }
        },
        doll: {
            name: '玩偶', icon: '🧸',
            tiers: { 1: { name: '旧泰迪熊', icon: '🧸' }, 2: { name: '兔子玩偶', icon: '🐰' }, 3: { name: '公主玩偶', icon: '👸' }, 4: { name: '精灵玩偶', icon: '🧚✨' } },
            failure: { name: '布片', icon: '🪡' }
        },
        music: {
            name: '音乐', icon: '🎵',
            tiers: { 1: { name: '音符', icon: '🎵' }, 2: { name: '吉他', icon: '🎸' }, 3: { name: '钢琴', icon: '🎹' }, 4: { name: '交响乐', icon: '🎻✨' } },
            failure: { name: '噪音', icon: '📢' }
        },
        art: {
            name: '美术', icon: '🖍️',
            tiers: { 1: { name: '蜡笔', icon: '🖍️' }, 2: { name: '调色板', icon: '🎨' }, 3: { name: '名画', icon: '🖼️' }, 4: { name: '杰作', icon: '✨🏛️✨' } },
            failure: { name: '污渍', icon: '💧' }
        },
        finance: {
            name: '财政', icon: '💰',
            tiers: { 1: { name: '钱袋', icon: '💰' }, 2: { name: '钞票', icon: '💵' }, 3: { name: '金卡', icon: '💳' }, 4: { name: '无限财富', icon: '💎💰✨' } },
            failure: { name: '破产', icon: '📉' }
        },
        magic: {
            name: '魔法', icon: '✨',
            tiers: { 1: { name: '闪光', icon: '✨' }, 2: { name: '水晶球', icon: '🔮' }, 3: { name: '法师', icon: '🧙' }, 4: { name: '大魔法', icon: '⚡🌟' } },
            failure: { name: '魔力耗尽', icon: '💨' }
        },
        ocean: {
            name: '海洋', icon: '🐚',
            tiers: { 1: { name: '贝壳', icon: '🐚' }, 2: { name: '鱼', icon: '🐟' }, 3: { name: '海豚', icon: '🐬' }, 4: { name: '鲸鱼', icon: '🐋✨' } },
            failure: { name: '鱼骨', icon: '🦴' }
        },
        insect: {
            name: '昆虫', icon: '🐛',
            tiers: { 1: { name: '毛毛虫', icon: '🐛' }, 2: { name: '蜜蜂', icon: '🐝' }, 3: { name: '蝴蝶', icon: '🦋' }, 4: { name: '金蝴蝶', icon: '✨🦋✨' } },
            failure: { name: '死虫', icon: '💀' }
        },
        time: {
            name: '时间', icon: '⏰',
            tiers: { 1: { name: '闹钟', icon: '⏰' }, 2: { name: '沙漏', icon: '⏳' }, 3: { name: '落地钟', icon: '🕰️' }, 4: { name: '永恒', icon: '♾️✨' } },
            failure: { name: '碎裂时间', icon: '⚡' }
        },
        sport: {
            name: '运动', icon: '⚽',
            tiers: { 1: { name: '足球', icon: '⚽' }, 2: { name: '篮球', icon: '🏀' }, 3: { name: '奖杯', icon: '🏆' }, 4: { name: '冠军', icon: '👑🏆' } },
            failure: { name: '受伤', icon: '🩹' }
        }
    },
    
    quotes: [
        '此刻创造未来。',
        '放弃就结束了。坚持住。',
        '痛苦是暂时的，放弃是永远的。',
        '你休息时，别人在奔跑。',
        '今天的汗水变成明天的宝石。',
        '专注将平凡变成非凡。',
        '开始是成功的一半。',
        '小进步也是进步。'
    ],
    
    failureQuotes: [
        '懒惰打碎了蛋...',
        '你的未来破碎了。',
        '缺乏专注毁掉了一切。',
        '你的梦想化为尘土。',
        '不努力就没有收获。',
        '下次请坚持到最后。',
        '放弃是失败之母。',
        '时间不等人。'
    ]
},

// ═══════════════════════════════════════════════════════════════════════════
// 🇪🇸 스페인어 (Spanish)
// ═══════════════════════════════════════════════════════════════════════════
es: {
    app: { title: 'DonDal Run', userSpace: ' Espacio' },
    
    welcome: {
        title: '¡Bienvenido!',
        desc: 'Sin concentración, todo se pudre.',
        nicknamePlaceholder: 'Ingresa tu apodo',
        hint: '2-10 caracteres por favor',
        hintOk: '✓ ¡Perfecto!',
        langLabel: 'Seleccionar idioma',
        startBtn: 'COMENZAR'
    },
    
    tabs: {
        main: 'Temporizador',
        pokedex: 'Códice',
        shop: 'Tienda',
        fame: 'Fama',
        shame: 'Vergüenza',
        settings: 'Ajustes'
    },
    
    main: {
        selectCategory: 'Seleccionar categoría',
        setTime: 'Configurar tiempo de enfoque',
        minutes: 'min',
        start: 'COMENZAR',
        nextTier: 'Siguiente nivel en',
        maxTier: '🎉 ¡Nivel máximo!',
        nextPreview: 'Siguiente evolución',
        mystery: '???'
    },
    
    timer: {
        remaining: 'Tiempo restante',
        progress: 'Progreso de eclosión',
        currentForm: 'Forma actual',
        pause: 'Pausar',
        resume: 'Reanudar',
        giveUp: 'Rendirse',
        paused: '⏸️ En pausa',
        confirmGiveUp: '¿Rendirse de verdad?\
Todo el progreso se perderá.',
        instantSuccess: '⚡ Éxito instantáneo'
    },
    
    result: {
        successTitle: '🎉 ¡Evolución completa!',
        successDesc: '¡Tu concentración dio vida a una nueva forma!',
        failTitle: '💀 Eclosión fallida...',
        failDesc: 'La falta de enfoque pudrió todo.',
        newForm: 'Nueva forma',
        earned: 'Don ganado',
        totalXP: 'XP total',
        backToHome: 'Inicio'
    },
    
    pokedex: { title: 'Códice de criaturas', collected: 'Recolectado' },
    
    shop: {
        title: 'Tienda',
        categories: 'Desbloquear categorías',
        themes: 'Temas de UI',
        buy: 'Comprar',
        owned: 'Poseído',
        equipped: 'Equipado',
        equip: 'Equipar',
        notEnough: '¡Don insuficiente!'
    },
    
    shopItems: {
        themes: {
            dark: { name: 'Modo oscuro', price: 0 },
            neon: { name: 'Neón cyber', price: 1000 },
            gold: { name: 'Oro real', price: 2000 },
            nature: { name: 'Bosque', price: 1500 },
            pink: { name: 'Rosa flor', price: 1500 },
            white: { name: 'Blanco puro', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 Salón de la Fama',
        subtitle: 'Tus gloriosos registros',
        noRecords: 'Sin registros aún.\
¡Comienza tu primer desafío!',
        totalSuccess: 'Éxitos totales',
        totalTime: 'Tiempo total de enfoque',
        bestTier: 'Mejor nivel',
        boast: ' Gran viaje',
        achievements: '🏅 Logros',
        achievementLocked: 'Bloqueado',
        ranks: {
            beginner: '🌱 Principiante',
            intermediate: '🌿 Aprendiz',
            advanced: '🌳 Experto',
            expert: '⭐ Profesional',
            master: '👑 Maestro',
            legendary: '🏆 Leyenda'
        }
    },
    
    shame: {
        title: '💀 Salón de la Vergüenza',
        subtitle: 'Cementerio de los caídos',
        totalFails: 'Fallos totales',
        empty: 'Sin fallos aún.\
¡Mantente así!',
        clear: 'Borrar registros'
    },
    
    settings: {
        title: 'Ajustes',
        nickname: 'Apodo',
        language: 'Idioma',
        sound: 'Sonido',
        vibration: 'Vibración',
        reset: 'Restablecer datos',
        confirmReset: '¿Eliminar todos los datos?\
Esto no se puede deshacer.',
        devMode: 'Modo desarrollador',
        devModeDesc: 'Don 10,000,000 + Desbloqueo total + Éxito instantáneo'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 Domador de dragones', desc: 'Alcanzar T4 en categoría Vida' },
        speedDemon: { name: '🚀 Demonio de velocidad', desc: 'Alcanzar T4 en categoría Vehículo' },
        landlord: { name: '🏰 Terrateniente', desc: 'Alcanzar T4 en categoría Edificio' },
        rich: { name: '💰 Rico', desc: 'Alcanzar T4 en categoría Finanzas' },
        wizard: { name: '🧙 Gran mago', desc: 'Alcanzar T4 en categoría Magia' },
        athlete: { name: '🏆 Atleta estrella', desc: 'Alcanzar T4 en categoría Deporte' },
        persistent: { name: '💪 Persistente', desc: 'Enfocar más de 1000 minutos en total' },
        collector: { name: '📚 Coleccionista', desc: 'Alcanzar T4 en 10 categorías' },
        master: { name: '👑 Maestro de todo', desc: 'Alcanzar T4 en todas las categorías' },
        firstStep: { name: '👣 Primer paso', desc: 'Completar primera sesión de enfoque' },
        tenSuccess: { name: '🔟 Diez victorias', desc: 'Completar 10 sesiones de enfoque' },
        hundredSuccess: { name: '💯 Centurión', desc: 'Completar 100 sesiones de enfoque' }
    },
    
    categories: {
        life: {
            name: 'Vida', icon: '🥚',
            tiers: { 1: { name: 'Huevo', icon: '🥚' }, 2: { name: 'Bebé dragón', icon: '🐣' }, 3: { name: 'Dragón adulto', icon: '🐉' }, 4: { name: 'Dragón divino', icon: '✨🐉✨' } },
            failure: { name: 'Huevo roto', icon: '🍳' }
        },
        plant: {
            name: 'Planta', icon: '🌱',
            tiers: { 1: { name: 'Brote', icon: '🌱' }, 2: { name: 'Hierba', icon: '🌿' }, 3: { name: 'Árbol', icon: '🌳' }, 4: { name: 'Árbol del mundo', icon: '🌺' } },
            failure: { name: 'Hierba marchita', icon: '🥀' }
        },
        mineral: {
            name: 'Mineral', icon: '🪨',
            tiers: { 1: { name: 'Guijarro', icon: '🪨' }, 2: { name: 'Gema', icon: '💎' }, 3: { name: 'Joya', icon: '💍' }, 4: { name: 'Piedra filosofal', icon: '✨💎✨' } },
            failure: { name: 'Polvo', icon: '💨' }
        },
        vehicle: {
            name: 'Vehículo', icon: '🛴',
            tiers: { 1: { name: 'Patinete', icon: '🛴' }, 2: { name: 'Motocicleta', icon: '🏍️' }, 3: { name: 'Deportivo', icon: '🏎️' }, 4: { name: 'Nave espacial', icon: '🚀' } },
            failure: { name: 'Rueda rota', icon: '🛞' }
        },
        weapon: {
            name: 'Arma', icon: '🗡️',
            tiers: { 1: { name: 'Espada de madera', icon: '🗡️' }, 2: { name: 'Espada de hierro', icon: '⚔️' }, 3: { name: 'Espada mágica', icon: '🔮' }, 4: { name: 'Espada legendaria', icon: '✨⚔️✨' } },
            failure: { name: 'Hoja rota', icon: '🔧' }
        },
        building: {
            name: 'Edificio', icon: '🏠',
            tiers: { 1: { name: 'Cabaña', icon: '🏠' }, 2: { name: 'Mansión', icon: '🏛️' }, 3: { name: 'Castillo', icon: '🏰' }, 4: { name: 'Palacio celestial', icon: '✨🏰✨' } },
            failure: { name: 'Ruinas', icon: '🧱' }
        },
        planet: {
            name: 'Planeta', icon: '🌑',
            tiers: { 1: { name: 'Asteroide', icon: '🌑' }, 2: { name: 'Luna', icon: '🌙' }, 3: { name: 'Planeta', icon: '🪐' }, 4: { name: 'Sol', icon: '☀️' } },
            failure: { name: 'Polvo espacial', icon: '✨' }
        },
        knowledge: {
            name: 'Conocimiento', icon: '📒',
            tiers: { 1: { name: 'Nota vieja', icon: '📒' }, 2: { name: 'Libro grueso', icon: '📖' }, 3: { name: 'Tomo antiguo', icon: '📚' }, 4: { name: 'Libro de la verdad', icon: '✨📜✨' } },
            failure: { name: 'Papel rasgado', icon: '🗑️' }
        },
        food: {
            name: 'Comida', icon: '🍞',
            tiers: { 1: { name: 'Pan', icon: '🍞' }, 2: { name: 'Pastel', icon: '🍰' }, 3: { name: 'Banquete', icon: '🍽️' }, 4: { name: 'Ambrosía', icon: '✨🍷✨' } },
            failure: { name: 'Comida podrida', icon: '🤢' }
        },
        tech: {
            name: 'Tecnología', icon: '💡',
            tiers: { 1: { name: 'Bombilla', icon: '💡' }, 2: { name: 'Computadora', icon: '💻' }, 3: { name: 'Robot', icon: '🤖' }, 4: { name: 'Singularidad', icon: '✨🌌✨' } },
            failure: { name: 'Máquina rota', icon: '⚙️' }
        },
        accessory: {
            name: 'Accesorio', icon: '💍',
            tiers: { 1: { name: 'Anillo de plata', icon: '💍' }, 2: { name: 'Arete de perla', icon: '✨' }, 3: { name: 'Pulsera de rubí', icon: '📿' }, 4: { name: 'Collar de diosa', icon: '👑💎' } },
            failure: { name: 'Alambre oxidado', icon: '🔗' }
        },
        doll: {
            name: 'Muñeca', icon: '🧸',
            tiers: { 1: { name: 'Oso viejo', icon: '🧸' }, 2: { name: 'Muñeca de conejo', icon: '🐰' }, 3: { name: 'Muñeca princesa', icon: '👸' }, 4: { name: 'Muñeca hada', icon: '🧚✨' } },
            failure: { name: 'Retazos de tela', icon: '🪡' }
        },
        music: {
            name: 'Música', icon: '🎵',
            tiers: { 1: { name: 'Nota', icon: '🎵' }, 2: { name: 'Guitarra', icon: '🎸' }, 3: { name: 'Piano', icon: '🎹' }, 4: { name: 'Orquesta', icon: '🎻✨' } },
            failure: { name: 'Ruido', icon: '📢' }
        },
        art: {
            name: 'Arte', icon: '🖍️',
            tiers: { 1: { name: 'Crayón', icon: '🖍️' }, 2: { name: 'Paleta', icon: '🎨' }, 3: { name: 'Pintura', icon: '🖼️' }, 4: { name: 'Obra maestra', icon: '✨🏛️✨' } },
            failure: { name: 'Mancha de pintura', icon: '💧' }
        },
        finance: {
            name: 'Finanzas', icon: '💰',
            tiers: { 1: { name: 'Bolsa de monedas', icon: '💰' }, 2: { name: 'Fajos de billetes', icon: '💵' }, 3: { name: 'Tarjeta de oro', icon: '💳' }, 4: { name: 'Riqueza infinita', icon: '💎💰✨' } },
            failure: { name: 'Bancarrota', icon: '📉' }
        },
        magic: {
            name: 'Magia', icon: '✨',
            tiers: { 1: { name: 'Destello', icon: '✨' }, 2: { name: 'Bola de cristal', icon: '🔮' }, 3: { name: 'Mago', icon: '🧙' }, 4: { name: 'Gran magia', icon: '⚡🌟' } },
            failure: { name: 'Maná agotado', icon: '💨' }
        },
        ocean: {
            name: 'Océano', icon: '🐚',
            tiers: { 1: { name: 'Concha', icon: '🐚' }, 2: { name: 'Pez', icon: '🐟' }, 3: { name: 'Delfín', icon: '🐬' }, 4: { name: 'Ballena', icon: '🐋✨' } },
            failure: { name: 'Espinas de pez', icon: '🦴' }
        },
        insect: {
            name: 'Insecto', icon: '🐛',
            tiers: { 1: { name: 'Oruga', icon: '🐛' }, 2: { name: 'Abeja', icon: '🐝' }, 3: { name: 'Mariposa', icon: '🦋' }, 4: { name: 'Mariposa dorada', icon: '✨🦋✨' } },
            failure: { name: 'Insecto muerto', icon: '💀' }
        },
        time: {
            name: 'Tiempo', icon: '⏰',
            tiers: { 1: { name: 'Despertador', icon: '⏰' }, 2: { name: 'Reloj de arena', icon: '⏳' }, 3: { name: 'Reloj de péndulo', icon: '🕰️' }, 4: { name: 'Eternidad', icon: '♾️✨' } },
            failure: { name: 'Tiempo roto', icon: '⚡' }
        },
        sport: {
            name: 'Deporte', icon: '⚽',
            tiers: { 1: { name: 'Balón de fútbol', icon: '⚽' }, 2: { name: 'Balón de baloncesto', icon: '🏀' }, 3: { name: 'Trofeo', icon: '🏆' }, 4: { name: 'Campeón', icon: '👑🏆' } },
            failure: { name: 'Lesión', icon: '🩹' }
        }
    },
    
    quotes: [
        'Este momento crea tu futuro.',
        'Rendirse es el fin. Resiste.',
        'El dolor es temporal. Rendirse es eterno.',
        'Mientras descansas, alguien corre.',
        'El sudor de hoy es la joya de mañana.',
        'El enfoque convierte lo ordinario en extraordinario.',
        'Empezar es la mitad de la batalla.',
        'Un pequeño progreso sigue siendo progreso.'
    ],
    
    failureQuotes: [
        'La pereza rompió el huevo...',
        'Tu futuro se ha destrozado.',
        'La falta de enfoque destruyó todo.',
        'Tus sueños se convirtieron en polvo.',
        'Nada se gana sin esfuerzo.',
        'Intenta resistir hasta el final la próxima vez.',
        'Rendirse es la madre del fracaso.',
        'El tiempo no espera a nadie.'
    ]
},

// ═══════════════════════════════════════════════════════════════════════════
// 🇮🇳 힌디어 (Hindi)
// ═══════════════════════════════════════════════════════════════════════════
hi: {
    app: { title: 'डॉनडाल रन', userSpace: ' का स्थान' },
    
    welcome: {
        title: 'स्वागत है!',
        desc: 'ध्यान के बिना, सब कुछ सड़ जाता है।',
        nicknamePlaceholder: 'उपनाम दर्ज करें',
        hint: 'कृपया 2-10 अक्षर दर्ज करें',
        hintOk: '✓ बिल्कुल सही!',
        langLabel: 'भाषा चुनें',
        startBtn: 'शुरू करें'
    },
    
    tabs: {
        main: 'टाइमर',
        pokedex: 'संग्रह',
        shop: 'दुकान',
        fame: 'प्रसिद्धि',
        shame: 'शर्म',
        settings: 'सेटिंग्स'
    },
    
    main: {
        selectCategory: 'श्रेणी चुनें',
        setTime: 'फोकस समय सेट करें',
        minutes: 'मिनट',
        start: 'शुरू करें',
        nextTier: 'अगला स्तर',
        maxTier: '🎉 अधिकतम स्तर!',
        nextPreview: 'अगला विकास',
        mystery: '???'
    },
    
    timer: {
        remaining: 'शेष समय',
        progress: 'हैचिंग प्रगति',
        currentForm: 'वर्तमान रूप',
        pause: 'रोकें',
        resume: 'जारी रखें',
        giveUp: 'हार मानें',
        paused: '⏸️ रुका हुआ',
        confirmGiveUp: 'सच में हार मानना है?\
सारी प्रगति खो जाएगी।',
        instantSuccess: '⚡ तुरंत सफलता'
    },
    
    result: {
        successTitle: '🎉 विकास पूर्ण!',
        successDesc: 'आपके ध्यान ने एक नया रूप दिया!',
        failTitle: '💀 हैचिंग विफल...',
        failDesc: 'ध्यान की कमी से सब सड़ गया।',
        newForm: 'नया रूप',
        earned: 'अर्जित Don',
        totalXP: 'कुल XP',
        backToHome: 'होम'
    },
    
    pokedex: { title: 'जीव संग्रह', collected: 'संग्रहित' },
    
    shop: {
        title: 'दुकान',
        categories: 'श्रेणियाँ अनलॉक करें',
        themes: 'UI थीम',
        buy: 'खरीदें',
        owned: 'स्वामित्व',
        equipped: 'सुसज्जित',
        equip: 'लगाएं',
        notEnough: 'Don पर्याप्त नहीं!'
    },
    
    shopItems: {
        themes: {
            dark: { name: 'डार्क मोड', price: 0 },
            neon: { name: 'नियॉन साइबर', price: 1000 },
            gold: { name: 'रॉयल गोल्ड', price: 2000 },
            nature: { name: 'फॉरेस्ट', price: 1500 },
            pink: { name: 'ब्लॉसम पिंक', price: 1500 },
            white: { name: 'प्योर व्हाइट', price: 1500 }
        }
    },
    
    fame: {
        title: '🏆 गौरव का हॉल',
        subtitle: 'आपके शानदार रिकॉर्ड',
        noRecords: 'अभी कोई रिकॉर्ड नहीं।\
अपनी पहली चुनौती शुरू करें!',
        totalSuccess: 'कुल सफलता',
        totalTime: 'कुल फोकस समय',
        bestTier: 'सर्वश्रेष्ठ स्तर',
        boast: ' की महान यात्रा',
        achievements: '🏅 उपलब्धियाँ',
        achievementLocked: 'लॉक',
        ranks: {
            beginner: '🌱 शुरुआती',
            intermediate: '🌿 प्रशिक्षु',
            advanced: '🌳 कुशल',
            expert: '⭐ विशेषज्ञ',
            master: '👑 मास्टर',
            legendary: '🏆 किंवदंती'
        }
    },
    
    shame: {
        title: '💀 शर्म का हॉल',
        subtitle: 'गिरे हुओं का कब्रिस्तान',
        totalFails: 'कुल विफलताएं',
        empty: 'कोई विफलता नहीं।\
ऐसे ही रखें!',
        clear: 'रिकॉर्ड साफ़ करें'
    },
    
    settings: {
        title: 'सेटिंग्स',
        nickname: 'उपनाम',
        language: 'भाषा',
        sound: 'ध्वनि',
        vibration: 'कंपन',
        reset: 'डेटा रीसेट',
        confirmReset: 'सभी डेटा हटाएं?\
यह पूर्ववत नहीं किया जा सकता।',
        devMode: 'डेवलपर मोड',
        devModeDesc: 'Don 10,000,000 + पूर्ण अनलॉक + तुरंत सफलता'
    },
    
    achievements: {
        dragonTamer: { name: '🐉 ड्रैगन टेमर', desc: 'जीवन श्रेणी में T4 प्राप्त करें' },
        speedDemon: { name: '🚀 स्पीड डेमन', desc: 'वाहन श्रेणी में T4 प्राप्त करें' },
        landlord: { name: '🏰 जमींदार', desc: 'इमारत श्रेणी में T4 प्राप्त करें' },
        rich: { name: '💰 अमीर', desc: 'वित्त श्रेणी में T4 प्राप्त करें' },
        wizard: { name: '🧙 महान जादूगर', desc: 'जादू श्रेणी में T4 प्राप्त करें' },
        athlete: { name: '🏆 ऑल-स्टार एथलीट', desc: 'खेल श्रेणी में T4 प्राप्त करें' },
        persistent: { name: '💪 दृढ़', desc: 'कुल 1000+ मिनट फोकस करें' },
        collector: { name: '📚 संग्राहक', desc: '10 श्रेणियों में T4 प्राप्त करें' },
        master: { name: '👑 सर्वोच्च मास्टर', desc: 'सभी श्रेणियों में T4 प्राप्त करें' },
        firstStep: { name: '👣 पहला कदम', desc: 'पहला फोकस सत्र पूरा करें' },
        tenSuccess: { name: '🔟 दस जीत', desc: '10 फोकस सत्र पूरे करें' },
        hundredSuccess: { name: '💯 सेंचुरियन', desc: '100 फोकस सत्र पूरे करें' }
    },
    
    categories: {
        life: {
            name: 'जीवन', icon: '🥚',
            tiers: { 1: { name: 'अंडा', icon: '🥚' }, 2: { name: 'बेबी ड्रैगन', icon: '🐣' }, 3: { name: 'वयस्क ड्रैगन', icon: '🐉' }, 4: { name: 'दिव्य ड्रैगन', icon: '✨🐉✨' } },
            failure: { name: 'टूटा अंडा', icon: '🍳' }
        },
        plant: {
            name: 'पौधा', icon: '🌱',
            tiers: { 1: { name: 'अंकुर', icon: '🌱' }, 2: { name: 'घास', icon: '🌿' }, 3: { name: 'पेड़', icon: '🌳' }, 4: { name: 'विश्व वृक्ष', icon: '🌺' } },
            failure: { name: 'मुरझाया खरपतवार', icon: '🥀' }
        },
        mineral: {
            name: 'खनिज', icon: '🪨',
            tiers: { 1: { name: 'कंकड़', icon: '🪨' }, 2: { name: 'रत्न', icon: '💎' }, 3: { name: 'जेवर', icon: '💍' }, 4: { name: 'पारस पत्थर', icon: '✨💎✨' } },
            failure: { name: 'धूल', icon: '💨' }
        },
        vehicle: {
            name: 'वाहन', icon: '🛴',
            tiers: { 1: { name: 'स्कूटर', icon: '🛴' }, 2: { name: 'मोटरसाइकिल', icon: '🏍️' }, 3: { name: 'स्पोर्ट्स कार', icon: '🏎️' }, 4: { name: 'अंतरिक्ष यान', icon: '🚀' } },
            failure: { name: 'टूटा पहिया', icon: '🛞' }
        },
        weapon: {
            name: 'हथियार', icon: '🗡️',
            tiers: { 1: { name: 'लकड़ी की तलवार', icon: '🗡️' }, 2: { name: 'लोहे की तलवार', icon: '⚔️' }, 3: { name: 'जादुई तलवार', icon: '🔮' }, 4: { name: 'पौराणिक तलवार', icon: '✨⚔️✨' } },
            failure: { name: 'टूटी तलवार', icon: '🔧' }
        },
        building: {
            name: 'इमारत', icon: '🏠',
            tiers: { 1: { name: 'झोपड़ी', icon: '🏠' }, 2: { name: 'हवेली', icon: '🏛️' }, 3: { name: 'किला', icon: '🏰' }, 4: { name: 'स्वर्गीय महल', icon: '✨🏰✨' } },
            failure: { name: 'खंडहर', icon: '🧱' }
        },
        planet: {
            name: 'ग्रह', icon: '🌑',
            tiers: { 1: { name: 'क्षुद्रग्रह', icon: '🌑' }, 2: { name: 'चंद्रमा', icon: '🌙' }, 3: { name: 'ग्रह', icon: '🪐' }, 4: { name: 'सूर्य', icon: '☀️' } },
            failure: { name: 'अंतरिक्ष धूल', icon: '✨' }
        },
        knowledge: {
            name: 'ज्ञान', icon: '📒',
            tiers: { 1: { name: 'पुरानी नोट', icon: '📒' }, 2: { name: 'मोटी किताब', icon: '📖' }, 3: { name: 'प्राचीन ग्रंथ', icon: '📚' }, 4: { name: 'सत्य की पुस्तक', icon: '✨📜✨' } },
            failure: { name: 'फटा कागज', icon: '🗑️' }
        },
        food: {
            name: 'भोजन', icon: '🍞',
            tiers: { 1: { name: 'रोटी', icon: '🍞' }, 2: { name: 'केक', icon: '🍰' }, 3: { name: 'दावत', icon: '🍽️' }, 4: { name: 'अमृत', icon: '✨🍷✨' } },
            failure: { name: 'सड़ा भोजन', icon: '🤢' }
        },
        tech: {
            name: 'तकनीक', icon: '💡',
            tiers: { 1: { name: 'बल्ब', icon: '💡' }, 2: { name: 'कंप्यूटर', icon: '💻' }, 3: { name: 'रोबोट', icon: '🤖' }, 4: { name: 'विलक्षणता', icon: '✨🌌✨' } },
            failure: { name: 'टूटी मशीन', icon: '⚙️' }
        },
        accessory: {
            name: 'गहना', icon: '💍',
            tiers: { 1: { name: 'चांदी की अंगूठी', icon: '💍' }, 2: { name: 'मोती की बाली', icon: '✨' }, 3: { name: 'माणिक कंगन', icon: '📿' }, 4: { name: 'देवी का हार', icon: '👑💎' } },
            failure: { name: 'जंग लगा तार', icon: '🔗' }
        },
        doll: {
            name: 'गुड़िया', icon: '🧸',
            tiers: { 1: { name: 'पुराना टेडी', icon: '🧸' }, 2: { name: 'खरगोश गुड़िया', icon: '🐰' }, 3: { name: 'राजकुमारी गुड़िया', icon: '👸' }, 4: { name: 'परी गुड़िया', icon: '🧚✨' } },
            failure: { name: 'कपड़े के टुकड़े', icon: '🪡' }
        },
        music: {
            name: 'संगीत', icon: '🎵',
            tiers: { 1: { name: 'नोट', icon: '🎵' }, 2: { name: 'गिटार', icon: '🎸' }, 3: { name: 'पियानो', icon: '🎹' }, 4: { name: 'ऑर्केस्ट्रा', icon: '🎻✨' } },
            failure: { name: 'शोर', icon: '📢' }
        },
        art: {
            name: 'कला', icon: '🖍️',
            tiers: { 1: { name: 'क्रेयॉन', icon: '🖍️' }, 2: { name: 'पैलेट', icon: '🎨' }, 3: { name: 'पेंटिंग', icon: '🖼️' }, 4: { name: 'उत्कृष्ट कृति', icon: '✨🏛️✨' } },
            failure: { name: 'पेंट का दाग', icon: '💧' }
        },
        finance: {
            name: 'वित्त', icon: '💰',
            tiers: { 1: { name: 'सिक्कों की थैली', icon: '💰' }, 2: { name: 'नोटों का बंडल', icon: '💵' }, 3: { name: 'गोल्ड कार्ड', icon: '💳' }, 4: { name: 'अनंत धन', icon: '💎💰✨' } },
            failure: { name: 'दिवालियापन', icon: '📉' }
        },
        magic: {
            name: 'जादू', icon: '✨',
            tiers: { 1: { name: 'चमक', icon: '✨' }, 2: { name: 'क्रिस्टल बॉल', icon: '🔮' }, 3: { name: 'जादूगर', icon: '🧙' }, 4: { name: 'महा जादू', icon: '⚡🌟' } },
            failure: { name: 'मन शक्ति समाप्त', icon: '💨' }
        },
        ocean: {
            name: 'समुद्र', icon: '🐚',
            tiers: { 1: { name: 'सीप', icon: '🐚' }, 2: { name: 'मछली', icon: '🐟' }, 3: { name: 'डॉल्फ़िन', icon: '🐬' }, 4: { name: 'व्हेल', icon: '🐋✨' } },
            failure: { name: 'मछली की हड्डियाँ', icon: '🦴' }
        },
        insect: {
            name: 'कीट', icon: '🐛',
            tiers: { 1: { name: 'इल्ली', icon: '🐛' }, 2: { name: 'मधुमक्खी', icon: '🐝' }, 3: { name: 'तितली', icon: '🦋' }, 4: { name: 'सुनहरी तितली', icon: '✨🦋✨' } },
            failure: { name: 'मरा कीड़ा', icon: '💀' }
        },
        time: {
            name: 'समय', icon: '⏰',
            tiers: { 1: { name: 'अलार्म घड़ी', icon: '⏰' }, 2: { name: 'रेत घड़ी', icon: '⏳' }, 3: { name: 'दादा घड़ी', icon: '🕰️' }, 4: { name: 'अनंतता', icon: '♾️✨' } },
            failure: { name: 'टूटा समय', icon: '⚡' }
        },
        sport: {
            name: 'खेल', icon: '⚽',
            tiers: { 1: { name: 'फुटबॉल', icon: '⚽' }, 2: { name: 'बास्केटबॉल', icon: '🏀' }, 3: { name: 'ट्रॉफी', icon: '🏆' }, 4: { name: 'चैंपियन', icon: '👑🏆' } },
            failure: { name: 'चोट', icon: '🩹' }
        }
    },
    
    quotes: [
        'यह पल आपका भविष्य बनाता है।',
        'हार मानना अंत है। टिके रहो।',
        'दर्द अस्थायी है। हार मानना स्थायी।',
        'जब आप आराम करते हैं, कोई दौड़ता है।',
        'आज का पसीना कल का रत्न है।',
        'ध्यान साधारण को असाधारण बनाता है।',
        'शुरू करना आधी जीत है।',
        'छोटी प्रगति भी प्रगति है।'
    ],
    
    failureQuotes: [
        'आलस्य ने अंडा तोड़ दिया...',
        'आपका भविष्य टूट गया।',
        'ध्यान की कमी ने सब नष्ट कर दिया।',
        'आपके सपने धूल हो गए।',
        'बिना मेहनत कुछ नहीं मिलता।',
        'अगली बार अंत तक टिकने की कोशिश करें।',
        'हार मानना विफलता की जननी है।',
        'समय किसी का इंतजार नहीं करता।'
    ]
}

}; // LANG 객체 종료

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 헬퍼 함수들
// ═══════════════════════════════════════════════════════════════════════════

/**
 * 현재 언어의 텍스트를 가져옵니다
 * @param {string} key - 점으로 구분된 키 (예: 'welcome.title')
 * @param {string} lang - 언어 코드 (기본값: 'ko')
 * @returns {string} 번역된 텍스트
 */
function getText(key, lang = 'ko') {
    const keys = key.split('.');
    let result = LANG[lang];
    
    for (const k of keys) {
        if (result && result[k] !== undefined) {
            result = result[k];
        } else {
            // 해당 언어에 없으면 한국어로 폴백
            result = LANG['ko'];
            for (const fallbackKey of keys) {
                if (result && result[fallbackKey] !== undefined) {
                    result = result[fallbackKey];
                } else {
                    return key; // 못 찾으면 키 자체 반환
                }
            }
            break;
        }
    }
    
    return result;
}

/**
 * 카테고리 정보를 가져옵니다
 * @param {string} categoryKey - 카테고리 키 (예: 'life')
 * @param {string} lang - 언어 코드
 * @returns {object} 카테고리 정보
 */
function getCategoryInfo(categoryKey, lang = 'ko') {
    return LANG[lang]?.categories?.[categoryKey] || LANG['ko']?.categories?.[categoryKey];
}

/**
 * 랜덤 성공 격언을 가져옵니다
 * @param {string} lang - 언어 코드
 * @returns {string} 랜덤 격언
 */
function getRandomQuote(lang = 'ko') {
    const quotes = LANG[lang]?.quotes || LANG['ko'].quotes;
    return quotes[Math.floor(Math.random() * quotes.length)];
}

/**
 * 랜덤 실패 격언을 가져옵니다
 * @param {string} lang - 언어 코드
 * @returns {string} 랜덤 실패 격언
 */
function getRandomFailureQuote(lang = 'ko') {
    const quotes = LANG[lang]?.failureQuotes || LANG['ko'].failureQuotes;
    return quotes[Math.floor(Math.random() * quotes.length)];
}

// ═══════════════════════════════════════════════════════════════════════════
// 📤 내보내기 (브라우저 환경)
// ═══════════════════════════════════════════════════════════════════════════
// 전역 변수로 사용 가능:
// - LANG, CATEGORY_ORDER, CATEGORY_PRICES, TIER_XP, THEME_ORDER, ICONS
// - getIcon(), getText(), getCategoryInfo(), getRandomQuote(), getRandomFailureQuote()