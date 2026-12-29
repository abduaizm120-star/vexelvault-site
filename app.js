(() => {
  "use strict";

  const isTgContext = "TelegramWebviewProxy" in window || /(?:tg=1|tgWebAppData=|tgWebAppPlatform=|tgWebAppVersion=)/.test(location.search + location.hash);
  if (isTgContext) {
    document.documentElement.classList.add("is-tg-webapp");
    const initTgMiniApp = () => {
      try {
        const wa = window.Telegram?.WebApp;
        if (!wa) return;
        wa.ready();
        wa.expand();
        wa.setHeaderColor?.("#050f24");
        wa.setBackgroundColor?.("#050f24");
        // Preserve Mini App mode when jumping from Main Site -> VPN Portal
        document.querySelectorAll('a[href="/vpn/"]').forEach((a) => a.setAttribute("href", "/vpn/?tg=1"));
        // Pre-authenticate VPN session silently in background so /vpn/?tg=1 opens already signed in!
        if (wa.initData && wa.initData.length > 16) {
          fetch("/vpn/api/auth/tg-webapp", {
            method: "POST",
            credentials: "same-origin",
            headers: { "Content-Type": "application/json", "X-VV-CSRF": "1" },
            body: JSON.stringify({ init_data: wa.initData }),
          }).catch(() => {});
        }
      } catch {}
    };
    if (window.Telegram?.WebApp) {
      initTgMiniApp();
    } else {
      const s = document.createElement("script");
      s.src = "https://telegram.org/js/telegram-web-app.js";
      s.async = true;
      s.onload = initTgMiniApp;
      document.head.appendChild(s);
    }
  }

  const I18N = {
    ru: {
      nav_bot: "Бот", nav_cmds: "Команды", nav_faq: "FAQ",
      hero_pill: "✦ VEXELVAULT · NEW YEAR 2027",
      hero_h1_a: "Чистый и быстрый", hero_h1_b: "чат-менеджер и VPN",
      hero_sub: "Telegram-бот @vexel_cm_bot с MP4-карточками, /music MP3 и автовидео из 11 соцсетей — и единый VexelVault VPN для Android, Windows и iPhone.",
      cta_add: "Добавить бота", cta_vpn: "VexelVault VPN →",
      kpi_cmds: "команд", kpi_dl: "соцсетей", kpi_mp4: "MP4-карточки",
      vpn_h2: "Быстрый VPN", vpn_h2_b: "без лишнего",
      vpn_sub: "Выборочный трафик (только нужные приложения), обход .uz и тема День/Ночь. 3 дня бесплатно через Telegram.",
      vpn_cta: "Открыть портал VPN →",
      vpn_and_d: "Android 10+ · автообновление · выбор приложений", vpn_and_b: "Скачать APK",
      vpn_win_d: "Windows 10/11 · автообновление · правила по доменам", vpn_win_b: "Скачать EXE", vpn_win_cmd: "или установщик (.cmd)",
      vpn_ios_d: "Safari PWA + профиль в 1 клик", vpn_ios_b: "Установить →",
      cards_eye: "TELEGRAM-БОТ", cards_h2: "Карточки «кто я», «стата» и «топ»",
      cards_desc: "Реальные рендеры из @vexel_cm_bot. Нажмите на карточку для увеличения.",
      shot_me: "КТО Я · ПРОФИЛЬ", shot_you: "КТО ТЫ · OWNER", shot_stats: "СТАТА · ЗАЩИТА 2×4",
      shot_top: "ТОП АКТИВНОСТИ", shot_media: "AUTO-MEDIA · 11", shot_music: "/MUSIC · MP3", shot_shield: "SHIELD · PIN GUARD",
      dlg_copy_btn: "Скопировать команду",
      feat_eye: "ВОЗМОЖНОСТИ", feat_h2: "Всё нужное — быстро и тихо",
      feat_desc: "Движок uvloop + orjson + SQLite: 99 из 113 команд отвечают быстрее 100 мс.",
      fv1_t: "Видео без ссылок", fv1_p: "TikTok, Instagram, YouTube Shorts, X, Pinterest, Reddit и ещё 5 площадок с удалением исходной ссылки.",
      fv2_t: "/music — настоящий MP3", fv2_p: "Обход 403, резерв SoundCloud, теги ID3, обложка и вечные кнопки выбора вариантов.",
      fv3_t: "Защита и автозакреп", fv3_p: "Автосинхронизация рангов TG-админов и правила, которые держатся в закрепе 24/7.",
      b4_t: "Отсчёт 2027, адвент и цитаты", b4_p: "Живой таймер, ежедневный подарок, опросы, викторины, напоминания и PNG-цитаты.",
      cd_short: "До 2027:", cd_happy: "С Новым 2027 годом!",
      b5_t: "Панель в ЛС и перенос настроек", b5_p: "Пресеты защиты, своя валюта, приветствие RU/UZ/EN с живыми кнопками, слоумод и экспорт/импорт JSON.",
      setup_eye: "СТАРТ", setup_h2: "Запуск за 3 шага",
      tasks_idle: "Готово к запуску", tasks_prog: (n) => `Выполнено ${n} из 3`, tasks_all: "Все 3 шага готовы!",
      tasks_hint: "Нажмите на шаг, чтобы отметить выполненным", tasks_reset: "Сбросить",
      s1_t: "01 · Добавьте @vexel_cm_bot в группу", s1_p: "Выдайте права удаления, блокировки и закрепления. Владелец получает ранг 5.",
      s2_t: "02 · Включите защиту в ЛС", s2_p: "Отправьте «настройки» — автовидео и антиспам включаются одним нажатием.",
      s3_t: "03 · Закрепите правила", s3_p: "Напишите «закрепить правила» для автоматического удержания закрепа.",
      cmd_eye: "СПРАВОЧНИК", cmd_h2: "Команды с поиском", cmd_desc: "Нажмите на любую команду, чтобы скопировать.",
      cmd_search_lbl: "Поиск команд", cmd_ph: "Поиск: кто я, стата, /music, скачать, мут...", cmd_empty: "Ничего не найдено.",
      faq_h2: "Частые вопросы",
      q0_t: "Почему карточки работают плавно даже на слабом интернете?",
      q0_p: "Каждая карточка кодируется в H.264 Main@L3.1 без B-кадров с movflags +faststart (35–65 КБ) и кэшируется по Telegram file_id.",
      q1_t: "Как работают автозакреп правил и ранги TG-админов?",
      q1_p: "Новый TG-админ автоматически получает ранг 1, а при снятии прав ранг обнуляется. «Закрепить правила» держит их наверху 24/7.",
      q2_t: "Как работает /music и выборочный трафик в VexelVault VPN?",
      q2_p: "/music возвращает настоящий ID3 MP3 с обложкой и резервом SoundCloud. В VexelVault VPN есть 2 режима — «Весь трафик» и «Выборочно» (приложения на Android / домены на Windows и iPhone) + обход .uz.",
      q3_t: "Как перенести настройки бота в другую группу?",
      q3_p: "В ЛС → Настройки → Пресеты нажмите «Экспорт JSON», затем в новой группе ответьте «импорт настроек» на этот файл.",
      footer_sub: "Winter 2027 · RU / UZ / EN",
      priv_line: "🔒 Все данные защищены и конфиденциальны",
      ls_countries: (c, n) => `🌍 ${c} стран · ${n} узлов`,
      ls_shield: (k) => `🛡 ${k}K+ DNS-щит`,
      ls_online: "Все серверы онлайн",
      copied: "Скопировано: ",
      copied_btn: "✓ Скопировано",
      cats: { all: "Все", mod: "Модерация", cfg: "Медиа", prof: "Профиль", eco: "Экономика", fun: "РП и Фан", win: "Зима" },
      rank: (r) => (r === 0 ? "Все" : `Ранг ${r}+`),
    },
    uz: {
      nav_bot: "Bot", nav_cmds: "Buyruqlar", nav_faq: "FAQ",
      hero_pill: "✦ VEXELVAULT · NEW YEAR 2027",
      hero_h1_a: "Toza va tezkor", hero_h1_b: "chat-menejer va VPN",
      hero_sub: "MP4 kartalar, /music MP3 va 11 tarmoqdan avtovideo bilan @vexel_cm_bot — hamda Android, Windows va iPhone uchun VexelVault VPN.",
      cta_add: "Botni qo'shish", cta_vpn: "VexelVault VPN →",
      kpi_cmds: "buyruq", kpi_dl: "tarmoq", kpi_mp4: "MP4 kartalar",
      vpn_h2: "Tezkor VPN", vpn_h2_b: "ortiqchasiz",
      vpn_sub: "Tanlangan trafik (faqat kerakli ilovalar), .uz saytlarni chetlab o'tish va Kunduz/Tun mavzusi. Telegram orqali 3 kun bepul.",
      vpn_cta: "VPN portalini ochish →",
      vpn_and_d: "Android 10+ · avtoyangilanish · ilova tanlash", vpn_and_b: "APK yuklash",
      vpn_win_d: "Windows 10/11 · avtoyangilanish · domen qoidalari", vpn_win_b: "EXE yuklash", vpn_win_cmd: "yoki o'rnatuvchi (.cmd)",
      vpn_ios_d: "Safari PWA + 1 bosishda profil", vpn_ios_b: "O'rnatish →",
      cards_eye: "TELEGRAM BOT", cards_h2: "«Kim man», «statistika» va «top» kartalari",
      cards_desc: "@vexel_cm_bot dan haqiqiy namunalar. Kattalashtirish uchun bosing.",
      shot_me: "KIM MAN · PROFIL", shot_you: "KIM SAN · OWNER", shot_stats: "STATISTIKA · HIMOYA 2×4",
      shot_top: "FAOLLAR TOPI", shot_media: "AUTO-MEDIA · 11", shot_music: "/MUSIC · MP3", shot_shield: "SHIELD · PIN GUARD",
      dlg_copy_btn: "Buyruqdan nusxa olish",
      feat_eye: "IMKONIYATLAR", feat_h2: "Hammasi tez va shovqinsiz",
      feat_desc: "uvloop + orjson + SQLite: 113 buyruqdan 99 tasi 100 ms dan tez ishlaydi.",
      fv1_t: "Havolasiz videolar", fv1_p: "TikTok, Instagram, YouTube Shorts, X, Pinterest, Reddit va yana 5 tarmoqdan xom havolani o'chirib yuklaydi.",
      fv2_t: "/music — haqiqiy MP3", fv2_p: "403 cheklovini aylanish, SoundCloud zaxirasi, ID3 teglar, muqova va doimiy tugmalar.",
      fv3_t: "Himoya va avto-qadash", fv3_p: "TG-admin darajalari avtomatik yangilanadi, qoidalar 24/7 qadalib turadi.",
      b4_t: "2027 sanog'i, advent va iqtiboslar", b4_p: "Jonli taymer, kunlik sovg'a, so'rovnoma, viktorina, eslatmalar va PNG iqtiboslar.",
      cd_short: "2027 gacha:", cd_happy: "Yangi 2027-yil muborak!",
      b5_t: "LS panel va JSON ko'chirish", b5_p: "Himoya presetlari, shaxsiy valyuta, RU/UZ/EN salomlashish, sekin rejim va JSON eksport/import.",
      setup_eye: "BOSHLASH", setup_h2: "3 qadamda ishga tushirish",
      tasks_idle: "Boshlashga tayyor", tasks_prog: (n) => `${n} / 3 bajarildi`, tasks_all: "Barcha 3 qadam tayyor!",
      tasks_hint: "Belgilash uchun qadamni bosing", tasks_reset: "Tozalash",
      s1_t: "01 · @vexel_cm_bot ni guruhga qo'shing", s1_p: "O'chirish, bloklash va qadash huquqlarini bering. Ega 5-daraja oladi.",
      s2_t: "02 · LSda himoyani yoqing", s2_p: "«настройки» yuboring — avtovideo va antispam 1 bosishda yoqiladi.",
      s3_t: "03 · Qoidalarni qadang", s3_p: "«закрепить правила» yozing — qoidalar doim yuqorida turadi.",
      cmd_eye: "MA'LUMOTNOMA", cmd_h2: "Qidiruvli buyruqlar", cmd_desc: "Nusxalash uchun istalgan buyruqni bosing.",
      cmd_search_lbl: "Buyruqlarni qidirish", cmd_ph: "Qidiruv: kim man, /music, yuklash, mut...", cmd_empty: "Hech narsa topilmadi.",
      faq_h2: "Ko'p beriladigan savollar",
      q0_t: "Nega kartalar sekin internetda ham silliq ishlaydi?",
      q0_p: "H.264 Main@L3.1 +faststart (35–65 KB) va Telegram file_id kesh tufayli bir zumda yuboriladi.",
      q1_t: "Avto-qadash va TG-admin darajalari qanday ishlaydi?",
      q1_p: "Yangi TG-admin 1-daraja oladi; huquq olinsa daraja tozalanadi. Qoidalar 24/7 qadalib turadi.",
      q2_t: "/music va VexelVault VPN tanlangan trafik qanday ishlaydi?",
      q2_p: "/music haqiqiy ID3 MP3 yuboradi. VexelVault VPN da 2 rejim bor — «Barcha trafik» va «Tanlangan» (Androidda ilova, Windows/iPhone da domen bo'yicha) + .uz chetlab o'tish.",
      q3_t: "Sozlamalarni boshqa guruhga qanday ko'chiraman?",
      q3_p: "LS → Presetlar → JSON eksport, yangi guruhda faylga «импорт настроек» deb javob bering.",
      footer_sub: "Winter 2027 · RU / UZ / EN",
      priv_line: "🔒 Barcha ma'lumotlar himoyalangan va maxfiy",
      ls_countries: (c, n) => `🌍 ${c} davlat · ${n} tugun`,
      ls_shield: (k) => `🛡 ${k}K+ DNS-qalqon`,
      ls_online: "Barcha serverlar onlayn",
      copied: "Nusxalandi: ",
      copied_btn: "✓ Nusxalandi",
      cats: { all: "Barchasi", mod: "Moderatsiya", cfg: "Media", prof: "Profil", eco: "Iqtisod", fun: "RP/Fan", win: "Qish" },
      rank: (r) => (r === 0 ? "Barcha" : `${r}+ daraja`),
    },
    en: {
      nav_bot: "Bot", nav_cmds: "Commands", nav_faq: "FAQ",
      hero_pill: "✦ VEXELVAULT · NEW YEAR 2027",
      hero_h1_a: "Clean & fast", hero_h1_b: "chat manager & VPN",
      hero_sub: "Telegram bot @vexel_cm_bot with smooth MP4 cards, /music MP3 & 11-platform auto-video — plus VexelVault VPN for Android, Windows & iPhone.",
      cta_add: "Add Bot", cta_vpn: "VexelVault VPN →",
      kpi_cmds: "commands", kpi_dl: "platforms", kpi_mp4: "MP4 cards",
      vpn_h2: "Fast VPN", vpn_h2_b: "zero clutter",
      vpn_sub: "Selective traffic (only chosen apps), .uz local bypass & Day/Night theme. 3 days free via Telegram.",
      vpn_cta: "Open VPN Portal →",
      vpn_and_d: "Android 10+ · auto-update · per-app selection", vpn_and_b: "Download APK",
      vpn_win_d: "Windows 10/11 · auto-update · domain rules", vpn_win_b: "Download EXE", vpn_win_cmd: "or installer (.cmd)",
      vpn_ios_d: "Safari PWA + 1-tap profile", vpn_ios_b: "Install →",
      cards_eye: "TELEGRAM BOT", cards_h2: "Profile, stats & leaderboard cards",
      cards_desc: "Real renders from @vexel_cm_bot. Tap any card to preview.",
      shot_me: "WHO AM I · PROFILE", shot_you: "WHO ARE YOU · OWNER", shot_stats: "STATS · 2×4 SHIELD",
      shot_top: "LEADERBOARD", shot_media: "AUTO-MEDIA · 11", shot_music: "/MUSIC · MP3", shot_shield: "SHIELD · PIN GUARD",
      dlg_copy_btn: "Copy command",
      feat_eye: "FEATURES", feat_h2: "Everything essential, zero noise",
      feat_desc: "uvloop + orjson + SQLite: 99 of 113 commands respond under 100 ms.",
      fv1_t: "Link-free video downloads", fv1_p: "TikTok, Instagram, YouTube Shorts, X, Pinterest, Reddit & 5 more with automatic link cleanup.",
      fv2_t: "/music — real tagged MP3", fv2_p: "403 bypass, SoundCloud fallback, ID3 tags, cover art & persistent variant buttons.",
      fv3_t: "Shield & auto-pinned rules", fv3_p: "Automatic Telegram admin rank sync & pinned rules protection 24/7.",
      b4_t: "2027 countdown, advent & quotes", b4_p: "Live New Year timer, daily gift, polls, quizzes, SQLite reminders & PNG quote cards.",
      cd_short: "Until 2027:", cd_happy: "Happy New Year 2027!",
      b5_t: "DM settings & JSON transfer", b5_p: "Protection presets, custom currency, live RU/UZ/EN welcome switchers, slow mode & JSON cloning.",
      setup_eye: "GET STARTED", setup_h2: "Launch in 3 steps",
      tasks_idle: "Ready to launch", tasks_prog: (n) => `${n} of 3 complete`, tasks_all: "All 3 steps complete!",
      tasks_hint: "Tap a step to mark it complete", tasks_reset: "Reset",
      s1_t: "01 · Add @vexel_cm_bot to group", s1_p: "Grant delete, restrict & pin permissions. Owners get rank 5 automatically.",
      s2_t: "02 · Enable protection in DM", s2_p: "Send «настройки» to turn on auto-video and anti-spam in one tap.",
      s3_t: "03 · Pin your rules", s3_p: "Run «закрепить правила» to keep rules pinned 24/7.",
      cmd_eye: "CATALOG", cmd_h2: "Searchable commands", cmd_desc: "Click any command to copy.",
      cmd_search_lbl: "Search commands", cmd_ph: "Search: profile, stats, /music, video, mute...", cmd_empty: "No commands found.",
      faq_h2: "FAQ",
      q0_t: "Why do cards play smoothly on slow networks?",
      q0_p: "Every card encodes to H.264 Main@L3.1 with +faststart (35–65 KB) and caches via Telegram file_id.",
      q1_t: "How do auto-pinned rules & TG admin ranks work?",
      q1_p: "New TG admins get rank 1 automatically and reset on demotion. Pin guard keeps rules pinned 24/7.",
      q2_t: "How do /music and VexelVault VPN selective traffic work?",
      q2_p: "/music delivers real ID3 MP3 with SoundCloud fallback. VexelVault VPN offers 2 modes — All Traffic and Selective (per-app on Android, per-domain on Windows/iPhone) + .uz bypass.",
      q3_t: "How do I move settings to another group?",
      q3_p: "DM → Settings → Presets → Export JSON, then reply «импорт настроек» to that file in your new group.",
      footer_sub: "Winter 2027 · RU / UZ / EN",
      priv_line: "🔒 All data is protected and private",
      ls_countries: (c, n) => `🌍 ${c} countries · ${n} nodes`,
      ls_shield: (k) => `🛡 ${k}K+ DNS shield`,
      ls_online: "All servers online",
      copied: "Copied: ",
      copied_btn: "✓ Copied",
      cats: { all: "All", mod: "Moderation", cfg: "Media", prof: "Profile", eco: "Economy", fun: "RP & Fun", win: "Winter" },
      rank: (r) => (r === 0 ? "All" : `Rank ${r}+`),
    },
  };

  const CMDS = [
    ["prof", 0, "кто я / кто ты", "Минималистичная MP4-карточка с фото группы и рангом", "Guruh rasmli minimalist MP4 profil", "Minimalist MP4 profile card with group photo", "профиль · whoami · kim man · kim san"],
    ["eco", 0, "стата / топ", "MP4-карточки статистики (защита 2×4) и топов", "Minimalist statistika va toplar (MP4)", "Minimalist MP4 stats & leaderboards", "чат инфо · топ дня · топ недели"],
    ["cfg", 0, "/music название", "Настоящий ID3 MP3, обход 403, SoundCloud и вечные кнопки", "Tezkor MP3 qidiruv, 403 zaxira va tugmalar", "Fast ID3 MP3 search, 403 fallback & buttons", "музыка · трек · mp3 · musiqa"],
    ["cfg", 0, "скачать ссылка", "Видео/фото из TikTok, IG, YT/Shorts, X, Pinterest, Reddit и ещё 5 площадок", "11 ijtimoiy tarmoqdan video/foto yuklaydi", "Download video/photos from 11 social platforms", "видео · dl · video · yuklash"],
    ["cfg", 3, "+автовидео", "Автоскачивание ссылок с удалением исходного URL", "Havoladan yuklab xom havolani o'chiradi", "Auto-download social links & clean URL", "-автовидео · +autovideo"],
    ["cfg", 3, "закрепить правила", "Автозакреп правил — держит в закрепе 24/7", "Qoidalarni 24/7 qadalib ushlab turadi", "Pin rules & auto-repin 24/7", "+закреп правил · pin rules"],
    ["fun", 0, "брак / +брак", "Свадьба с минималистичной карточкой пары", "Nikoh kartasi bilan (15 daq. da 1 taklif)", "Marriage card (1 proposal per 15 min)", "развод · браки · marry · nikoh"],
    ["fun", 0, "цитата", "Реплаем создаёт минималистичную PNG-цитату", "Minimalist PNG iqtibos kartasi", "Minimalist PNG quote card", "цитировать · quote · iqtibos"],
    ["mod", 1, "мут 30м причина", "Ограничение на срок (1ч30м, 2д, навсегда)", "Vaqtincha jim qiladi", "Mute user for duration + reason", "mute · jim · размут"],
    ["mod", 1, "кик / бан / сбан", "Исключение, бан на срок или тихий бан", "Kik, blok yoki jim ban", "Kick, temp/perm or silent ban", "razban · разбан"],
    ["mod", 1, "варн / -варн", "Предупреждения, список и автонаказание", "Ogohlantirishlar va limit jazosi", "Warnings, list & max-warn action", "варны · сброс варнов"],
    ["mod", 1, "дел / чистка 20", "Удаление по реплаю или 1–100 сообщений", "Xabarni yoki 1–100 xabarni o'chiradi", "Delete reply or bulk purge 1–100 msgs", "purge · clear · tozala"],
    ["mod", 2, "-чат / +чат / слоумод", "Закрытие чата и медленный режим", "Chatni yopish va sekin rejim", "Lock/unlock chat & slow mode", "lock · unlock · slowmode"],
    ["mod", 0, "жалоба причина", "Репорт админам с кнопками Мут / Варн / Бан", "Adminlarga tugmali report", "Report with moderation buttons", "report · репорт"],
    ["mod", 3, "антиспам / антиссылки", "Фильтры флуда, ссылок, мата, рейда и рекламы", "Antispam, havola, mat va reyd filtrlari", "Flood, link, profanity, raid & ad shields", "+капча · +антимат · +антирейд"],
    ["prof", 3, "+ранг / +админ", "Управление рангами с автосинхронизацией TG-админов", "Darajalar (yangi TG-admin = 1)", "Rank management with TG admin sync", "-ранг · кто админ"],
    ["cfg", 3, "настройки", "Панель в ЛС, пресеты защиты и экспорт JSON", "LSda sozlama paneli va JSON", "DM settings panel, presets & JSON", "settings · импорт настроек"],
    ["cfg", 0, "напомни 15м текст", "Напоминание в SQLite (переживает перезапуск)", "Bazada saqlanadigan eslatma", "Persistent SQLite reminder", "напоминания · remind"],
    ["eco", 0, "баланс / бонус / работа", "Кошелёк, ежедневная награда, кланы и магазин", "Balans, bonus, klanlar va do'kon", "Balance, daily bonus, clans & shop", "передать · кланы · питомец"],
    ["fun", 0, "опрос / викторина", "Нативные голосования и квизы Telegram", "So'rovnoma va viktorina", "Native Telegram polls & quizzes", "poll · quiz · рп · снежок"],
    ["win", 0, "новый год / адвент", "Отсчёт до 2027, подарок дня и зимние квесты", "2027 sanog'i, sovg'a va qishki kvestlar", "2027 countdown, daily gift & quests", "квесты · подарок · подарки"],
    ["win", 3, "база / заметки", "Визуальная база участников (+CSV) и заметки", "PNG baza (+CSV) va eslatmalar", "Visual member DB (+CSV) & notes", "+заметка · неактив 14"],
  ];

  const MEDIA = [
    { src: "card-me.webp?v=vv12", cmd: "кто я", tagKey: "shot_me" },
    { src: "card-you.webp?v=vv12", cmd: "кто ты", tagKey: "shot_you" },
    { src: "card-stats.webp?v=vv12", cmd: "стата", tagKey: "shot_stats" },
    { src: "card-top.webp?v=vv12", cmd: "топ", tagKey: "shot_top" },
    { src: "feat-media.webp?v=vv12", cmd: "скачать ", tagKey: "shot_media" },
    { src: "feat-music.webp?v=vv12", cmd: "/music macan", tagKey: "shot_music" },
    { src: "hero.webp?v=vv11", cmd: "закрепить правила", tagKey: "shot_shield" },
  ];

  const $ = (sel, r = document) => r.querySelector(sel);
  const $$ = (sel, r = document) => Array.from(r.querySelectorAll(sel));
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  const lowEnd = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 4) <= 4;

  let lang = (() => {
    try {
      const saved = localStorage.getItem("vv_lang") || localStorage.getItem("lang");
      if (saved && I18N[saved]) return saved;
    } catch {}
    const n = (window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code || navigator.language || "ru").toLowerCase();
    return n.startsWith("uz") ? "uz" : n.startsWith("en") ? "en" : "ru";
  })();
  let cat = "all", query = "", mediaIdx = 0;

  let toastTimer = null;
  function notify(msg) {
    const t = $("#toast");
    if (!t) return;
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove("show"), 1800);
  }

  async function copyCmd(raw, el) {
    const clean = String(raw || "").split(" / ")[0].trim();
    try { await navigator.clipboard.writeText(clean); } catch {
      const ta = document.createElement("textarea"); ta.value = clean; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch {} ta.remove();
    }
    if (el) {
      el.classList.add("is-copied");
      if (el.id === "dlg-copy") {
        const sp = el.querySelector("span") || el;
        const orig = I18N[lang].dlg_copy_btn;
        sp.textContent = I18N[lang].copied_btn;
        clearTimeout(el._cpT);
        el._cpT = setTimeout(() => { sp.textContent = orig; }, 1100);
      }
      setTimeout(() => el.classList.remove("is-copied"), 900);
    }
    sfx.play("ok");
    notify(I18N[lang].copied + clean);
  }

  // Theme
  const applyTheme = (th) => {
    const t = th === "light" ? "light" : "dark";
    document.documentElement.dataset.theme = t;
    const mc = $("#meta-theme-color");
    if (mc) mc.content = t === "light" ? "#f5f8ff" : "#050f24";
    try { localStorage.setItem("color-scheme", t); } catch {}
  };
  applyTheme(document.documentElement.dataset.theme || "dark");
  $("#theme-toggle")?.addEventListener("click", () => {
    applyTheme(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
  addEventListener("storage", (e) => { if (e.key === "color-scheme" && e.newValue) applyTheme(e.newValue); });

  // Smooth #top scroll
  $$('a[href="#top"]').forEach((a) => a.addEventListener("click", (e) => {
    e.preventDefault();
    scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  }));
  $("#tb-top")?.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  // Tasks checklist
  let tasks = [false, false, false];
  try {
    const saved = JSON.parse(localStorage.getItem("vv_setup_tasks") || "null");
    if (Array.isArray(saved) && saved.length === 3) tasks = saved.map(Boolean);
  } catch {}
  const ring = $("#tasks-ring"), ringArc = $("#tasks-ring-arc"), ringLbl = $("#tasks-ring-label"), bar = $("#tasks-bar"), stEl = $("#tasks-status");
  const cbs = $$(".task-cb"), rows = $$("[data-task-row]");
  function renderTasks(announce = false) {
    const done = tasks.filter(Boolean).length;
    const pct = Math.round((done / 3) * 100);
    if (ring) { ring.setAttribute("aria-valuenow", String(pct)); ring.setAttribute("aria-valuetext", `${done} / 3`); }
    if (ringArc) ringArc.style.setProperty("--value", String(pct));
    if (ringLbl) ringLbl.textContent = `${done}/3`;
    if (bar) bar.value = done;
    if (stEl) {
      const m = I18N[lang];
      stEl.textContent = done === 0 ? m.tasks_idle : (done === 3 ? m.tasks_all : m.tasks_prog(done));
    }
    cbs.forEach((cb, i) => { cb.checked = !!tasks[i]; });
    rows.forEach((r, i) => r.classList.toggle("done", !!tasks[i]));
    try { localStorage.setItem("vv_setup_tasks", JSON.stringify(tasks)); } catch {}
    if (announce && done === 3) notify(I18N[lang].tasks_all);
  }
  cbs.forEach((cb) => cb.addEventListener("change", () => { tasks[Number(cb.dataset.taskId)] = cb.checked; renderTasks(true); }));
  $("#tasks-reset")?.addEventListener("click", () => { tasks = [false, false, false]; renderTasks(false); notify(I18N[lang].tasks_idle); });

  // Commands catalog
  const grid = $("#cmd-grid"), emptyEl = $("#cmd-empty"), countEl = $("#cmd-count"), catBox = $("#cat-pills"), searchEl = $("#cmd-search");
  const cards = CMDS.map((c) => {
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "cmd-card";
    const top = document.createElement("div"); top.className = "cmd-top";
    const syn = document.createElement("span"); syn.className = "cmd-syntax"; syn.textContent = c[2];
    const rnk = document.createElement("span"); rnk.className = "rank-badge";
    top.append(syn, rnk);
    const desc = document.createElement("div"); desc.className = "cmd-desc";
    const ali = document.createElement("div"); ali.className = "cmd-aliases"; ali.textContent = c[6];
    btn.append(top, desc, ali);
    btn.addEventListener("click", () => copyCmd(c[2], btn));
    grid?.appendChild(btn);
    return { btn, rnk, desc, cat: c[0], rank: c[1], row: c, blob: (c[2] + " " + c[3] + " " + c[4] + " " + c[5] + " " + c[6]).toLowerCase() };
  });

  function renderCmdText() {
    const col = lang === "uz" ? 4 : (lang === "en" ? 5 : 3);
    for (const c of cards) { c.rnk.textContent = I18N[lang].rank(c.rank); c.desc.textContent = c.row[col]; }
  }
  function filterCmds() {
    const q = query.trim().toLowerCase();
    let vis = 0;
    for (const c of cards) {
      const ok = (cat === "all" || c.cat === cat) && (!q || c.blob.includes(q));
      c.btn.hidden = !ok;
      if (ok) vis++;
    }
    if (countEl) countEl.textContent = String(vis);
    emptyEl?.classList.toggle("hidden", vis > 0);
  }
  function renderCats() {
    if (!catBox) return;
    catBox.textContent = "";
    Object.entries(I18N[lang].cats).forEach(([k, label]) => {
      const b = document.createElement("button");
      b.type = "button"; b.className = "cat-pill"; b.setAttribute("role", "tab");
      b.setAttribute("aria-selected", String(k === cat));
      b.textContent = label;
      b.addEventListener("click", () => { cat = k; renderCats(); filterCmds(); });
      catBox.appendChild(b);
    });
  }
  let sTimer = null;
  searchEl?.addEventListener("input", (e) => { query = e.target.value; clearTimeout(sTimer); sTimer = setTimeout(filterCmds, 40); }, { passive: true });
  $$(".copy-inline").forEach((b) => b.addEventListener("click", () => copyCmd(b.dataset.copy, b)));

  // Lightbox
  const dlg = $("#card-dialog"), dTag = $("#dlg-tag"), dTit = $("#dlg-title"), dImg = $("#dlg-img"), dCopy = $("#dlg-copy");
  function openMedia(idx) {
    mediaIdx = (idx + MEDIA.length) % MEDIA.length;
    const item = MEDIA[mediaIdx];
    dTag.textContent = I18N[lang][item.tagKey];
    dTit.textContent = item.cmd.trim();
    dImg.src = item.src; dImg.alt = item.cmd.trim();
    dCopy.dataset.copy = item.cmd;
    if (!dlg.open) dlg.showModal();
  }
  if (dlg) {
    $$("[data-open-media]").forEach((b) => b.addEventListener("click", () => openMedia(Number(b.dataset.openMedia))));
    $("#dlg-close")?.addEventListener("click", () => dlg.close());
    $("#dlg-prev")?.addEventListener("click", () => openMedia(mediaIdx - 1));
    $("#dlg-next")?.addEventListener("click", () => openMedia(mediaIdx + 1));
    dCopy?.addEventListener("click", () => copyCmd(dCopy.dataset.copy, dCopy));
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      dlg.addEventListener("click", (e) => {
        if (e.target !== dlg) return;
        const r = dlg.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dlg.close();
      });
    }
  }

  // New Year 2027 countdown (only ticks when visible on screen!)
  const NY2027 = Date.UTC(2026, 11, 31, 19, 0, 0);
  const cdWrap = $("#ny-countdown");
  let cdVisible = true;
  function tickCountdown() {
    if (document.hidden || !cdVisible) return;
    const el = $("#cd-val"); if (!el) return;
    const diff = NY2027 - Date.now();
    if (diff <= 0) { el.textContent = I18N[lang].cd_happy; return; }
    const s = Math.floor(diff / 1000);
    const d = Math.floor(s / 86400);
    const h = String(Math.floor((s % 86400) / 3600)).padStart(2, "0");
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
    const sc = String(s % 60).padStart(2, "0");
    el.textContent = `${d}d · ${h}:${m}:${sc}`;
  }
  if (cdWrap && "IntersectionObserver" in window) {
    new IntersectionObserver((es) => { cdVisible = !!es[0]?.isIntersecting; if (cdVisible) tickCountdown(); }).observe(cdWrap);
  }
  setInterval(tickCountdown, 1000);

  // Language switcher (persisted in localStorage & synced with /vpn/)
  const langThumb = $("#lang-seg .seg-thumb");
  function applyLang(l) {
    lang = I18N[l] ? l : "ru";
    document.documentElement.lang = lang;
    try { localStorage.setItem("vv_lang", lang); localStorage.setItem("lang", lang); } catch {}
    const m = I18N[lang];
    $$("[data-i18n]").forEach((el) => {
      const v = m[el.dataset.i18n];
      if (typeof v === "string") el.textContent = v;
    });
    if (searchEl) searchEl.placeholder = m.cmd_ph;
    $$(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));
    if (langThumb) langThumb.style.transform = `translateX(${(lang === "uz" ? 1 : (lang === "en" ? 2 : 0)) * 100}%)`;
    renderTasks(false); renderCats(); renderCmdText(); filterCmds(); tickCountdown(); renderLiveStatus();
  }
  $$(".lang-btn").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  // Live Server Status Telemetry (#7 — fetched from /vpn/api/public/status)
  let liveStatusData = null;
  function renderLiveStatus() {
    const d = liveStatusData;
    if (!d) return;
    const coreEl = $("#vv-ls-core"), upEl = $("#vv-ls-uptime"), pingEl = $("#vv-ls-ping"), netEl = $("#vv-ls-net"), shEl = $("#vv-ls-shield"), cBox = $("#vv-ls-countries");
    const core = d.core || {}, net = d.network || {}, sh = d.shield || {};
    if (coreEl) {
      const nm = lang === "uz" ? (core.name_uz || "Chexiya · Praga Core") : (lang === "en" ? "Czechia · Prague Core" : (core.name_ru || "Чехия · Прага Core"));
      coreEl.textContent = `${core.flag || "🇨🇿"} ${nm}`;
    }
    if (upEl) upEl.textContent = `${core.uptime_pct || 99.98}% · ${I18N[lang].ls_online}`;
    if (pingEl) pingEl.textContent = `⚡ ${core.ping_ms || 6} ms · Hysteria 2 + Brutal`;
    if (netEl) netEl.textContent = I18N[lang].ls_countries(net.countries || 20, net.alive_nodes || 56);
    if (shEl) shEl.textContent = I18N[lang].ls_shield(Math.round((sh.hagezi_domains || 101000) / 1000));
    if (cBox && Array.isArray(net.top_countries)) {
      cBox.textContent = "";
      net.top_countries.slice(0, 5).forEach((c) => {
        const span = document.createElement("span");
        span.className = "vv-ls-country";
        const cname = lang === "uz" ? (c.country_name_uz || c.country_code) : (lang === "en" ? c.country_code : (c.country_name_ru || c.country_code));
        span.append(`${c.flag || "🌐"} ${cname} `);
        const b = document.createElement("b");
        b.textContent = `${c.best_ping || 20}ms`;
        span.appendChild(b);
        cBox.appendChild(span);
      });
    }
  }
  if (!location.hostname.includes("onrender.com")) {
    fetch("/vpn/api/public/status", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && d.ok) { liveStatusData = d; renderLiveStatus(); } })
      .catch(() => {});

    // Telegram Mini App Instant Pre-Auth (#8): Main Site opens first, warms session silently for 0-ms VPN Portal entry
    const tgWa = window.Telegram?.WebApp;
    if (tgWa && tgWa.initData && tgWa.initData.length > 16) {
      try {
        tgWa.ready();
        tgWa.expand();
        tgWa.setHeaderColor?.("#050f24");
        tgWa.setBackgroundColor?.("#050f24");
        tgWa.BackButton?.hide?.();
        $$('a[href="https://vxl.duckdns.org/vpn/"]').forEach((a) => a.setAttribute("href", "https://vxl.duckdns.org/vpn/?tg=1"));
      } catch {}
      fetch("/vpn/api/auth/tg-webapp", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-VV-CSRF": "1" },
        body: JSON.stringify({ init_data: tgWa.initData }),
      })
        .then((r) => (r.ok ? r.json() : null))
        .then((res) => {
          if (!res || !res.ok || !res.user) return;
          if (res.session_token) {
            try { sessionStorage.setItem("vv_tg_sess", res.session_token); } catch {}
          }
          const bar = $("#tg-sso-bar"), txt = $("#tg-sso-txt");
          if (bar && txt) {
            const u = res.user;
            const dl = u.is_forever ? "∞ VIP" : `${u.days_left || 0} ${lang === "uz" ? "kun" : (lang === "en" ? "days" : "дн.")}`;
            const who = u.tg_username ? `@${u.tg_username}` : (u.display_name || "Telegram");
            txt.textContent = lang === "uz"
              ? `Avto-kirish: ${who} · ${dl}`
              : (lang === "en" ? `Instant login: ${who} · ${dl}` : `Авто-вход: ${who} · ${dl}`);
            bar.hidden = false;
          }
        })
        .catch(() => {});
    }
  }

  applyLang(lang);

  // Unified Scroll Progress + Active Nav Sync (dock stays calm, never pops in/out!)
  const spBar = $("#scroll-progress");
  const dock = $("#scrub-tabbar"), lens = $("#tab-lens");
  const dockLinks = $$("#scrub-tabbar a[data-tab-link]");
  const hdrLinks = $$('.nav-links a[href^="#"]');
  const sections = dockLinks.map((a) => document.getElementById(a.dataset.tabLink)).filter(Boolean);
  let rafScroll = false, dockScrubbing = false;
  function syncScroll() {
    rafScroll = false;
    const y = scrollY;
    if (spBar && !CSS.supports("animation-timeline", "scroll()")) {
      const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      spBar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max))})`;
    }
    let activeId = null;
    for (const sec of sections) { if (sec.offsetTop <= y + 180) activeId = sec.id; }
    if (!activeId && sections[0]) activeId = sections[0].id;
    dockLinks.forEach((a) => {
      const on = a.dataset.tabLink === activeId;
      a.classList.toggle("active", on);
      if (on && lens && !dockScrubbing) { lens.style.inlineSize = `${a.offsetWidth}px`; lens.style.transform = `translateX(${a.offsetLeft}px)`; lens.style.opacity = "1"; }
    });
    hdrLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${activeId}`));
  }
  addEventListener("scroll", () => { if (!rafScroll) { rafScroll = true; requestAnimationFrame(syncScroll); } }, { passive: true });
  addEventListener("resize", () => requestAnimationFrame(syncScroll), { passive: true });
  syncScroll();

  // Gemini AI Studio Sapphire Crystal AudioBuffer Sound Engine (Zero-Lag, Silky Mastered WAVs)
  let soundOn = (() => { try { return localStorage.getItem("vv_sound") !== "off"; } catch { return true; } })();
  const sfx = (() => {
    let ctx = null, master = null, unlocked = false, loading = false, lastTs = 0;
    const bufs = Object.create(null);
    const FILES = {
      tap: "sfx/vv_tap.wav?v=vv2",
      toggle: "sfx/vv_toggle.wav?v=vv2",
      primary: "sfx/vv_primary.wav?v=vv2",
      ok: "sfx/vv_connect.wav?v=vv2",
      disconnect: "sfx/vv_disconnect.wav?v=vv2",
      err: "sfx/vv_error.wav?v=vv2",
    };

    const getCtx = () => {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!ctx) {
        ctx = new AC();
        const comp = ctx.createDynamicsCompressor();
        comp.threshold.value = -12; comp.knee.value = 18; comp.ratio.value = 4;
        comp.attack.value = 0.003; comp.release.value = 0.12;
        master = ctx.createGain();
        master.gain.value = 0.72;
        master.connect(comp);
        comp.connect(ctx.destination);
      }
      return ctx;
    };

    const preload = () => {
      if (loading) return;
      const c = getCtx();
      if (!c) return;
      loading = true;
      Object.entries(FILES).forEach(([k, url]) => {
        fetch(url, { cache: "force-cache" })
          .then((r) => (r.ok ? r.arrayBuffer() : null))
          .then((ab) => (ab ? c.decodeAudioData(ab.slice(0)) : null))
          .then((decoded) => { if (decoded) bufs[k] = decoded; })
          .catch(() => {});
      });
    };

    const unlock = () => {
      preload();
      if (unlocked && ctx && ctx.state === "running") return;
      const c = getCtx();
      if (!c) return;
      try {
        if (c.state !== "running") c.resume().catch(() => {});
        const b = c.createBuffer(1, 1, 22050);
        const s = c.createBufferSource();
        s.buffer = b; s.connect(c.destination); s.start(0);
        unlocked = true;
      } catch {}
    };
    ["pointerdown", "touchend", "click", "keydown"].forEach((ev) => addEventListener(ev, unlock, { passive: true, capture: true }));

    // Ultra-soft filtered sine fallback only during first ~40ms before WAV buffers decode
    const softFallback = (c, kind) => {
      const t0 = c.currentTime;
      const notes = kind === "primary" ? [[587.33, 0, 0.11], [880, 0.032, 0.13]]
        : kind === "ok" ? [[523.25, 0, 0.14], [659.25, 0.055, 0.16], [783.99, 0.11, 0.19]]
        : kind === "toggle" ? [[523.25, 0, 0.04], [659.25, 0.025, 0.05]]
        : [[440, 0, 0.042]];
      for (const [f, d, dur] of notes) {
        const o = c.createOscillator(), g = c.createGain();
        o.type = "sine"; o.frequency.setValueAtTime(f, t0 + d);
        g.gain.setValueAtTime(0.0001, t0 + d);
        g.gain.linearRampToValueAtTime(0.14, t0 + d + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + d + dur);
        o.connect(g); g.connect(master || c.destination);
        o.start(t0 + d); o.stop(t0 + d + dur + 0.01);
      }
    };

    const fire = (c, kind) => {
      const key = FILES[kind] ? kind : "tap";
      const buf = bufs[key];
      if (!buf) { preload(); softFallback(c, key); return; }
      const src = c.createBufferSource();
      src.buffer = buf;
      // Subtle organic pitch micro-variation so rapid clicks feel silky & alive
      if (key === "tap" || key === "toggle") {
        src.playbackRate.value = 0.985 + Math.random() * 0.03;
      }
      src.connect(master || c.destination);
      src.start(0);
    };

    return {
      play(kind = "tap", force = false) {
        if (!soundOn && !force) return;
        const now = performance.now();
        if (now - lastTs < 30) return;
        lastTs = now;
        const c = getCtx();
        if (!c) return;
        try {
          if (c.state === "running") {
            fire(c, kind);
          } else {
            c.resume().then(() => { if (soundOn || force) fire(c, kind); }).catch(() => {});
          }
        } catch {}
      },
    };
  })();

  // Silky Scroll-Reveal Fallback (when native CSS view() timeline unsupported) + Desktop Pointer Specular Glow
  (() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!rm && !CSS.supports("(animation-timeline: view()) and (animation-range: entry)") && "IntersectionObserver" in window) {
      document.documentElement.classList.add("vv-io-reveal");
      const items = $$(".surface, .vpn-plat-card, .vpn-visual-banner, .faq-item");
      items.forEach((el) => el.classList.add("vv-anim-item"));
      const io = new IntersectionObserver((entries) => {
        for (const en of entries) {
          if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
        }
      }, { threshold: 0.08, rootMargin: "0px 0px -30px 0px" });
      items.forEach((el) => io.observe(el));
    }
    if (!rm && matchMedia("(hover: hover)").matches) {
      let glowRaf = 0, glowCard = null, glowX = 0, glowY = 0;
      document.addEventListener("pointermove", (e) => {
        const card = e.target.closest?.(".surface, .vpn-plat-card");
        if (!card) return;
        glowCard = card; glowX = e.clientX; glowY = e.clientY;
        if (glowRaf) return;
        glowRaf = requestAnimationFrame(() => {
          glowRaf = 0;
          if (!glowCard || !glowCard.isConnected) return;
          const r = glowCard.getBoundingClientRect();
          glowCard.style.setProperty("--mx", `${((glowX - r.left) / Math.max(1, r.width) * 100).toFixed(1)}%`);
          glowCard.style.setProperty("--my", `${((glowY - r.top) / Math.max(1, r.height) * 100).toFixed(1)}%`);
        });
      }, { passive: true });
    }
  })();

  const soundBtn = $("#sound-toggle");
  const syncSoundBtn = () => {
    if (!soundBtn) return;
    soundBtn.classList.toggle("is-muted", !soundOn);
    soundBtn.setAttribute("aria-pressed", soundOn ? "true" : "false");
  };
  syncSoundBtn();
  soundBtn?.addEventListener("click", () => {
    soundOn = !soundOn;
    try { localStorage.setItem("vv_sound", soundOn ? "on" : "off"); } catch {}
    syncSoundBtn();
    if (soundOn) sfx.play("toggle", true);
  });

  // Single clean sound per click (never double-fires, guaranteed Safari/iOS unlock!)
  document.addEventListener("click", (e) => {
    const el = e.target.closest("button, a, .cat-pill, .cmd-card, summary, .task-check-wrap");
    if (!el || el.id === "sound-toggle" || el.matches(".cmd-card, .copy-inline")) return;
    const isPrimary = !!el.closest(".btn-gold, .vv-vpn-cta");
    const isToggle = !!el.closest("#theme-toggle, .lang-btn, .cat-pill, .task-check-wrap");
    sfx.play(isPrimary ? "primary" : (isToggle ? "toggle" : "tap"));
    if (navigator.vibrate) try { navigator.vibrate(isPrimary ? 10 : 5); } catch {}
  }, { passive: true });

  // Smooth Interactive Button Scrubbing — Floating Dock, Language Switcher & Category Pills
  if (dock && lens) {
    const dockItems = $$("#scrub-tabbar > a, #scrub-tabbar > .tb-top");
    dockItems.forEach((it) => it.setAttribute("draggable", "false"));
    dock.addEventListener("dragstart", (e) => e.preventDefault());
    let pid = null, startX = 0, moved = false, hoverItem = null, suppressClick = false;
    const pickItem = (cx) => {
      let best = dockItems[0], bestD = Infinity;
      for (const it of dockItems) {
        const r = it.getBoundingClientRect();
        const d = Math.abs(cx - (r.left + r.width / 2));
        if (d < bestD) { bestD = d; best = it; }
      }
      return best;
    };
    const paintLens = (cx, it) => {
      const dr = dock.getBoundingClientRect();
      const w = it.offsetWidth;
      const minX = 5, maxX = Math.max(minX, dr.width - w - 5);
      let raw = cx - dr.left - w / 2;
      if (raw < minX) raw = minX + (raw - minX) * 0.25;
      else if (raw > maxX) raw = maxX + (raw - maxX) * 0.25;
      lens.style.inlineSize = `${w}px`;
      lens.style.transform = `translate3d(${raw.toFixed(1)}px, 0, 0) scaleY(1.14)`;
      lens.style.opacity = "1";
    };
    dock.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      pid = e.pointerId; startX = e.clientX; moved = false; hoverItem = pickItem(e.clientX);
    });
    addEventListener("pointermove", (e) => {
      if (pid === null || e.pointerId !== pid) return;
      if (!moved && Math.abs(e.clientX - startX) < 6) return;
      if (!moved) {
        moved = true; dockScrubbing = true;
        try { dock.setPointerCapture(pid); } catch {}
        dock.classList.add("is-scrubbing"); lens.classList.add("is-scrubbing");
      }
      const it = pickItem(e.clientX);
      paintLens(e.clientX, it);
      if (it !== hoverItem) {
        hoverItem?.classList.remove("is-scrub-hover");
        hoverItem = it;
        hoverItem.classList.add("is-scrub-hover");
        sfx.play("toggle");
        if (navigator.vibrate) try { navigator.vibrate(6); } catch {}
      }
    });
    const endDockScrub = (e, commit) => {
      if (pid === null || (e && e.pointerId !== pid)) return;
      const curPid = pid, wasMoved = moved, target = hoverItem;
      pid = null; moved = false; dockScrubbing = false;
      try { if (dock.hasPointerCapture(curPid)) dock.releasePointerCapture(curPid); } catch {}
      dock.classList.remove("is-scrubbing"); lens.classList.remove("is-scrubbing");
      dockItems.forEach((it) => it.classList.remove("is-scrub-hover"));
      if (wasMoved && target) {
        suppressClick = true;
        setTimeout(() => { suppressClick = false; }, 120);
        lens.style.inlineSize = `${target.offsetWidth}px`;
        lens.style.transform = `translateX(${target.offsetLeft}px)`;
        if (commit) {
          sfx.play("tap");
          if (target.id === "tb-top") {
            scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
          } else {
            const href = target.getAttribute("href") || "";
            if (href.startsWith("#")) {
              const sec = document.querySelector(href);
              if (sec) sec.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
            } else if (href) {
              location.href = href;
            }
          }
        }
      }
    };
    addEventListener("pointerup", (e) => endDockScrub(e, true));
    addEventListener("pointercancel", (e) => endDockScrub(e, false));
    dock.addEventListener("click", (e) => { if (suppressClick) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  // Language Segmented Scrubbing (RU · UZ · EN)
  const langSeg = $("#lang-seg");
  if (langSeg && langThumb) {
    const langs = ["ru", "uz", "en"];
    let lpid = null, lStart = 0, lMoved = false, lIdx = langs.indexOf(lang), lBlock = false;
    langSeg.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      lpid = e.pointerId; lStart = e.clientX; lMoved = false; lIdx = Math.max(0, langs.indexOf(lang));
    });
    addEventListener("pointermove", (e) => {
      if (lpid === null || e.pointerId !== lpid) return;
      if (!lMoved && Math.abs(e.clientX - lStart) < 5) return;
      if (!lMoved) {
        lMoved = true; langSeg.classList.add("is-scrubbing");
        try { langSeg.setPointerCapture(lpid); } catch {}
      }
      const r = langSeg.getBoundingClientRect();
      const cell = Math.max(1, (r.width - 6) / 3);
      let px = e.clientX - r.left - 3 - cell / 2;
      px = Math.max(-4, Math.min(cell * 2 + 4, px));
      langThumb.style.transform = `translate3d(${px.toFixed(1)}px, 0, 0) scaleY(1.12)`;
      const idx = Math.max(0, Math.min(2, Math.floor((e.clientX - r.left - 3) / cell)));
      if (idx !== lIdx) {
        lIdx = idx;
        sfx.play("toggle");
        if (navigator.vibrate) try { navigator.vibrate(6); } catch {}
        applyLang(langs[idx]);
        langThumb.style.transform = `translate3d(${px.toFixed(1)}px, 0, 0) scaleY(1.12)`;
      }
    });
    const endLang = (e) => {
      if (lpid === null || (e && e.pointerId !== lpid)) return;
      const curPid = lpid, was = lMoved; lpid = null; lMoved = false;
      try { if (langSeg.hasPointerCapture(curPid)) langSeg.releasePointerCapture(curPid); } catch {}
      langSeg.classList.remove("is-scrubbing");
      if (was) {
        lBlock = true; setTimeout(() => { lBlock = false; }, 100);
        langThumb.style.transform = `translateX(${Math.max(0, langs.indexOf(lang)) * 100}%)`;
      }
    };
    addEventListener("pointerup", endLang);
    addEventListener("pointercancel", endLang);
    langSeg.addEventListener("click", (e) => { if (lBlock) { e.preventDefault(); e.stopPropagation(); } }, true);
  }

  // Category Pills Finger-Scrubbing
  if (catBox) {
    let cpid = null, cStart = 0, cMoved = false, cLast = "";
    catBox.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      cpid = e.pointerId; cStart = e.clientX; cMoved = false; cLast = cat;
    });
    catBox.addEventListener("pointermove", (e) => {
      if (cpid === null || e.pointerId !== cpid || !e.buttons) return;
      if (!cMoved && Math.abs(e.clientX - cStart) < 10) return;
      cMoved = true;
      const hit = document.elementFromPoint(e.clientX, e.clientY)?.closest?.(".cat-pill");
      if (!hit || !catBox.contains(hit)) return;
      const idx = Array.from(catBox.children).indexOf(hit);
      const keys = Object.keys(I18N[lang].cats);
      const k = keys[idx];
      if (k && k !== cLast) {
        cLast = k; cat = k;
        sfx.play("toggle");
        if (navigator.vibrate) try { navigator.vibrate(5); } catch {}
        Array.from(catBox.children).forEach((b, i) => b.setAttribute("aria-selected", String(keys[i] === cat)));
        filterCmds();
      }
    });
    const endCat = () => { cpid = null; cMoved = false; };
    addEventListener("pointerup", endCat, { passive: true });
    addEventListener("pointercancel", endCat, { passive: true });
  }

  // Pause CSS animations when tab is hidden
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("vv-paused", document.hidden);
  });

  // Ultra-Light 20 FPS Crystal Snow Engine (dpr=1, 0 shadowBlur, auto-paused when hidden)
  const cv = $("#vv-snow-crystal");
  if (cv && !reduceMotion && !saveData) {
    const ctx = cv.getContext("2d", { alpha: true });
    let w = 0, h = 0, flakes = [], sprites = [], spTh = "", raf = 0, run = false, lastTs = 0;
    const mkSprites = (light) => {
      const col = light ? "rgba(59,130,246,0.68)" : "rgba(235,244,255,0.88)";
      const cr = (sz, det) => {
        const c = document.createElement("canvas"); c.width = c.height = sz;
        const g = c.getContext("2d"); g.translate(sz / 2, sz / 2);
        g.strokeStyle = col; g.lineCap = "round"; g.lineWidth = Math.max(1.2, sz * 0.055);
        const R = sz * 0.38;
        for (let i = 0; i < 6; i++) {
          g.save(); g.rotate((Math.PI * 2 * i) / 6);
          g.beginPath(); g.moveTo(0, 0); g.lineTo(0, -R); g.stroke();
          if (det) {
            const y = -R * 0.56, b = R * 0.28;
            g.beginPath(); g.moveTo(0, y); g.lineTo(-b, y - b * 0.72); g.stroke();
            g.beginPath(); g.moveTo(0, y); g.lineTo(b, y - b * 0.72); g.stroke();
          }
          g.restore();
        }
        return c;
      };
      const orb = (sz) => {
        const c = document.createElement("canvas"); c.width = c.height = sz;
        const g = c.getContext("2d"), gr = g.createRadialGradient(sz / 2, sz / 2, 0, sz / 2, sz / 2, sz / 2);
        gr.addColorStop(0, light ? "rgba(59,130,246,0.38)" : "rgba(249,228,183,0.82)");
        gr.addColorStop(1, "rgba(255,255,255,0)");
        g.fillStyle = gr; g.beginPath(); g.arc(sz / 2, sz / 2, sz / 2, 0, 6.283); g.fill();
        return c;
      };
      return [cr(30, true), cr(22, false), orb(14)];
    };
    const resize = () => {
      w = innerWidth; h = innerHeight;
      cv.width = w; cv.height = h;
      const n = (w < 640 || lowEnd) ? 12 : 20;
      if (flakes.length !== n) {
        flakes = Array.from({ length: n }, () => {
          const k = Math.random() < 0.45 ? 0 : (Math.random() < 0.6 ? 1 : 2);
          return {
            x: Math.random() * w, y: Math.random() * h,
            sz: k === 0 ? 11 + Math.random() * 10 : (k === 1 ? 8 + Math.random() * 7 : 5 + Math.random() * 5),
            vy: 0.9 + Math.random() * 1.1,
            vx: (Math.random() - 0.5) * 0.45,
            sway: Math.random() * 6.283,
            a: 0.45 + Math.random() * 0.42, k,
          };
        });
      }
    };
    const draw = (ts) => {
      if (!run) return;
      raf = requestAnimationFrame(draw);
      if (ts - lastTs < 50) return;
      lastTs = ts;
      const th = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      if (spTh !== th) { spTh = th; sprites = mkSprites(th === "light"); }
      ctx.clearRect(0, 0, w, h);
      const la = th === "light" ? 0.48 : 0.85;
      for (const f of flakes) {
        f.sway += 0.032; f.y += f.vy; f.x += f.vx + Math.sin(f.sway) * 0.6;
        if (f.y > h + 20) { f.y = -18; f.x = Math.random() * w; }
        if (f.x > w + 20) f.x = -18; if (f.x < -20) f.x = w + 18;
        ctx.globalAlpha = f.a * la;
        ctx.drawImage(sprites[f.k], (f.x - f.sz * 0.5) | 0, (f.y - f.sz * 0.5) | 0, f.sz, f.sz);
      }
      ctx.globalAlpha = 1;
    };
    const syncSnow = () => {
      const want = !document.hidden;
      if (want && !run) { resize(); lastTs = 0; run = true; raf = requestAnimationFrame(draw); }
      else if (!want && run) { run = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, cv.width, cv.height); }
    };
    addEventListener("resize", () => run && resize(), { passive: true });
    document.addEventListener("visibilitychange", syncSnow);
    syncSnow();
  }
})();
