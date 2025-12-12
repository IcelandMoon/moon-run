/**
 * ════════════════════════════════════════════════════════════════════════════
 * 🎮 script.js - DonDal Run v3.0 Final Edition
 * ════════════════════════════════════════════════════════════════════════════
 * - 20개 카테고리 지원
 * - 업적 시스템 (12개)
 * - 즉시 성공 버튼 (개발자 모드)
 * - 사운드: 시작/성공/실패 시에만 (타이머 중 무음)
 * - Next Tier 프리뷰
 * ════════════════════════════════════════════════════════════════════════════
 */

// ═══════════════════════════════════════════════════════════════════════════
// 📦 앱 상태 (App State)
// ═══════════════════════════════════════════════════════════════════════════

const App = {
    // 사용자 정보
    user: {
        nickname: '',
        language: 'ko',
        theme: 'dark',
        soundEnabled: true,
        vibrationEnabled: true,
        totalDon: 0
    },
    
    // 현재 세션
    session: {
        category: 'life',
        targetMinutes: 25,
        startTime: null,
        remainingSeconds: 0,
        isPaused: false,
        isRunning: false,
        currentTier: 1,
        timerInterval: null
    },
    
    // 카테고리별 경험치
    categoryXP: {},
    
    // 해금된 카테고리/테마
    unlocked: {
        categories: ['life'],
        themes: ['dark']
    },
    
    // 명예의 전당 (성공 기록)
    fame: {
        totalSuccess: 0,
        totalMinutes: 0,
        bestTier: 1,
        records: []
    },
    
    // 수치의 전당 (실패 기록)
    shame: {
        records: []
    },
    
    // 🆕 업적 시스템
    achievements: {
        dragonTamer: false,
        speedDemon: false,
        landlord: false,
        rich: false,
        wizard: false,
        athlete: false,
        persistent: false,
        collector: false,
        master: false,
        firstStep: false,
        tenSuccess: false,
        hundredSuccess: false
    },
    
    // 🆕 개발자 모드 플래그
    devModeEnabled: false,
    
    // 첫 방문 여부
    isFirstVisit: true
};

// ═══════════════════════════════════════════════════════════════════════════
// 🔊 사운드 시스템 (시작/성공/실패만)
// ═══════════════════════════════════════════════════════════════════════════

const SoundManager = {
    audioContext: null,
    
    init() {
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        } catch (e) {
            console.log('Web Audio API not supported');
        }
    },
    
    // 시작 사운드
    playStart() {
        if (!App.user.soundEnabled || !this.audioContext) return;
        this.playTone(523.25, 0.1, 'sine'); // C5
        setTimeout(() => this.playTone(659.25, 0.1, 'sine'), 100); // E5
        setTimeout(() => this.playTone(783.99, 0.15, 'sine'), 200); // G5
    },
    
    // 성공 사운드
    playSuccess() {
        if (!App.user.soundEnabled || !this.audioContext) return;
        this.playTone(523.25, 0.1, 'sine'); // C5
        setTimeout(() => this.playTone(659.25, 0.1, 'sine'), 100); // E5
        setTimeout(() => this.playTone(783.99, 0.1, 'sine'), 200); // G5
        setTimeout(() => this.playTone(1046.50, 0.2, 'sine'), 300); // C6
    },
    
    // 실패 사운드
    playFail() {
        if (!App.user.soundEnabled || !this.audioContext) return;
        this.playTone(293.66, 0.2, 'sawtooth'); // D4
        setTimeout(() => this.playTone(261.63, 0.3, 'sawtooth'), 200); // C4
    },
    
    // 클릭 사운드
    playClick() {
        if (!App.user.soundEnabled || !this.audioContext) return;
        this.playTone(800, 0.05, 'sine');
    },
    
    // 톤 재생 헬퍼
    playTone(frequency, duration, type = 'sine') {
        if (!this.audioContext) return;
        
        try {
            const oscillator = this.audioContext.createOscillator();
            const gainNode = this.audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.audioContext.destination);
            
            oscillator.frequency.value = frequency;
            oscillator.type = type;
            
            gainNode.gain.setValueAtTime(0.3, this.audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
            
            oscillator.start(this.audioContext.currentTime);
            oscillator.stop(this.audioContext.currentTime + duration);
        } catch (e) {
            console.log('Sound play error:', e);
        }
    }
};

// ═══════════════════════════════════════════════════════════════════════════
// 📱 진동 시스템
// ═══════════════════════════════════════════════════════════════════════════

function vibrate(pattern) {
    if (App.user.vibrationEnabled && navigator.vibrate) {
        navigator.vibrate(pattern);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 💾 데이터 저장/불러오기
// ═══════════════════════════════════════════════════════════════════════════

function saveData() {
    const data = {
        user: App.user,
        categoryXP: App.categoryXP,
        unlocked: App.unlocked,
        fame: App.fame,
        shame: App.shame,
        achievements: App.achievements,
        isFirstVisit: App.isFirstVisit
    };
    localStorage.setItem('dondalrun_v3', JSON.stringify(data));
}

function loadData() {
    const saved = localStorage.getItem('dondalrun_v3');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            
            // 사용자 정보
            if (data.user) {
                App.user = { ...App.user, ...data.user };
            }
            
            // 카테고리 XP
            if (data.categoryXP) {
                App.categoryXP = data.categoryXP;
            }
            
            // 해금 정보
            if (data.unlocked) {
                App.unlocked = data.unlocked;
            }
            
            // 명예/수치의 전당
            if (data.fame) App.fame = data.fame;
            if (data.shame) App.shame = data.shame;
            
            // 업적
            if (data.achievements) {
                App.achievements = { ...App.achievements, ...data.achievements };
            }
            
            // 첫 방문 여부
            if (data.isFirstVisit !== undefined) {
                App.isFirstVisit = data.isFirstVisit;
            }
            
            return true;
        } catch (e) {
            console.error('Data load error:', e);
            return false;
        }
    }
    return false;
}

function resetAllData() {
    if (confirm(getText('settings.confirmReset', App.user.language))) {
        localStorage.removeItem('dondalrun_v3');
        location.reload();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🌍 다국어 시스템 (i18n)
// ═══════════════════════════════════════════════════════════════════════════

function applyLanguage(lang) {
    App.user.language = lang;
    
    // data-i18n 속성을 가진 모든 요소 업데이트
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const text = getText(key, lang);
        if (text && text !== key) {
            el.textContent = text;
        }
    });
    
    // 헤더 타이틀
    const headerTitle = document.getElementById('header-title');
    if (headerTitle) {
        headerTitle.textContent = App.user.nickname 
            ? App.user.nickname + getText('app.userSpace', lang)
            : getText('app.title', lang);
    }
    
    // 탭 라벨 업데이트
    document.querySelectorAll('.tab-btn').forEach(btn => {
        const tab = btn.dataset.tab;
        const span = btn.querySelector('span');
        if (span && tab) {
            span.textContent = getText(`tabs.${tab}`, lang);
        }
    });
    
    // 현재 화면 다시 렌더링
    updateMainScreen();
    
    saveData();
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎨 테마 시스템
// ═══════════════════════════════════════════════════════════════════════════

function applyTheme(theme) {
    document.body.setAttribute('data-theme', theme);
    App.user.theme = theme;
    saveData();
}

// ═══════════════════════════════════════════════════════════════════════════
// 📊 티어/XP 계산
// ═══════════════════════════════════════════════════════════════════════════

function getCategoryXP(category) {
    return App.categoryXP[category] || 0;
}

function getCategoryTier(category) {
    const xp = getCategoryXP(category);
    if (xp >= TIER_XP[4]) return 4;
    if (xp >= TIER_XP[3]) return 3;
    if (xp >= TIER_XP[2]) return 2;
    return 1;
}

function getXPForNextTier(category) {
    const tier = getCategoryTier(category);
    if (tier >= 4) return null; // 최대 티어
    return TIER_XP[tier + 1];
}

function getXPProgress(category) {
    const xp = getCategoryXP(category);
    const tier = getCategoryTier(category);
    
    if (tier >= 4) return 100;
    
    const currentTierXP = TIER_XP[tier];
    const nextTierXP = TIER_XP[tier + 1];
    const progress = ((xp - currentTierXP) / (nextTierXP - currentTierXP)) * 100;
    
    return Math.min(100, Math.max(0, progress));
}

function addXP(category, amount) {
    if (!App.categoryXP[category]) {
        App.categoryXP[category] = 0;
    }
    
    const oldTier = getCategoryTier(category);
    App.categoryXP[category] += amount;
    const newTier = getCategoryTier(category);
    
    // 티어 업 체크
    if (newTier > oldTier) {
        return { tierUp: true, newTier };
    }
    
    return { tierUp: false, newTier };
}

// ═══════════════════════════════════════════════════════════════════════════
// 🏆 업적 시스템
// ═══════════════════════════════════════════════════════════════════════════

function checkAchievements() {
    const lang = App.user.language;
    let newAchievements = [];
    
    // 드래곤 테이머: 생명 T4
    if (!App.achievements.dragonTamer && getCategoryTier('life') >= 4) {
        App.achievements.dragonTamer = true;
        newAchievements.push(getText('achievements.dragonTamer.name', lang));
    }
    
    // 스피드광: 탈것 T4
    if (!App.achievements.speedDemon && getCategoryTier('vehicle') >= 4) {
        App.achievements.speedDemon = true;
        newAchievements.push(getText('achievements.speedDemon.name', lang));
    }
    
    // 건물주: 건물 T4
    if (!App.achievements.landlord && getCategoryTier('building') >= 4) {
        App.achievements.landlord = true;
        newAchievements.push(getText('achievements.landlord.name', lang));
    }
    
    // 부자: 재정 T4
    if (!App.achievements.rich && getCategoryTier('finance') >= 4) {
        App.achievements.rich = true;
        newAchievements.push(getText('achievements.rich.name', lang));
    }
    
    // 대마법사: 마법 T4
    if (!App.achievements.wizard && getCategoryTier('magic') >= 4) {
        App.achievements.wizard = true;
        newAchievements.push(getText('achievements.wizard.name', lang));
    }
    
    // 만능 스포츠맨: 스포츠 T4
    if (!App.achievements.athlete && getCategoryTier('sport') >= 4) {
        App.achievements.athlete = true;
        newAchievements.push(getText('achievements.athlete.name', lang));
    }
    
    // 끈기의 화신: 1000분 집중
    if (!App.achievements.persistent && App.fame.totalMinutes >= 1000) {
        App.achievements.persistent = true;
        newAchievements.push(getText('achievements.persistent.name', lang));
    }
    
    // 수집가: 10개 카테고리 T4
    const t4Count = CATEGORY_ORDER.filter(cat => getCategoryTier(cat) >= 4).length;
    if (!App.achievements.collector && t4Count >= 10) {
        App.achievements.collector = true;
        newAchievements.push(getText('achievements.collector.name', lang));
    }
    
    // 만물의 주인: 모든 카테고리 T4
    if (!App.achievements.master && t4Count >= 20) {
        App.achievements.master = true;
        newAchievements.push(getText('achievements.master.name', lang));
    }
    
    // 첫 걸음: 첫 성공
    if (!App.achievements.firstStep && App.fame.totalSuccess >= 1) {
        App.achievements.firstStep = true;
        newAchievements.push(getText('achievements.firstStep.name', lang));
    }
    
    // 열 번의 승리: 10회 성공
    if (!App.achievements.tenSuccess && App.fame.totalSuccess >= 10) {
        App.achievements.tenSuccess = true;
        newAchievements.push(getText('achievements.tenSuccess.name', lang));
    }
    
    // 백전백승: 100회 성공
    if (!App.achievements.hundredSuccess && App.fame.totalSuccess >= 100) {
        App.achievements.hundredSuccess = true;
        newAchievements.push(getText('achievements.hundredSuccess.name', lang));
    }
    
    saveData();
    
    // 새 업적 알림
    if (newAchievements.length > 0) {
        setTimeout(() => {
            alert('🏅 새 업적 달성!\n\n' + newAchievements.join('\n'));
        }, 500);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🏠 메인 화면
// ═══════════════════════════════════════════════════════════════════════════

function updateMainScreen() {
    updateCategoryGrid();
    updateTierDisplay();
    updateNextTierPreview();
    updateDonDisplay();
}

function updateCategoryGrid() {
    const grid = document.getElementById('category-grid');
    if (!grid) return;
    
    const lang = App.user.language;
    
    grid.innerHTML = CATEGORY_ORDER.map(catKey => {
        const catInfo = getCategoryInfo(catKey, lang);
        const isUnlocked = App.unlocked.categories.includes(catKey);
        const isActive = App.session.category === catKey;
        const tier = getCategoryTier(catKey);
        const icon = catInfo?.tiers?.[tier]?.icon || catInfo?.icon || '❓';
        
        return `
            <button class="category-btn ${isActive ? 'active' : ''} ${!isUnlocked ? 'locked' : ''}"
                    data-category="${catKey}"
                    ${!isUnlocked ? 'disabled' : ''}>
                <span class="category-icon">${isUnlocked ? icon : '🔒'}</span>
                <span class="category-name">${catInfo?.name || catKey}</span>
            </button>
        `;
    }).join('');
    
    // 이벤트 바인딩
    grid.querySelectorAll('.category-btn:not(.locked)').forEach(btn => {
        btn.addEventListener('click', () => {
            const cat = btn.dataset.category;
            selectCategory(cat);
            SoundManager.playClick();
        });
    });
}

function selectCategory(category) {
    App.session.category = category;
    updateCategoryGrid();
    updateTierDisplay();
    updateNextTierPreview();
}

function updateTierDisplay() {
    const category = App.session.category;
    const lang = App.user.language;
    const catInfo = getCategoryInfo(category, lang);
    const tier = getCategoryTier(category);
    const xp = getCategoryXP(category);
    const progress = getXPProgress(category);
    const nextXP = getXPForNextTier(category);
    
    const tierIcon = catInfo?.tiers?.[tier]?.icon || '❓';
    const tierName = catInfo?.tiers?.[tier]?.name || `Tier ${tier}`;
    
    // 업데이트
    const tierBadge = document.getElementById('tier-badge');
    const tierIconEl = document.getElementById('tier-icon');
    const tierNameEl = document.getElementById('tier-name');
    const xpFill = document.getElementById('xp-fill');
    const progressText = document.getElementById('tier-progress-text');
    
    if (tierBadge) tierBadge.textContent = `Tier ${tier}`;
    if (tierIconEl) tierIconEl.textContent = tierIcon;
    if (tierNameEl) tierNameEl.textContent = tierName;
    if (xpFill) xpFill.style.width = `${progress}%`;
    
    if (progressText) {
        if (tier >= 4) {
            progressText.textContent = getText('main.maxTier', lang);
        } else {
            progressText.textContent = `${xp} / ${nextXP} XP (${getText('main.nextTier', lang)})`;
        }
    }
}

function updateNextTierPreview() {
    const preview = document.getElementById('next-tier-preview');
    if (!preview) return;
    
    const category = App.session.category;
    const lang = App.user.language;
    const catInfo = getCategoryInfo(category, lang);
    const tier = getCategoryTier(category);
    
    const currentIcon = catInfo?.tiers?.[tier]?.icon || '❓';
    const nextTier = tier + 1;
    
    // 최대 티어면 숨김
    if (tier >= 4) {
        preview.style.display = 'none';
        return;
    }
    
    preview.style.display = 'flex';
    
    const nextIcon = catInfo?.tiers?.[nextTier]?.icon || '❓';
    const mysteryText = getText('main.mystery', lang);
    
    preview.innerHTML = `
        <span class="preview-current">${currentIcon}</span>
        <span class="preview-arrow">➡️</span>
        <div class="preview-next">
            <span class="preview-mystery">❓</span>
            <span class="preview-label">${mysteryText}</span>
        </div>
    `;
}

function updateDonDisplay() {
    const donEl = document.getElementById('header-don');
    if (donEl) {
        donEl.textContent = App.user.totalDon.toLocaleString();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// ⏰ 시간 설정
// ═══════════════════════════════════════════════════════════════════════════

function initTimeSlider() {
    const slider = document.getElementById('time-slider');
    const valueDisplay = document.getElementById('time-value');
    const presetBtns = document.querySelectorAll('.preset-btn');
    
    if (slider) {
        slider.addEventListener('input', (e) => {
            const minutes = parseInt(e.target.value);
            App.session.targetMinutes = minutes;
            if (valueDisplay) valueDisplay.textContent = minutes;
            
            // 프리셋 버튼 활성화 상태 업데이트
            presetBtns.forEach(btn => {
                btn.classList.toggle('active', parseInt(btn.dataset.minutes) === minutes);
            });
        });
    }
    
    presetBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const minutes = parseInt(btn.dataset.minutes);
            App.session.targetMinutes = minutes;
            
            if (slider) slider.value = minutes;
            if (valueDisplay) valueDisplay.textContent = minutes;
            
            presetBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            SoundManager.playClick();
        });
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// ⏱️ 타이머 시스템
// ═══════════════════════════════════════════════════════════════════════════

function startTimer() {
    const totalSeconds = App.session.targetMinutes * 60;
    
    App.session.startTime = Date.now();
    App.session.remainingSeconds = totalSeconds;
    App.session.isRunning = true;
    App.session.isPaused = false;
    App.session.currentTier = getCategoryTier(App.session.category);
    
    // 시작 사운드
    SoundManager.playStart();
    vibrate(100);
    
    // 화면 전환
    showScreen('timer-screen');
    
    // 타이머 UI 초기화
    updateTimerUI();
    updateCharacterVisual();
    updateQuote();
    
    // 즉시 성공 버튼 표시 (개발자 모드)
    const instantBtn = document.getElementById('btn-instant');
    if (instantBtn) {
        instantBtn.classList.toggle('hidden', !App.devModeEnabled);
    }
    
    // 타이머 시작
    App.session.timerInterval = setInterval(timerTick, 1000);
}

function timerTick() {
    if (App.session.isPaused) return;
    
    App.session.remainingSeconds--;
    
    if (App.session.remainingSeconds <= 0) {
        // 성공!
        completeTimer(true);
        return;
    }
    
    updateTimerUI();
    updateCharacterAnimation();
}

function updateTimerUI() {
    const remaining = App.session.remainingSeconds;
    const total = App.session.targetMinutes * 60;
    const progress = ((total - remaining) / total) * 100;
    
    // 시간 표시
    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;
    const timeStr = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    const timerValue = document.getElementById('timer-value');
    if (timerValue) timerValue.textContent = timeStr;
    
    // 진행률
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    if (progressFill) progressFill.style.width = `${progress}%`;
    if (progressText) progressText.textContent = `${Math.round(progress)}%`;
    
    // 현재 형태
    const formName = document.getElementById('form-name');
    if (formName) {
        const catInfo = getCategoryInfo(App.session.category, App.user.language);
        const tier = App.session.currentTier;
        formName.textContent = catInfo?.tiers?.[tier]?.name || `Tier ${tier}`;
    }
    
    // 경고 배너 (마지막 1분)
    const warningBanner = document.getElementById('warning-banner');
    if (warningBanner) {
        if (remaining <= 60 && remaining > 0) {
            warningBanner.classList.add('show');
            warningBanner.textContent = `⚠️ ${remaining}초 남음!`;
        } else {
            warningBanner.classList.remove('show');
        }
    }
}

function updateCharacterVisual() {
    const charIcon = document.getElementById('character-icon');
    if (!charIcon) return;
    
    const catInfo = getCategoryInfo(App.session.category, App.user.language);
    const tier = App.session.currentTier;
    const icon = catInfo?.tiers?.[tier]?.icon || '❓';
    
    charIcon.textContent = icon;
}

function updateCharacterAnimation() {
    const charIcon = document.getElementById('character-icon');
    if (!charIcon) return;
    
    const remaining = App.session.remainingSeconds;
    const total = App.session.targetMinutes * 60;
    const progress = ((total - remaining) / total) * 100;
    
    // 애니메이션 단계
    charIcon.classList.remove('hatch-stage-1', 'hatch-stage-2', 'hatch-stage-3');
    
    if (progress < 50) {
        charIcon.classList.add('hatch-stage-1'); // 천천히 떠다님
    } else if (progress < 80) {
        charIcon.classList.add('hatch-stage-2'); // 흔들림
    } else {
        charIcon.classList.add('hatch-stage-3'); // 격렬한 흔들림
    }
}

function updateQuote() {
    const quoteEl = document.getElementById('quote-display');
    if (quoteEl) {
        quoteEl.textContent = `"${getRandomQuote(App.user.language)}"`;
    }
}

function togglePause() {
    App.session.isPaused = !App.session.isPaused;
    
    const pauseBtn = document.getElementById('btn-pause');
    const lang = App.user.language;
    
    if (pauseBtn) {
        if (App.session.isPaused) {
            pauseBtn.innerHTML = `<i class="fas fa-play"></i><span>${getText('timer.resume', lang)}</span>`;
            
            // 일시정지 배너 표시
            const warningBanner = document.getElementById('warning-banner');
            if (warningBanner) {
                warningBanner.classList.add('show');
                warningBanner.textContent = getText('timer.paused', lang);
            }
        } else {
            pauseBtn.innerHTML = `<i class="fas fa-pause"></i><span>${getText('timer.pause', lang)}</span>`;
            
            // 배너 숨김
            const warningBanner = document.getElementById('warning-banner');
            if (warningBanner && App.session.remainingSeconds > 60) {
                warningBanner.classList.remove('show');
            }
        }
    }
    
    SoundManager.playClick();
}

function giveUp() {
    const lang = App.user.language;
    if (!confirm(getText('timer.confirmGiveUp', lang))) return;
    
    completeTimer(false);
}

// 🆕 즉시 성공 (개발자 모드)
function instantSuccess() {
    if (!App.devModeEnabled) return;
    completeTimer(true);
}

function completeTimer(success) {
    // 타이머 정지
    if (App.session.timerInterval) {
        clearInterval(App.session.timerInterval);
        App.session.timerInterval = null;
    }
    
    App.session.isRunning = false;
    
    const category = App.session.category;
    const minutes = App.session.targetMinutes;
    const lang = App.user.language;
    const catInfo = getCategoryInfo(category, lang);
    
    if (success) {
        // ═══ 성공 처리 ═══
        SoundManager.playSuccess();
        vibrate([100, 50, 100, 50, 200]);
        
        // XP 계산 (분당 1XP)
        const earnedXP = minutes;
        const xpResult = addXP(category, earnedXP);
        
        // Don 계산 (분당 10 Don)
        const earnedDon = minutes * 10;
        App.user.totalDon += earnedDon;
        
        // 명예의 전당 업데이트
        App.fame.totalSuccess++;
        App.fame.totalMinutes += minutes;
        if (xpResult.newTier > App.fame.bestTier) {
            App.fame.bestTier = xpResult.newTier;
        }
        
        // 기록 추가
        App.fame.records.push({
            category,
            minutes,
            tier: xpResult.newTier,
            date: new Date().toISOString(),
            tierUp: xpResult.tierUp
        });
        
        // 업적 체크
        checkAchievements();
        
        // 결과 화면 표시
        showResultScreen(true, {
            category,
            earnedDon,
            earnedXP,
            tierUp: xpResult.tierUp,
            newTier: xpResult.newTier,
            catInfo
        });
        
        // 폭죽 효과
        showConfetti();
        
    } else {
        // ═══ 실패 처리 ═══
        SoundManager.playFail();
        vibrate([200, 100, 200]);
        
        // 수치의 전당 추가
        App.shame.records.push({
            category,
            minutes: Math.round((App.session.targetMinutes * 60 - App.session.remainingSeconds) / 60),
            date: new Date().toISOString()
        });
        
        // 결과 화면 표시
        showResultScreen(false, {
            category,
            catInfo
        });
        
        // 실패 효과
        showFailureEffect();
    }
    
    saveData();
}

// ═══════════════════════════════════════════════════════════════════════════
// 📊 결과 화면
// ═══════════════════════════════════════════════════════════════════════════

function showResultScreen(success, data) {
    showScreen('result-screen');
    
    const lang = App.user.language;
    const resultChar = document.getElementById('result-character');
    const resultTitle = document.getElementById('result-title');
    const resultDesc = document.getElementById('result-desc');
    const earnedDonEl = document.getElementById('earned-don');
    const totalXPEl = document.getElementById('total-xp');
    const newFormSection = document.getElementById('new-form-section');
    const newFormIcon = document.getElementById('new-form-icon');
    const newFormName = document.getElementById('new-form-name');
    
    if (success) {
        // 성공 UI
        const tier = data.newTier;
        const icon = data.catInfo?.tiers?.[tier]?.icon || '❓';
        
        if (resultChar) {
            resultChar.textContent = icon;
            resultChar.classList.add('hatch-complete');
        }
        
        if (resultTitle) {
            resultTitle.textContent = getText('result.successTitle', lang);
            resultTitle.className = 'result-title success';
        }
        
        if (resultDesc) {
            resultDesc.textContent = getText('result.successDesc', lang);
        }
        
        if (earnedDonEl) {
            earnedDonEl.textContent = `+${data.earnedDon.toLocaleString()}`;
        }
        
        if (totalXPEl) {
            totalXPEl.textContent = `${getCategoryXP(data.category)} XP`;
        }
        
        // 티어 업 표시
        if (data.tierUp && newFormSection) {
            newFormSection.classList.remove('hidden');
            if (newFormIcon) newFormIcon.textContent = icon;
            if (newFormName) newFormName.textContent = data.catInfo?.tiers?.[tier]?.name || `Tier ${tier}`;
        } else if (newFormSection) {
            newFormSection.classList.add('hidden');
        }
        
    } else {
        // 실패 UI
        const failIcon = data.catInfo?.failure?.icon || '💀';
        
        if (resultChar) {
            resultChar.textContent = failIcon;
            resultChar.classList.add('hatch-fail');
        }
        
        if (resultTitle) {
            resultTitle.textContent = getText('result.failTitle', lang);
            resultTitle.className = 'result-title fail';
        }
        
        // 🆕 랜덤 실패 격언
        if (resultDesc) {
            resultDesc.textContent = getRandomFailureQuote(lang);
        }
        
        if (earnedDonEl) earnedDonEl.textContent = '+0';
        if (totalXPEl) totalXPEl.textContent = `${getCategoryXP(data.category)} XP`;
        if (newFormSection) newFormSection.classList.add('hidden');
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎊 이펙트
// ═══════════════════════════════════════════════════════════════════════════

function showConfetti() {
    const container = document.getElementById('confetti-container');
    if (!container) return;
    
    const colors = ['#ffd700', '#ff6b6b', '#4ecdc4', '#45b7d1', '#96e6a1', '#dda0dd'];
    
    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.left = Math.random() * 100 + '%';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.animationDelay = Math.random() * 0.5 + 's';
        confetti.style.animationDuration = (2 + Math.random()) + 's';
        
        container.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

function showFailureEffect() {
    const overlay = document.getElementById('failure-overlay');
    if (overlay) {
        overlay.classList.add('show');
        setTimeout(() => overlay.classList.remove('show'), 1000);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 📖 도감 화면
// ═══════════════════════════════════════════════════════════════════════════

function updatePokedexScreen() {
    const list = document.getElementById('pokedex-list');
    const collectedEl = document.getElementById('pokedex-collected');
    if (!list) return;
    
    const lang = App.user.language;
    let totalCollected = 0;
    let totalPossible = 0;
    
    list.innerHTML = CATEGORY_ORDER.map(catKey => {
        const catInfo = getCategoryInfo(catKey, lang);
        const isUnlocked = App.unlocked.categories.includes(catKey);
        const currentTier = getCategoryTier(catKey);
        
        // 5개 아이템 (T1~T4 + 실패)
        const items = [];
        
        for (let t = 1; t <= 4; t++) {
            const tierInfo = catInfo?.tiers?.[t];
            const unlocked = isUnlocked && currentTier >= t;
            if (unlocked) totalCollected++;
            totalPossible++;
            
            items.push(`
                <div class="pokedex-tier ${unlocked ? 'unlocked' : 'locked'}">
                    <span class="pokedex-tier-icon">${tierInfo?.icon || '❓'}</span>
                    <span class="pokedex-tier-name">${unlocked ? (tierInfo?.name || `T${t}`) : '???'}</span>
                </div>
            `);
        }
        
        // 실패 아이템
        const failInfo = catInfo?.failure;
        items.push(`
            <div class="pokedex-tier locked">
                <span class="pokedex-tier-icon">${failInfo?.icon || '💀'}</span>
                <span class="pokedex-tier-name">${failInfo?.name || 'Fail'}</span>
            </div>
        `);
        
        return `
            <div class="pokedex-category">
                <div class="pokedex-category-header">
                    <span class="pokedex-category-icon">${catInfo?.icon || '❓'}</span>
                    <span class="pokedex-category-name">${catInfo?.name || catKey}</span>
                </div>
                <div class="pokedex-tiers">
                    ${items.join('')}
                </div>
            </div>
        `;
    }).join('');
    
    if (collectedEl) {
        collectedEl.textContent = `${totalCollected} / ${totalPossible}`;
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🛒 상점 화면
// ═══════════════════════════════════════════════════════════════════════════

function updateShopScreen() {
    updateShopCategories();
    updateShopThemes();
}

function updateShopCategories() {
    const grid = document.getElementById('shop-categories');
    if (!grid) return;
    
    const lang = App.user.language;
    
    grid.innerHTML = CATEGORY_ORDER.filter(cat => CATEGORY_PRICES[cat] > 0).map(catKey => {
        const catInfo = getCategoryInfo(catKey, lang);
        const price = CATEGORY_PRICES[catKey];
        const isOwned = App.unlocked.categories.includes(catKey);
        
        return `
            <div class="shop-item ${isOwned ? 'owned' : ''}">
                <div class="shop-item-icon">${catInfo?.icon || '❓'}</div>
                <div class="shop-item-name">${catInfo?.name || catKey}</div>
                <div class="shop-item-price">${isOwned ? '' : `💰 ${price}`}</div>
                <button class="shop-btn ${isOwned ? 'owned' : 'buy'}"
                        data-category="${catKey}"
                        ${isOwned ? 'disabled' : ''}>
                    ${isOwned ? getText('shop.owned', lang) : getText('shop.buy', lang)}
                </button>
            </div>
        `;
    }).join('');
    
    // 구매 버튼 이벤트
    grid.querySelectorAll('.shop-btn.buy').forEach(btn => {
        btn.addEventListener('click', () => {
            buyCategory(btn.dataset.category);
        });
    });
}

function updateShopThemes() {
    const grid = document.getElementById('shop-themes');
    if (!grid) return;
    
    const lang = App.user.language;
    const themeData = getText('shopItems.themes', lang);
    
    grid.innerHTML = THEME_ORDER.map(themeKey => {
        const info = themeData?.[themeKey] || { name: themeKey, price: 0 };
        const isOwned = App.unlocked.themes.includes(themeKey);
        const isEquipped = App.user.theme === themeKey;
        
        // 테마별 아이콘
        const icons = {
            dark: '🌙',
            neon: '💜',
            gold: '👑',
            nature: '🌿',
            pink: '🌸',
            white: '⬜'
        };
        
        let btnClass = 'buy';
        let btnText = getText('shop.buy', lang);
        
        if (isEquipped) {
            btnClass = 'equipped';
            btnText = getText('shop.equipped', lang);
        } else if (isOwned) {
            btnClass = 'equip';
            btnText = getText('shop.equip', lang);
        }
        
        return `
            <div class="shop-item ${isOwned ? 'owned' : ''} ${isEquipped ? 'equipped' : ''}">
                <div class="shop-item-icon">${icons[themeKey] || '🎨'}</div>
                <div class="shop-item-name">${info.name}</div>
                <div class="shop-item-price">${isOwned ? '' : `💰 ${info.price}`}</div>
                <button class="shop-btn ${btnClass}"
                        data-theme="${themeKey}"
                        ${isEquipped ? 'disabled' : ''}>
                    ${btnText}
                </button>
            </div>
        `;
    }).join('');
    
    // 버튼 이벤트
    grid.querySelectorAll('.shop-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            if (btn.classList.contains('buy')) {
                buyTheme(theme);
            } else if (btn.classList.contains('equip')) {
                equipTheme(theme);
            }
        });
    });
}

function buyCategory(category) {
    const price = CATEGORY_PRICES[category];
    const lang = App.user.language;
    
    if (App.user.totalDon < price) {
        alert(getText('shop.notEnough', lang));
        return;
    }
    
    App.user.totalDon -= price;
    App.unlocked.categories.push(category);
    
    SoundManager.playSuccess();
    vibrate(100);
    
    saveData();
    updateShopScreen();
    updateMainScreen();
}

function buyTheme(theme) {
    const lang = App.user.language;
    const themeData = getText('shopItems.themes', lang);
    const price = themeData?.[theme]?.price || 0;
    
    if (App.user.totalDon < price) {
        alert(getText('shop.notEnough', lang));
        return;
    }
    
    App.user.totalDon -= price;
    App.unlocked.themes.push(theme);
    
    SoundManager.playSuccess();
    vibrate(100);
    
    saveData();
    updateShopScreen();
    updateDonDisplay();
}

function equipTheme(theme) {
    applyTheme(theme);
    SoundManager.playClick();
    updateShopScreen();
}

// ═══════════════════════════════════════════════════════════════════════════
// 🏆 명예의 전당 + 업적
// ═══════════════════════════════════════════════════════════════════════════

function updateFameScreen() {
    const content = document.getElementById('fame-content');
    if (!content) return;
    
    const lang = App.user.language;
    
    if (App.fame.totalSuccess === 0) {
        content.innerHTML = `
            <div class="fame-empty">
                <p>${getText('fame.noRecords', lang)}</p>
            </div>
        `;
        return;
    }
    
    // 랭크 계산
    let rank = getText('fame.ranks.beginner', lang);
    if (App.fame.totalMinutes >= 1000) rank = getText('fame.ranks.legendary', lang);
    else if (App.fame.totalMinutes >= 500) rank = getText('fame.ranks.master', lang);
    else if (App.fame.totalMinutes >= 200) rank = getText('fame.ranks.expert', lang);
    else if (App.fame.totalMinutes >= 100) rank = getText('fame.ranks.advanced', lang);
    else if (App.fame.totalMinutes >= 30) rank = getText('fame.ranks.intermediate', lang);
    
    // 업적 HTML
    const achievementKeys = Object.keys(App.achievements);
    const achievementsHTML = achievementKeys.map(key => {
        const unlocked = App.achievements[key];
        const achInfo = getText(`achievements.${key}`, lang);
        
        return `
            <div class="achievement-card ${unlocked ? 'unlocked' : 'locked'}">
                <div class="achievement-icon">${achInfo?.name?.split(' ')[0] || '🏅'}</div>
                <div class="achievement-name">${achInfo?.name?.split(' ').slice(1).join(' ') || key}</div>
                <div class="achievement-desc">${achInfo?.desc || ''}</div>
                <div class="achievement-status ${unlocked ? 'unlocked' : 'locked'}">
                    ${unlocked ? '✓' : getText('fame.achievementLocked', lang)}
                </div>
            </div>
        `;
    }).join('');
    
    content.innerHTML = `
        <div class="fame-stats">
            <div class="fame-stat">
                <div class="fame-stat-value">${App.fame.totalSuccess}</div>
                <div class="fame-stat-label">${getText('fame.totalSuccess', lang)}</div>
            </div>
            <div class="fame-stat">
                <div class="fame-stat-value">${App.fame.totalMinutes}</div>
                <div class="fame-stat-label">${getText('fame.totalTime', lang)}</div>
            </div>
            <div class="fame-stat">
                <div class="fame-stat-value">T${App.fame.bestTier}</div>
                <div class="fame-stat-label">${getText('fame.bestTier', lang)}</div>
            </div>
        </div>
        
        <div class="fame-boast">
            <div class="fame-boast-title">${App.user.nickname}${getText('fame.boast', lang)}</div>
            <div class="fame-boast-rank">${rank}</div>
        </div>
        
        <div class="achievements-section">
            <div class="achievements-title">${getText('fame.achievements', lang)}</div>
            <div class="achievements-grid">
                ${achievementsHTML}
            </div>
        </div>
    `;
}

// ═══════════════════════════════════════════════════════════════════════════
// 💀 수치의 전당
// ═══════════════════════════════════════════════════════════════════════════

function updateShameScreen() {
    const list = document.getElementById('shame-list');
    const countEl = document.getElementById('shame-count');
    const clearBtn = document.getElementById('btn-clear-shame');
    
    if (!list) return;
    
    const lang = App.user.language;
    
    if (countEl) {
        countEl.textContent = App.shame.records.length;
    }
    
    if (App.shame.records.length === 0) {
        list.innerHTML = `<div class="shame-empty">${getText('shame.empty', lang)}</div>`;
        if (clearBtn) clearBtn.classList.add('hidden');
        return;
    }
    
    if (clearBtn) clearBtn.classList.remove('hidden');
    
    // 최근 순으로 정렬
    const sorted = [...App.shame.records].reverse().slice(0, 20);
    
    list.innerHTML = sorted.map(record => {
        const catInfo = getCategoryInfo(record.category, lang);
        const date = new Date(record.date).toLocaleDateString(lang === 'ko' ? 'ko-KR' : 'en-US');
        
        return `
            <div class="shame-item">
                <span class="shame-item-icon">${catInfo?.failure?.icon || '💀'}</span>
                <div class="shame-item-info">
                    <div class="shame-item-name">${catInfo?.failure?.name || 'Failed'}</div>
                    <div class="shame-item-date">${date} · ${record.minutes}분 시도</div>
                </div>
            </div>
        `;
    }).join('');
}

function clearShameRecords() {
    const lang = App.user.language;
    if (confirm('정말 모든 실패 기록을 삭제하시겠습니까?')) {
        App.shame.records = [];
        saveData();
        updateShameScreen();
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// ⚙️ 설정 화면
// ═══════════════════════════════════════════════════════════════════════════

function initSettingsScreen() {
    // 닉네임 입력
    const nicknameInput = document.getElementById('settings-nickname');
    if (nicknameInput) {
        nicknameInput.value = App.user.nickname;
        nicknameInput.addEventListener('change', (e) => {
            App.user.nickname = e.target.value.trim();
            updateHeaderTitle();
            saveData();
        });
    }
    
    // 언어 선택
    const langBtns = document.querySelectorAll('#settings-lang .lang-btn');
    langBtns.forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === App.user.language);
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            applyLanguage(btn.dataset.lang);
            SoundManager.playClick();
        });
    });
    
    // 사운드 토글
    const soundToggle = document.getElementById('toggle-sound');
    if (soundToggle) {
        soundToggle.classList.toggle('active', App.user.soundEnabled);
        soundToggle.addEventListener('click', () => {
            App.user.soundEnabled = !App.user.soundEnabled;
            soundToggle.classList.toggle('active', App.user.soundEnabled);
            saveData();
            if (App.user.soundEnabled) SoundManager.playClick();
        });
    }
    
    // 진동 토글
    const vibToggle = document.getElementById('toggle-vibration');
    if (vibToggle) {
        vibToggle.classList.toggle('active', App.user.vibrationEnabled);
        vibToggle.addEventListener('click', () => {
            App.user.vibrationEnabled = !App.user.vibrationEnabled;
            vibToggle.classList.toggle('active', App.user.vibrationEnabled);
            saveData();
            vibrate(50);
        });
    }
    
    // 리셋 버튼
    const resetBtn = document.getElementById('btn-reset');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetAllData);
    }
    
    // 개발자 모드 버튼
    const devBtn = document.getElementById('btn-dev-mode');
    if (devBtn) {
        devBtn.addEventListener('click', activateDevMode);
    }
}

function updateHeaderTitle() {
    const headerTitle = document.getElementById('header-title');
    if (headerTitle) {
        headerTitle.textContent = App.user.nickname 
            ? App.user.nickname + getText('app.userSpace', App.user.language)
            : getText('app.title', App.user.language);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🛠️ 개발자 모드
// ═══════════════════════════════════════════════════════════════════════════

function activateDevMode() {
    const lang = App.user.language;
    
    // Don 추가
    App.user.totalDon += 10000000;
    
    // 모든 카테고리 해금
    CATEGORY_ORDER.forEach(cat => {
        if (!App.unlocked.categories.includes(cat)) {
            App.unlocked.categories.push(cat);
        }
    });
    
    // 모든 테마 해금
    THEME_ORDER.forEach(theme => {
        if (!App.unlocked.themes.includes(theme)) {
            App.unlocked.themes.push(theme);
        }
    });
    
    // 모든 XP 최대치
    CATEGORY_ORDER.forEach(cat => {
        App.categoryXP[cat] = 300;
    });
    
    // 모든 업적 해금
    Object.keys(App.achievements).forEach(key => {
        App.achievements[key] = true;
    });
    
    // 명예의 전당 업데이트
    App.fame.totalSuccess = Math.max(App.fame.totalSuccess, 100);
    App.fame.totalMinutes = Math.max(App.fame.totalMinutes, 1000);
    App.fame.bestTier = 4;
    
    // 🆕 개발자 모드 플래그 활성화
    App.devModeEnabled = true;
    
    saveData();
    
    // UI 업데이트
    updateMainScreen();
    updateShopScreen();
    updatePokedexScreen();
    updateFameScreen();
    
    SoundManager.playSuccess();
    vibrate([100, 50, 100]);
    
    alert(`🛠️ ${getText('settings.devMode', lang)} 활성화!\n\n✅ Don +10,000,000\n✅ 모든 카테고리 해금\n✅ 모든 테마 해금\n✅ 모든 XP 최대치\n✅ 모든 업적 해금\n✅ ⚡ 즉시 성공 버튼 활성화`);
}

// ═══════════════════════════════════════════════════════════════════════════
// 📱 화면 전환
// ═══════════════════════════════════════════════════════════════════════════

function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(screen => {
        screen.classList.remove('active');
    });
    
    const target = document.getElementById(screenId);
    if (target) {
        target.classList.add('active');
    }
    
    // 탭 버튼 업데이트
    const tabName = screenId.replace('-screen', '');
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
}

function initTabNavigation() {
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const tab = btn.dataset.tab;
            showScreen(`${tab}-screen`);
            SoundManager.playClick();
            
            // 화면별 업데이트
            switch (tab) {
                case 'main':
                    updateMainScreen();
                    break;
                case 'pokedex':
                    updatePokedexScreen();
                    break;
                case 'shop':
                    updateShopScreen();
                    break;
                case 'fame':
                    updateFameScreen();
                    break;
                case 'shame':
                    updateShameScreen();
                    break;
            }
        });
    });
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎉 환영 모달
// ═══════════════════════════════════════════════════════════════════════════

function initWelcomeModal() {
    const modal = document.getElementById('welcome-modal');
    const input = document.getElementById('welcome-nickname');
    const hint = document.getElementById('welcome-hint');
    const startBtn = document.getElementById('welcome-start-btn');
    const langBtns = document.querySelectorAll('.welcome-lang-btn');
    
    if (!modal) return;
    
    // 언어 선택
    langBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            langBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const lang = btn.dataset.lang;
            App.user.language = lang;
            
            // 모달 텍스트 업데이트
            const welcomeTitle = document.getElementById('welcome-title');
            const welcomeDesc = document.getElementById('welcome-desc');
            const welcomeHint = document.getElementById('welcome-hint');
            const welcomeLangLabel = document.getElementById('welcome-lang-label');
            
            if (welcomeTitle) welcomeTitle.textContent = getText('welcome.title', lang);
            if (welcomeDesc) welcomeDesc.textContent = getText('welcome.desc', lang);
            if (welcomeHint) welcomeHint.textContent = getText('welcome.hint', lang);
            if (welcomeLangLabel) welcomeLangLabel.textContent = getText('welcome.langLabel', lang);
            if (input) input.placeholder = getText('welcome.nicknamePlaceholder', lang);
            if (startBtn) startBtn.innerHTML = `<i class="fas fa-rocket"></i> ${getText('welcome.startBtn', lang)}`;
            
            SoundManager.playClick();
        });
    });
    
    // 닉네임 입력 검증
    if (input) {
        input.addEventListener('input', (e) => {
            const value = e.target.value.trim();
            const isValid = value.length >= 2 && value.length <= 10;
            
            if (startBtn) startBtn.disabled = !isValid;
            
            if (hint) {
                if (isValid) {
                    hint.textContent = getText('welcome.hintOk', App.user.language);
                    hint.classList.add('valid');
                } else {
                    hint.textContent = getText('welcome.hint', App.user.language);
                    hint.classList.remove('valid');
                }
            }
        });
    }
    
    // 시작 버튼
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            const nickname = input?.value.trim();
            if (!nickname || nickname.length < 2) return;
            
            App.user.nickname = nickname;
            App.isFirstVisit = false;
            
            saveData();
            
            modal.classList.add('hidden');
            
            // 메인 앱 초기화
            initMainApp();
            
            SoundManager.playSuccess();
            vibrate([100, 50, 100]);
        });
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🚀 앱 초기화
// ═══════════════════════════════════════════════════════════════════════════

function initMainApp() {
    // 언어/테마 적용
    applyLanguage(App.user.language);
    applyTheme(App.user.theme);
    
    // 헤더 업데이트
    updateHeaderTitle();
    updateDonDisplay();
    
    // 메인 화면 초기화
    updateMainScreen();
    
    // 시간 슬라이더 초기화
    initTimeSlider();
    
    // 설정 화면 초기화
    initSettingsScreen();
    
    // 탭 네비게이션 초기화
    initTabNavigation();
    
    // 버튼 이벤트
    const startBtn = document.getElementById('btn-start');
    if (startBtn) {
        startBtn.addEventListener('click', startTimer);
    }
    
    const pauseBtn = document.getElementById('btn-pause');
    if (pauseBtn) {
        pauseBtn.addEventListener('click', togglePause);
    }
    
    const giveUpBtn = document.getElementById('btn-giveup');
    if (giveUpBtn) {
        giveUpBtn.addEventListener('click', giveUp);
    }
    
    // 🆕 즉시 성공 버튼
    const instantBtn = document.getElementById('btn-instant');
    if (instantBtn) {
        instantBtn.addEventListener('click', instantSuccess);
    }
    
    const homeBtn = document.getElementById('btn-home');
    if (homeBtn) {
        homeBtn.addEventListener('click', () => {
            showScreen('main-screen');
            updateMainScreen();
            
            // 캐릭터 애니메이션 클래스 초기화
            const charIcon = document.getElementById('character-icon');
            if (charIcon) {
                charIcon.classList.remove('hatch-complete', 'hatch-fail');
            }
            
            // 결과 캐릭터 클래스 초기화
            const resultChar = document.getElementById('result-character');
            if (resultChar) {
                resultChar.classList.remove('hatch-complete', 'hatch-fail');
            }
        });
    }
    
    const clearShameBtn = document.getElementById('btn-clear-shame');
    if (clearShameBtn) {
        clearShameBtn.addEventListener('click', clearShameRecords);
    }
}

// ═══════════════════════════════════════════════════════════════════════════
// 🎬 앱 시작점
// ═══════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', () => {
    // 사운드 매니저 초기화
    SoundManager.init();
    
    // 저장된 데이터 불러오기
    const hasData = loadData();
    
    // 환영 모달 초기화
    initWelcomeModal();
    
    if (hasData && !App.isFirstVisit) {
        // 기존 사용자 → 바로 메인
        document.getElementById('welcome-modal')?.classList.add('hidden');
        initMainApp();
    } else {
        // 새 사용자 → 환영 모달 표시
        document.getElementById('welcome-modal')?.classList.remove('hidden');
    }
    
    // 첫 터치 시 오디오 컨텍스트 활성화
    document.body.addEventListener('touchstart', () => {
        if (SoundManager.audioContext?.state === 'suspended') {
            SoundManager.audioContext.resume();
        }
    }, { once: true });
    
    document.body.addEventListener('click', () => {
        if (SoundManager.audioContext?.state === 'suspended') {
            SoundManager.audioContext.resume();
        }
    }, { once: true });
});

// ═══════════════════════════════════════════════════════════════════════════
// 🔧 디버그 유틸리티 (콘솔용)
// ═══════════════════════════════════════════════════════════════════════════

const DEBUG = {
    // 개발자 모드 활성화
    devMode: () => activateDevMode(),
    
    // Don 추가
    addDon: (amount) => {
        App.user.totalDon += amount;
        updateDonDisplay();
        saveData();
        console.log(`✅ Don +${amount} (총: ${App.user.totalDon})`);
    },
    
    // XP 추가
    addXP: (category, amount) => {
        addXP(category, amount);
        updateMainScreen();
        saveData();
        console.log(`✅ ${category} XP +${amount}`);
    },
    
    // 전체 해금
    unlockAll: () => {
        CATEGORY_ORDER.forEach(cat => {
            if (!App.unlocked.categories.includes(cat)) {
                App.unlocked.categories.push(cat);
            }
        });
        THEME_ORDER.forEach(theme => {
            if (!App.unlocked.themes.includes(theme)) {
                App.unlocked.themes.push(theme);
            }
        });
        saveData();
        updateMainScreen();
        updateShopScreen();
        console.log('✅ 전체 해금 완료');
    },
    
    // 모든 XP 최대치
    maxAllXP: () => {
        CATEGORY_ORDER.forEach(cat => {
            App.categoryXP[cat] = 300;
        });
        saveData();
        updateMainScreen();
        updatePokedexScreen();
        console.log('✅ 모든 XP 최대치');
    },
    
    // 폭죽 테스트
    testConfetti: () => showConfetti(),
    
    // 사운드 테스트
    testSounds: () => {
        SoundManager.playStart();
        setTimeout(() => SoundManager.playSuccess(), 1000);
        setTimeout(() => SoundManager.playFail(), 2000);
    },
    
    // 상태 출력
    state: () => console.log(JSON.parse(JSON.stringify(App))),
    
    // 리셋
    reset: () => {
        localStorage.removeItem('dondalrun_v3');
        location.reload();
    }
};

console.log('🎮 DonDal Run v3.0 Final Edition');
console.log('💡 콘솔 명령어: DEBUG.devMode(), DEBUG.addDon(1000), DEBUG.state()');