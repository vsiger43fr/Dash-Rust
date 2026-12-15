/* ============================================================
   Dash.xyz — vanilla JS
   i18n (RU/EN), currency, pricing, auth demo, UI interactions
   ============================================================ */
(() => {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fineHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* ============================================================
     DICTIONARIES
     ============================================================ */
  const I18N = {
    ru: {
      "nav.features": "Функции", "nav.addons": "Дополнения", "nav.pricing": "Прайс",
      "nav.faq": "FAQ", "nav.contacts": "Контакты", "nav.register": "Регистрация",
      "nav.login": "Войти", "nav.buy": "Купить",

      "hero.badge": "Мгновенная выдача · Ключ на почту",
      "hero.kicker": "Dash.xyz · Private External",
      "hero.t1": "Премиум-софт", "hero.t2": "для ", "hero.t3": "Rust без границ",
      "hero.sub": "Полный обход девблогов, встроенный HWID-спуфер и поддержка 24/7. Оплатите — лицензия и лоадер появятся в личном кабинете за пару минут.",
      "hero.pill1": "Выдача за 2 минуты", "hero.pill2": "Безопасная оплата", "hero.pill3": "Windows 10 / 11",
      "hero.cta1": "Получить доступ", "hero.cta2": "Смотреть функции",
      "stat.func": "функций", "stat.dev": "девблогов", "stat.det": "детектов", "stat.bypass": "обходов",

      "pick.label": "Выберите продукт",
      "pick.fullSub": "Полная версия",
      "pick.fullDesc": "Все модули, все девблоги, HWID-спуфер и приоритетная поддержка.",
      "pick.liteSub": "Упрощённая версия",
      "pick.liteDesc": "Базовый набор функций по сниженной цене — на 30% дешевле PRO.",
      "lite.title": "Ограничения Lite-версии",
      "lite.1": "Только серверы <b>OldRust, MyRust, MagixRust, SunfireRust, CompanyRust</b>.",
      "lite.2": "Встроенный HWID-спуфер <b>отсутствует</b> — обход железных банов недоступен.",
      "lite.3": "Техническая поддержка по Lite не оказывается.",
      "lite.4": "Нет автообновлений под новые девблоги.",
      "lite.5": "Отлично подходит для знакомства с софтом и указанных серверов.",

      "feat.label": "Rust External", "feat.t1": "Полный ", "feat.t2": "комплект",
      "feat.sub": "Каждый модуль настраивается отдельно — соберите конфиг под свой стиль игры за пару минут.",
      "sec.title": "Обход античитов всех актуальных девблогов.",
      "sec.sub": "Ежедневные обновления после выхода патчей. HWID-спуфер и очистка трейсов уже встроены.",
      "feat.visualsSub": "Визуализация", "feat.aimSub": "Прицеливание",
      "feat.weaponSub": "Оружие", "feat.miscSub": "Разное",

      "addon.label": "Дополнения", "addon.t1": "Больше, чем ", "addon.t2": "просто чит",
      "addon.sub": "Экосистема вокруг софта: конфиги, скрипты, сообщество и быстрая поддержка.",
      "addon.users": "Видно игроков с тем же софтом",
      "addon.lua": "Собственные скрипты и автоматизация",
      "addon.hwid": "Обход железных банов античитов",
      "addon.dev": "Поддержка всех популярных девблогов",
      "addon.cloudT": "Облачные конфиги", "addon.cloudD": "Синхронизация настроек между ПК",
      "addon.marketT": "Маркетплейс", "addon.marketD": "Покупка и продажа конфигов и скриптов",
      "addon.caseT": "Ежедневный кейс", "addon.caseD": "Бесплатные награды каждый день",
      "addon.supportT": "Быстрая поддержка", "addon.supportD": "Помощь в решении проблем 24/7",

      "price.label": "Тарифы", "price.t1": "Выбери свой ", "price.t2": "доступ",
      "price.sub": "Один платёж — никаких скрытых списаний. Lite дешевле на 30%.",
      "price.tabFull": "Dash PRO", "price.tabLite": "Dash Lite",
      "price.note": "разовый платёж", "price.liteNote": "Lite · без HWID",
      "price.popular": "выгодней", "price.buy": "Купить",
      "plan.1d": "1 день", "plan.7d": "7 дней", "plan.30d": "30 дней",
      "plan.90d": "90 дней", "plan.forever": "Навсегда", "plan.alpha": "Альфа-доступ",

      "step.label": "Старт", "step.t": "Начать за 3 шага",
      "step1.t": "Оплата", "step1.d": "Выберите тариф и удобный способ: СБП, Т-Банк, крипта или Discord. Промокод даёт скидку на заказ.",
      "step2.t": "Выдача доступа", "step2.d": "Ключ и инструкция приходят на почту за пару минут. Лоадер скачивается в один клик — установка без танцев с бубном.",
      "step3.t": "Игра", "step3.d": "Запускаете игру, вводите ключ и настраиваете конфиг. Облачные конфиги перенесут настройки на любое устройство.",
      "gui.close": "Закрыть меню", "gui.reopen": "Открыть меню",
      "gui.hint": "INS — свернуть или открыть меню",

      "faq.title": "Частые вопросы",
      "faq1.q": "На каких серверах работает софт?",
      "faq1.a": "PRO: девблоги 196–308 и SnowRust. Lite: только OldRust, MyRust, MagixRust, SunfireRust и CompanyRust. Остальные серверы в Lite не поддерживаются.",
      "faq2.q": "Что делать, если софт не запускается?",
      "faq2.a": "Напишите в Discord megabro69 — для PRO поддержка работает 24/7. Для Lite техподдержка не предоставляется: используйте инструкцию из выдачи.",
      "faq3.q": "Можно ли перенести подписку на другой ПК?",
      "faq3.a": "Да, в PRO. HWID-спуфер и сброс привязки доступны по запросу в поддержке. В Lite HWID-спуфера нет.",
      "faq4.q": "Есть ли пробный период?",
      "faq4.a": "Тариф на 1 день стоит 99 ₽ — этого достаточно, чтобы всё проверить. Lite на день ещё дешевле, но с ограничениями по серверам.",
      "faq5.q": "Как быстро выходят обновления?",
      "faq5.a": "PRO обновляется в течение 24 часов после выхода патча игры — бесплатно и автоматически. Lite не получает автообновлений под новые девблоги.",
      "faq6.q": "Чем Lite отличается от PRO?",
      "faq6.a": "Lite: пять серверов, без HWID-спуфера, без поддержки и автообновлений, урезанный набор визуалов. Дешевле на 30%.",

      "cta.title": "Готов начать?", "cta.sub": "Присоединяйтесь к сообществу Dash.xyz и получите полный контроль над игрой.",
      "cta.btn": "Приобрести доступ",

      "contact.label": "Связь", "contact.title": "Поддержка",
      "contact.note": "Техподдержка только для PRO. Lite — без поддержки.",
      "contact.payT": "Оплата", "contact.payV": "СБП · Т-Банк · Крипта",
      "footer.copy": "© 2026 Dash.xyz. Все права защищены.",
      "footer.policy": "Политика", "footer.top": "Наверх", "footer.pay": "Оплата",

      "reg.title": "Создание аккаунта", "reg.sub": "Введите данные для регистрации",
      "reg.user": "Имя пользователя", "reg.pass": "Пароль",
      "reg.submit": "Зарегистрироваться", "reg.cancel": "Отмена",
      "reg.tip": "Демо-аккаунт хранится локально в браузере. Подключите свой backend для реальной авторизации.",

      "buy.title": "Оформление покупки", "buy.lite": "Lite: только OldRust, MyRust, MagixRust, SunfireRust, CompanyRust, без HWID-спуфера и без поддержки.",
      "buy.copyNick": "Скопировать ник",
      "buy.cryptoTitle": "Крипта", "buy.crypto": "BTC / USDT / ETH",
      "buy.sbp": "СБП", "buy.sbpSub": "По номеру телефона",
      "buy.tbank": "Т-Банк", "buy.tbankSub": "Перевод на карту",
      "buy.promo": "Промокод", "buy.promoSub": "Скидка на заказ",
      "buy.promoApply": "Применить",
      "buy.promoOk": "Промокод {c} применён: −{p}%",
      "buy.promoBad": "Промокод не найден",
      "buy.promoHint": "Демо-промокоды: DASH10 · START15 · PRO20",
      "buy.cancel": "Отмена",

      "cr.title": "Оплата криптовалютой", "cr.sub": "Оплата вручную через Discord",
      "cr.warnTitle": "Как оплатить криптой",
      "cr.1": "Напишите в Discord на ник <b>megabro69</b> — обязательное условие оплаты криптой.",
      "cr.2": "Укажите тариф, валюту (BTC / USDT / ETH и др.) и сеть.",
      "cr.3": "Продавец пришлёт адрес кошелька и подтвердит курс.",
      "cr.4": "Доступ выдаётся вручную после подтверждения транзакции.",
      "cr.nick": "Ник для связи:", "cr.copy": "Скопировать ник", "cr.close": "Закрыть",

      "pd.sbpTitle": "Оплата через СБП", "pd.sbpSub": "Перевод по номеру телефона",
      "pd.tbankTitle": "Оплата через Т-Банк", "pd.tbankSub": "Перевод на карту",
      "pd.phone": "Телефон", "pd.card": "Номер карты",
      "pd.warnTitle": "Как оплатить",
      "pd.note": "Переведите точную сумму и пришлите чек в Discord — доступ выдадим вручную.",
      "pd.note2": "В комментарии укажите свой ник и тариф.",
      "pd.copy": "Скопировать реквизит", "pd.close": "Закрыть",

      "acc.title": "Личный кабинет", "acc.back": "Назад",
      "acc.status": "Статус", "acc.sub": "Подписка",
      "acc.settings": "Настройки", "acc.subs": "Подписки",
      "acc.login": "Войти в аккаунт", "acc.logout": "Выйти",
      "acc.reg": "Регистрация",

      "dash.license": "Лицензия",
      "dash.hwid": "HWID",
      "dash.copy": "Копировать",
      "dash.reset": "Сбросить",
      "dash.hwidHint": "Привязан к этому устройству",
      "dash.support": "Поддержка",
      "dash.supportSub": "Discord · 24/7",
      "dash.supportNone": "Нет активной подписки",
      "dash.supportCopied": "Ник для поддержки скопирован",
      "dash.loader": "Загрузчик",
      "dash.loaderSub": "v3.8.1 · Windows",
      "dash.hwidReset": "HWID обновлён",

      "set.language": "Язык", "set.currency": "Валюта",
      "set.notify": "Уведомления о патчах", "set.hideStatus": "Скрывать почту",
      "set.avatar": "Аватар", "set.change": "Сменить",
      "set.saved": "Настройки сохранены",

      "sub.choose": "Выбрать тариф", "sub.extend": "Продлить",
      "sub.none": "Нет активной подписки",
      "sub.noneSub": "Активируйте ключ или выберите тариф.",
      "sub.active": "Активна", "sub.expired": "Истекла", "sub.forever": "Бессрочно",
      "sub.left": "Осталось {n} дн.",
      "sub.activated": "Активирована {d}", "sub.expires": "Истекает {d}",
      "sub.key": "Ключ активации", "sub.activate": "Активировать",
      "sub.keyHint": "Демо-ключи: DASH1, DASH7, DASH30, DASH90, DASHLIFE",
      "sub.keyOk": "Подписка активирована: {p}",
      "sub.keyBad": "Неверный ключ",
      "sub.history": "История активаций", "sub.emptyHistory": "Пока пусто",

      "terms.title": "Политика и правила", "terms.sub": "Коротко о главном",
      "terms.1": "Цифровые лицензии возврату не подлежат после выдачи ключа.",
      "terms.2": "Запрещено перепродавать, передавать и распространять ключи и лоадер.",
      "terms.3": "Софт предоставляется «как есть»; используйте его на свой страх и риск.",
      "terms.4": "Персональные данные не собираются: демо хранит аккаунт только в вашем браузере.",
      "terms.ok": "Понятно",

      "toast.copied": "Скопировано: {v}", "toast.requisite": "Реквизит скопирован",
      "toast.copyFail": "Не удалось скопировать — выделите текст вручную",
      "toast.avatar": "Аватар обновлён", "toast.welcome": "Добро пожаловать, {n}!",
      "toast.logout": "Вы вышли из аккаунта", "toast.needReg": "Сначала создайте аккаунт",
      "toast.registered": "Аккаунт создан", "toast.nick": "Ник — минимум 2 символа",
      "toast.pass": "Пароль — минимум 6 символов", "toast.loginFirst": "Войдите в аккаунт, чтобы продолжить",
      "toast.copiedPay": "Ник Discord скопирован — напишите нам для оплаты"
    },

    en: {
      "nav.features": "Features", "nav.addons": "Addons", "nav.pricing": "Pricing",
      "nav.faq": "FAQ", "nav.contacts": "Contacts", "nav.register": "Sign up",
      "nav.login": "Log in", "nav.buy": "Buy",

      "hero.badge": "Instant delivery · Key via email",
      "hero.kicker": "Dash.xyz · Private External",
      "hero.t1": "Premium software", "hero.t2": "for ", "hero.t3": "Rust without limits",
      "hero.sub": "Full anti-cheat bypass, built-in HWID spoofer and 24/7 support. Pay now — your license and loader appear in the dashboard within minutes.",
      "hero.pill1": "Delivered in 2 minutes", "hero.pill2": "Secure payment", "hero.pill3": "Windows 10 / 11",
      "hero.cta1": "Get access", "hero.cta2": "Explore features",
      "stat.func": "features", "stat.dev": "devblogs", "stat.det": "detects", "stat.bypass": "bypasses",

      "pick.label": "Choose your product",
      "pick.fullSub": "Full version",
      "pick.fullDesc": "Every module, every devblog, HWID spoofer and priority support.",
      "pick.liteSub": "Lite version",
      "pick.liteDesc": "A basic feature set at a lower price — 30% cheaper than PRO.",
      "lite.title": "Lite version limitations",
      "lite.1": "Only <b>OldRust, MyRust, MagixRust, SunfireRust, CompanyRust</b> servers.",
      "lite.2": "Built-in HWID spoofer <b>is not included</b> — hardware bans cannot be bypassed.",
      "lite.3": "Technical support is not provided for Lite.",
      "lite.4": "No auto-updates for new devblogs.",
      "lite.5": "Great for trying the software and playing on the listed servers.",

      "feat.label": "Rust External", "feat.t1": "The complete ", "feat.t2": "package",
      "feat.sub": "Every module is configurable — build a setup that fits your playstyle in a couple of minutes.",
      "sec.title": "Anti-cheat bypass on every current devblog.",
      "sec.sub": "Daily updates after game patches. HWID spoofer and trace cleaner are built in.",
      "feat.visualsSub": "Visuals", "feat.aimSub": "Aiming",
      "feat.weaponSub": "Weapons", "feat.miscSub": "Misc",

      "addon.label": "Addons", "addon.t1": "More than ", "addon.t2": "just a cheat",
      "addon.sub": "An ecosystem around the software: configs, scripts, community and fast support.",
      "addon.users": "See players using the same software",
      "addon.lua": "Custom scripts and automation",
      "addon.hwid": "Bypass hardware bans",
      "addon.dev": "Support for all popular devblogs",
      "addon.cloudT": "Cloud configs", "addon.cloudD": "Sync settings across devices",
      "addon.marketT": "Marketplace", "addon.marketD": "Buy and sell configs and scripts",
      "addon.caseT": "Daily case", "addon.caseD": "Free rewards every day",
      "addon.supportT": "Fast support", "addon.supportD": "Help with any issue 24/7",

      "price.label": "Pricing", "price.t1": "Choose your ", "price.t2": "access",
      "price.sub": "One payment — no hidden charges. Lite is 30% cheaper.",
      "price.tabFull": "Dash PRO", "price.tabLite": "Dash Lite",
      "price.note": "one-time payment", "price.liteNote": "Lite · no HWID",
      "price.popular": "best value", "price.buy": "Buy",
      "plan.1d": "1 day", "plan.7d": "7 days", "plan.30d": "30 days",
      "plan.90d": "90 days", "plan.forever": "Forever", "plan.alpha": "Alpha access",

      "step.label": "Start", "step.t": "Up and running in 3 steps",
      "step1.t": "Payment", "step1.d": "Pick a plan and a payment method: SBP, T-Bank, crypto or Discord. A promo code gives you a discount.",
      "step2.t": "Access delivery", "step2.d": "The key and instructions arrive by email within minutes. The loader is one click away — no complex setup.",
      "step3.t": "Play", "step3.d": "Launch the game, enter the key and tune your config. Cloud configs carry your settings to any device.",
      "gui.close": "Close menu", "gui.reopen": "Open menu",
      "gui.hint": "INS — collapse or open the menu",

      "faq.title": "Frequently asked questions",
      "faq1.q": "Which servers does it work on?",
      "faq1.a": "PRO: devblogs 196–308 and SnowRust. Lite: OldRust, MyRust, MagixRust, SunfireRust and CompanyRust only. Other servers are not supported in Lite.",
      "faq2.q": "What if the software doesn't start?",
      "faq2.a": "Message megabro69 on Discord — PRO support is available 24/7. Lite has no support: follow the instructions included with your delivery.",
      "faq3.q": "Can I move my subscription to another PC?",
      "faq3.a": "Yes, in PRO. The HWID spoofer and binding reset are available on request. Lite does not include an HWID spoofer.",
      "faq4.q": "Is there a trial?",
      "faq4.a": "The 1-day plan costs only 99 ₽ — enough to try everything. Lite is even cheaper but has server limitations.",
      "faq5.q": "How fast are updates released?",
      "faq5.a": "PRO is updated within 24 hours of a game patch — free and automatic. Lite does not receive auto-updates for new devblogs.",
      "faq6.q": "How is Lite different from PRO?",
      "faq6.a": "Lite: five servers, no HWID spoofer, no support, no auto-updates and a reduced visual feature set. 30% cheaper.",

      "cta.title": "Ready to start?", "cta.sub": "Join the Dash.xyz community and take full control of the game.",
      "cta.btn": "Buy access",

      "contact.label": "Contact", "contact.title": "Support",
      "contact.note": "Support is available for PRO only. Lite — no support.",
      "contact.payT": "Payment", "contact.payV": "SBP · T-Bank · Crypto",
      "footer.copy": "© 2026 Dash.xyz. All rights reserved.",
      "footer.policy": "Policy", "footer.top": "Back to top", "footer.pay": "Payment",

      "reg.title": "Create an account", "reg.sub": "Enter your details to sign up",
      "reg.user": "Username", "reg.pass": "Password",
      "reg.submit": "Sign up", "reg.cancel": "Cancel",
      "reg.tip": "The demo account is stored locally in your browser. Connect your own backend for real authentication.",

      "buy.title": "Checkout", "buy.lite": "Lite: OldRust, MyRust, MagixRust, SunfireRust, CompanyRust only, no HWID spoofer and no support.",
      "buy.copyNick": "Copy nickname",
      "buy.cryptoTitle": "Crypto", "buy.crypto": "BTC / USDT / ETH",
      "buy.sbp": "SBP", "buy.sbpSub": "Phone transfer",
      "buy.tbank": "T-Bank", "buy.tbankSub": "Card transfer",
      "buy.promo": "Promo code", "buy.promoSub": "Order discount",
      "buy.promoApply": "Apply",
      "buy.promoOk": "Promo code {c} applied: −{p}%",
      "buy.promoBad": "Promo code not found",
      "buy.promoHint": "Demo codes: DASH10 · START15 · PRO20",
      "buy.cancel": "Cancel",

      "cr.title": "Pay with crypto", "cr.sub": "Manual payment via Discord",
      "cr.warnTitle": "How to pay with crypto",
      "cr.1": "Message <b>megabro69</b> on Discord — required for crypto payments.",
      "cr.2": "Specify the plan, currency (BTC / USDT / ETH etc.) and network.",
      "cr.3": "The seller will provide a wallet address and confirm the rate.",
      "cr.4": "Access is delivered manually after the transaction is confirmed.",
      "cr.nick": "Contact nickname:", "cr.copy": "Copy nickname", "cr.close": "Close",

      "pd.sbpTitle": "Pay via SBP", "pd.sbpSub": "Phone number transfer",
      "pd.tbankTitle": "Pay via T-Bank", "pd.tbankSub": "Card transfer",
      "pd.phone": "Phone", "pd.card": "Card number",
      "pd.warnTitle": "How to pay",
      "pd.note": "Send the exact amount and a receipt to Discord — access is delivered manually.",
      "pd.note2": "Put your nickname and plan in the payment comment.",
      "pd.copy": "Copy details", "pd.close": "Close",

      "acc.title": "Dashboard", "acc.back": "Back",
      "acc.status": "Status", "acc.sub": "Subscription",
      "acc.settings": "Settings", "acc.subs": "Subscriptions",
      "acc.login": "Sign in", "acc.logout": "Log out",
      "acc.reg": "Registration",

      "dash.license": "License",
      "dash.hwid": "HWID",
      "dash.copy": "Copy",
      "dash.reset": "Reset",
      "dash.hwidHint": "Bound to this device",
      "dash.support": "Support",
      "dash.supportSub": "Discord · 24/7",
      "dash.supportNone": "No active subscription",
      "dash.supportCopied": "Support nickname copied",
      "dash.loader": "Loader",
      "dash.loaderSub": "v3.8.1 · Windows",
      "dash.hwidReset": "HWID updated",

      "set.language": "Language", "set.currency": "Currency",
      "set.notify": "Patch notifications", "set.hideStatus": "Hide email",
      "set.avatar": "Avatar", "set.change": "Change",
      "set.saved": "Settings saved",

      "sub.choose": "Choose a plan", "sub.extend": "Extend",
      "sub.none": "No active subscription",
      "sub.noneSub": "Activate a key or choose a plan.",
      "sub.active": "Active", "sub.expired": "Expired", "sub.forever": "Lifetime",
      "sub.left": "{n} days left",
      "sub.activated": "Activated {d}", "sub.expires": "Expires {d}",
      "sub.key": "Activation key", "sub.activate": "Activate",
      "sub.keyHint": "Demo keys: DASH1, DASH7, DASH30, DASH90, DASHLIFE",
      "sub.keyOk": "Subscription activated: {p}",
      "sub.keyBad": "Invalid key",
      "sub.history": "Activation history", "sub.emptyHistory": "Nothing yet",

      "terms.title": "Policy & rules", "terms.sub": "The essentials",
      "terms.1": "Digital licenses are non-refundable after the key is issued.",
      "terms.2": "Reselling, sharing or distributing keys and the loader is prohibited.",
      "terms.3": "The software is provided “as is”; use it at your own risk.",
      "terms.4": "No personal data is collected: the demo keeps your account in your browser only.",
      "terms.ok": "Got it",

      "toast.copied": "Copied: {v}", "toast.requisite": "Payment details copied",
      "toast.copyFail": "Could not copy — select the text manually",
      "toast.avatar": "Avatar updated", "toast.welcome": "Welcome, {n}!",
      "toast.logout": "You have been logged out", "toast.needReg": "Create an account first",
      "toast.registered": "Account created", "toast.nick": "Nickname must be at least 2 characters",
      "toast.pass": "Password must be at least 6 characters", "toast.loginFirst": "Sign in to continue",
      "toast.copiedPay": "Discord nickname copied — message us to pay"
    }
  };

  /* ============================================================
     STATE
     ============================================================ */
  const LS = {
    lang: "dash_lang",
    cur: "dash_currency",
    acc: "dash_account"
  };

  const CURRENCIES = {
    ru: { code: "RUB", symbol: "₽", flag: "🇷🇺", rate: 1, before: false },
    ua: { code: "UAH", symbol: "₴", flag: "🇺🇦", rate: 0.46, before: false },
    kz: { code: "KZT", symbol: "₸", flag: "🇰🇿", rate: 5.6, before: false },
    us: { code: "USD", symbol: "$", flag: "🇺🇸", rate: 0.011, before: true }
  };

  const PLANS = [
    { key: "plan.1d", rub: 99, days: 1 },
    { key: "plan.7d", rub: 299, days: 7 },
    { key: "plan.30d", rub: 549, days: 30, popular: true, old: 699 },
    { key: "plan.90d", rub: 1099, days: 90 },
    { key: "plan.forever", rub: 1799, days: 9999 },
    { key: "plan.alpha", rub: 899, days: 30 }
  ];

  const PROMOS = { DASH10: 10, START15: 15, PRO20: 20 };

  const PAY_TARGETS = {
    sbp: { icon: "⚡", title: "pd.sbpTitle", sub: "pd.sbpSub", label: "pd.phone", value: "+7 900 000-00-00" },
    tbank: { icon: "Т", title: "pd.tbankTitle", sub: "pd.tbankSub", label: "pd.card", value: "2200 0000 0000 0000" }
  };

  const KEYS = { DASH1: 1, DASH7: 7, DASH30: 30, DASH90: 90, DASHLIFE: 0 };

  const state = {
    lang: read(LS.lang) || "ru",
    cur: read(LS.cur) || "ru",
    product: "full",
    priceProduct: "full",
    plan: PLANS[2],
    promo: null,
    accView: "main",
    payTarget: null,
    account: readJSON(LS.acc)
  };
  if (!I18N[state.lang]) state.lang = "ru";
  if (!CURRENCIES[state.cur]) state.cur = "ru";
  if (state.account && typeof state.account !== "object") state.account = null;

  function read(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function readJSON(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, value); } catch { /* storage unavailable */ }
  }

  const t = (key, vars) => {
    const dict = I18N[state.lang] || I18N.ru;
    let str = dict[key] ?? I18N.ru[key] ?? key;
    if (vars) {
      for (const k in vars) str = str.replaceAll(`{${k}}`, vars[k]);
    }
    return str;
  };

  /* ============================================================
     TRANSLATIONS
     ============================================================ */
  function applyI18n() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (key && t(key)) el.textContent = t(key);
    });
    $$("[data-i18n-html]").forEach(el => {
      const key = el.dataset.i18nHtml;
      if (key && t(key)) el.innerHTML = t(key);
    });
    $$("[data-i18n-aria]").forEach(el => {
      const key = el.dataset.i18nAria;
      if (key && t(key)) el.setAttribute("aria-label", t(key));
    });
    document.title = state.lang === "ru"
      ? "Dash.xyz — премиальный External для Rust"
      : "Dash.xyz — premium External for Rust";
    $$(".lang button").forEach(b => b.classList.toggle("is-current", b.dataset.lang === state.lang));
    renderAuth();
    renderPromo();
    renderPrices();
    updateBuyModal();
    if (state.payTarget && $("#payDetailsModal").classList.contains("is-open")) openPayDetails(state.payTarget);
    showAccView(state.accView);
  }

  function setLang(lang) {
    if (!I18N[lang] || lang === state.lang) return;
    state.lang = lang;
    save(LS.lang, lang);
    applyI18n();
  }

  /* ============================================================
     CURRENCY / PRICING
     ============================================================ */
  const formatPrice = (rub, curKey = state.cur) => {
    const cur = CURRENCIES[curKey];
    const value = Math.max(1, Math.round(rub * cur.rate));
    const formatted = String(value).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return cur.before ? `${cur.symbol}${formatted}` : `${formatted} ${cur.symbol}`;
  };
  const displayPrice = rub => Math.max(1, Math.round(rub * CURRENCIES[state.cur].rate));
  const amountHTML = rub => {
    const cur = CURRENCIES[state.cur];
    const value = String(displayPrice(rub)).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
    return cur.before
      ? `<span class="sym">${cur.symbol}</span>${value}`
      : `${value}<span class="sym">${cur.symbol}</span>`;
  };

  function planPrice(plan) {
    return state.priceProduct === "lite" ? Math.round(plan.rub * 0.7) : plan.rub;
  }

  function renderPrices() {
    const grid = $("#prices");
    if (!grid) return;
    grid.innerHTML = PLANS.map(plan => {
      const price = planPrice(plan);
      const oldPrice = plan.old ? Math.round(plan.old * (state.priceProduct === "lite" ? 0.7 : 1)) : 0;
      const isLite = state.priceProduct === "lite";
      return `
        <article class="price${plan.popular ? " is-popular" : ""}">
          ${plan.popular ? `<span class="ribbon">${t("price.popular")}</span>` : ""}
          <div class="duration">${t(plan.key)}</div>
          <div class="amount">${amountHTML(price)}</div>
          <div class="old">${oldPrice ? formatPrice(oldPrice) : ""}</div>
          <div class="note">${isLite ? t("price.liteNote") : t("price.note")}</div>
          <button class="price-btn" type="button" data-plan="${plan.key}">
            <span>${t("price.buy")}</span>
            <svg class="ic" style="width:13px;height:13px" aria-hidden="true"><use href="#i-arrow-right"/></svg>
          </button>
        </article>`;
    }).join("");
  }

  function setCurrency(key) {
    if (!CURRENCIES[key]) return;
    state.cur = key;
    save(LS.cur, key);
    const cur = CURRENCIES[key];
    $("#curFlag").textContent = cur.flag;
    $("#curCode").textContent = cur.code;
    $$(".currency-item").forEach(item => item.classList.toggle("is-current", item.dataset.cur === key));
    const sel = $("#setCurrency");
    if (sel) sel.value = key;
    closeCurrency();
    renderPrices();
    updateBuyModal();
  }

  function openCurrency() {
    $("#currencyBox").classList.add("open");
    $("#currencyBtn").setAttribute("aria-expanded", "true");
  }
  function closeCurrency() {
    $("#currencyBox").classList.remove("open");
    $("#currencyBtn").setAttribute("aria-expanded", "false");
  }
  function toggleCurrency() {
    $("#currencyBox").classList.contains("open") ? closeCurrency() : openCurrency();
  }

  /* ============================================================
     PRODUCT / LITE
     ============================================================ */
  function setProduct(product, syncTabs = true) {
    state.product = product;
    state.priceProduct = product;
    $$(".product").forEach(p => {
      const on = p.dataset.product === product;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", String(on));
    });
    $("#liteNote").classList.toggle("is-open", product === "lite");
    $("#featuresGrid").classList.toggle("is-lite", product === "lite");
    if (syncTabs) {
      $$(".price-tab").forEach(tab => tab.classList.toggle("is-active", tab.dataset.priceProduct === product));
    }
    renderPrices();
    updateBuyModal();
  }

  function setPriceProduct(product) {
    state.priceProduct = product;
    state.product = product;
    $$(".product").forEach(p => {
      const on = p.dataset.product === product;
      p.classList.toggle("is-active", on);
      p.setAttribute("aria-pressed", String(on));
    });
    $("#liteNote").classList.toggle("is-open", product === "lite");
    $("#featuresGrid").classList.toggle("is-lite", product === "lite");
    $$(".price-tab").forEach(tab => tab.classList.toggle("is-active", tab.dataset.priceProduct === product));
    renderPrices();
    updateBuyModal();
  }

  /* ============================================================
     BUY MODAL / PROMO
     ============================================================ */
  function buyTotals() {
    const plan = state.plan || PLANS[2];
    const base = state.priceProduct === "lite" ? Math.round(plan.rub * 0.7) : plan.rub;
    const pct = state.promo ? state.promo.pct : 0;
    const final = Math.max(1, Math.round(base * (100 - pct) / 100));
    return { plan, base, final, pct };
  }

  function renderPromo(error) {
    const status = $("#promoStatus");
    const reset = $("#promoReset");
    if (!status) return;
    if (error) {
      status.textContent = t("buy.promoBad");
      status.classList.add("is-error");
    } else if (state.promo) {
      status.textContent = t("buy.promoOk", { c: state.promo.code, p: state.promo.pct });
      status.classList.remove("is-error");
    } else {
      status.textContent = "";
      status.classList.remove("is-error");
    }
    if (reset) reset.hidden = !state.promo;
  }

  function updateBuyModal() {
    const { plan, base, final, pct } = buyTotals();
    const name = state.priceProduct === "lite" ? "Dash.xyz Lite" : "Dash.xyz PRO";
    const prod = $("#buyProduct");
    if (!prod) return;
    prod.textContent = name;
    $("#buyPlan").textContent = t(plan.key);
    $("#buyPrice").textContent = formatPrice(final);
    const old = $("#buyPriceOld");
    old.hidden = !pct;
    old.textContent = pct ? formatPrice(base) : "";
    $("#buyLite").style.display = state.priceProduct === "lite" ? "block" : "none";
    const toggle = $("#promoToggle");
    if (toggle) toggle.classList.toggle("has-promo", !!pct);
  }

  function togglePromo(force) {
    const form = $("#promoForm");
    const hint = $("#promoHint");
    const toggle = $("#promoToggle");
    if (!form || !toggle) return;
    const open = typeof force === "boolean" ? force : form.hidden;
    form.hidden = !open;
    hint.hidden = !open;
    toggle.setAttribute("aria-expanded", String(open));
    if (open) $("#promoInput").focus();
  }

  function applyPromo(e) {
    e.preventDefault();
    const code = $("#promoInput").value.trim().toUpperCase();
    if (!code) { clearPromo(); return; }
    const pct = PROMOS[code];
    if (!pct) {
      state.promo = null;
      renderPromo(true);
      updateBuyModal();
      return;
    }
    state.promo = { code, pct };
    $("#promoInput").value = code;
    renderPromo();
    updateBuyModal();
    showToast(t("buy.promoOk", { c: code, p: pct }));
  }

  function clearPromo() {
    state.promo = null;
    const input = $("#promoInput");
    if (input) input.value = "";
    renderPromo();
    updateBuyModal();
  }

  function openBuy(plan) {
    if (plan) state.plan = plan;
    if (!state.account) {
      state.pendingBuy = true;
      showToast(t("toast.needReg"));
      openModal("registerModal");
      return;
    }
    updateBuyModal();
    renderPromo();
    openModal("buyModal");
  }

  /* ============================================================
     AUTH (local demo)
     ============================================================ */
  function saveAccount(acc) {
    state.account = acc;
    try { save(LS.acc, JSON.stringify(acc)); } catch { /* ignore */ }
    renderAuth();
  }

  function makeHwid() {
    return `DASH-${Math.random().toString(36).slice(2, 11).toUpperCase()}`;
  }

  function renderAuth() {
    const acc = state.account;
    // Миграция старых аккаунтов: добавляем hwid/createdAt, если их нет
    if (acc && (!acc.hwid || !acc.createdAt)) {
      if (!acc.hwid) acc.hwid = makeHwid();
      if (!acc.createdAt) acc.createdAt = Date.now();
      try { save(LS.acc, JSON.stringify(acc)); } catch { /* ignore */ }
    }
    const settings = { patchAlerts: true, hideMail: false, ...(acc && acc.settings || {}) };
    const regBtn = $("#registerBtn");
    const loginBtn = $("#loginBtn");
    if (regBtn) regBtn.style.display = acc ? "none" : "";
    if (loginBtn) loginBtn.textContent = acc ? acc.name : t("nav.login");
    $("#accName").textContent = acc ? acc.name : (state.lang === "ru" ? "Гость" : "Guest");
    $("#accMail").textContent = acc
      ? (settings.hideMail ? "••••••••" : (acc.mail || "demo@dash.local"))
      : (state.lang === "ru" ? "не авторизован" : "not signed in");
    $("#accInitial").textContent = acc ? acc.name.charAt(0).toUpperCase() : "?";
    $("#accStatus").textContent = acc ? "●" : "✕";
    $("#accStatus").classList.toggle("on", !!acc);
    // Support status: based on subscription product - PRO has 24/7, Lite has no support
    const sub = acc ? getSub() : null;
    const supportActive = !!(acc && sub && sub.active && sub.product !== "lite");
    const supportEl = $("#accSupport");
    if (supportEl) {
      const supportText = !acc ? "—"
        : supportActive ? t("dash.supportSub")
        : (sub && sub.active) ? t("lite.3")
        : t("dash.supportNone");
      supportEl.textContent = supportText;
      supportEl.classList.toggle("on", supportActive);
    }
    $("#accSub").textContent = sub && sub.active ? (sub.product === "lite" ? "LITE" : "PRO") : "—";
    $("#accSub").classList.toggle("on", !!(sub && sub.active));
    const accessEl = $("#accAccess");
    if (accessEl) {
      accessEl.textContent = !acc ? "—"
        : sub && sub.active ? (sub.product === "lite" ? "LITE" : "PRO")
        : sub ? t("sub.expired") : "—";
      accessEl.classList.toggle("is-on", !!(sub && sub.active));
    }
    // HWID
    const hwidEl = $("#accHwid");
    if (hwidEl) hwidEl.textContent = acc && acc.hwid ? acc.hwid : "—";
    // Registration date
    const regEl = $("#accReg");
    if (regEl) regEl.textContent = acc && acc.createdAt ? fmtDate(acc.createdAt) : "—";
    const avatar = $("#accAvatar");
    if (avatar) {
      const oldImg = avatar.querySelector("img");
      if (oldImg) oldImg.remove();
      if (acc && acc.avatar) {
        const img = document.createElement("img");
        img.src = acc.avatar;
        img.alt = acc.name;
        avatar.prepend(img);
        $("#accInitial").style.display = "none";
      } else {
        $("#accInitial").style.display = "";
      }
    }
    $("#accLogin").style.display = acc ? "none" : "";
    $("#accLogout").style.display = acc ? "" : "none";
    renderSettings();
    if (state.accView === "subs") renderSubs();
  }

  /* ============================================================
     ACCOUNT VIEWS / SETTINGS / SUBSCRIPTIONS
     ============================================================ */
  const DRAWER_TITLES = { main: "acc.title", settings: "acc.settings", subs: "acc.subs" };

  const fmtDate = ts => new Date(ts).toLocaleDateString(
    state.lang === "ru" ? "ru-RU" : "en-US",
    { day: "2-digit", month: "short", year: "numeric" }
  );

  function getSub() {
    const s = state.account && state.account.sub;
    if (!s) return null;
    const now = Date.now();
    const forever = !s.expiresAt;
    const active = forever || s.expiresAt > now;
    const total = !forever && s.startedAt ? Math.max(1, s.expiresAt - s.startedAt) : 0;
    const left = forever ? 0 : Math.max(0, s.expiresAt - now);
    return {
      ...s,
      forever,
      active,
      planKey: s.planKey || "plan.30d",
      daysLeft: forever ? null : Math.max(0, Math.ceil(left / 86400000)),
      pct: forever ? 100 : Math.min(100, Math.max(0, Math.round(left / total * 100)))
    };
  }

  function showAccView(name) {
    const view = DRAWER_TITLES[name] ? name : "main";
    state.accView = view;
    $$(".acc-view").forEach(v => { v.hidden = v.dataset.accView !== view; });
    const title = $("#drawerTitle");
    if (title) title.textContent = t(DRAWER_TITLES[view]);
    const body = $(".drawer-body");
    if (body) body.scrollTop = 0;
    if (view === "settings") renderSettings();
    if (view === "subs") renderSubs();
  }

  function renderSettings() {
    const settings = { patchAlerts: true, hideMail: false, ...(state.account && state.account.settings || {}) };
    $$(".switch[data-setting]").forEach(btn => {
      const on = !!settings[btn.dataset.setting];
      btn.classList.toggle("is-on", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    const sel = $("#setCurrency");
    if (sel) sel.value = state.cur;
  }

  function toggleSetting(key) {
    if (!state.account) { showToast(t("toast.loginFirst")); return; }
    const settings = { patchAlerts: true, hideMail: false, ...(state.account.settings || {}) };
    settings[key] = !settings[key];
    saveAccount({ ...state.account, settings });
    showToast(t("set.saved"));
  }

  function renderSubs() {
    const card = $("#subCard");
    if (!card) return;
    const sub = getSub();
    const extend = $("#subExtend");
    if (!sub) {
      card.innerHTML = `
        <div class="sub-empty">
          <b>${t("sub.none")}</b>
          <span>${t("sub.noneSub")}</span>
        </div>`;
      if (extend) extend.hidden = true;
    } else {
      const product = sub.product === "lite" ? "LITE" : "PRO";
      const plan = t(sub.planKey);
      const stateTxt = sub.active ? t("sub.active") : t("sub.expired");
      const meta = [];
      if (sub.startedAt) meta.push(t("sub.activated", { d: fmtDate(sub.startedAt) }));
      if (!sub.forever) meta.push(t("sub.expires", { d: fmtDate(sub.expiresAt) }));
      const leftTxt = sub.forever ? t("sub.forever") : t("sub.left", { n: sub.daysLeft });
      card.innerHTML = `
        <div class="sub-card ${sub.active ? "is-active" : "is-off"}">
          <div class="sub-top">
            <span class="sub-badge">${product}</span>
            <span class="sub-state${sub.active ? "" : " off"}">${stateTxt}</span>
          </div>
          <div class="sub-plan">${plan}</div>
          <div class="sub-meta">${meta.join(" · ")}</div>
          <div class="sub-bar"><i style="width:${sub.pct}%"></i></div>
          <div class="sub-left">${leftTxt}</div>
        </div>`;
      if (extend) extend.hidden = false;
    }
    const list = $("#subHistory");
    if (list) {
      const rows = (state.account && state.account.subHistory) || [];
      list.innerHTML = rows.length
        ? rows.map(r => `<li><span>${r.product === "lite" ? "LITE" : "PRO"} · ${t(r.planKey)}</span><span>${fmtDate(r.at)}</span></li>`).join("")
        : `<li class="empty">${t("sub.emptyHistory")}</li>`;
    }
  }

  function activateKey(e) {
    e.preventDefault();
    if (!state.account) { showToast(t("toast.loginFirst")); return; }
    const raw = $("#keyInput").value.trim().toUpperCase().replace(/\s+/g, "");
    const days = KEYS[raw];
    if (days === undefined) { showToast(t("sub.keyBad")); return; }
    const now = Date.now();
    const prev = getSub();
    const base = prev && prev.active && prev.expiresAt ? prev.expiresAt : now;
    const forever = days === 0;
    const planKey = days === 0 ? "plan.forever"
      : days === 1 ? "plan.1d"
      : days === 7 ? "plan.7d"
      : days === 30 ? "plan.30d" : "plan.90d";
    const sub = {
      product: state.product,
      planKey,
      startedAt: prev && prev.startedAt ? prev.startedAt : now,
      expiresAt: forever ? null : base + days * 86400000
    };
    saveAccount({
      ...state.account,
      sub,
      subHistory: [{ at: now, product: sub.product, planKey }, ...(state.account.subHistory || [])].slice(0, 12)
    });
    $("#keyInput").value = "";
    renderSubs();
    showToast(t("sub.keyOk", { p: t(planKey) }));
  }

  function choosePlan() {
    closeDrawer();
    const target = document.getElementById("pricing");
    if (target) target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
  }

  function handleRegister(e) {
    e.preventDefault();
    const name = $("#regUser").value.trim();
    const pass = $("#regPass").value;
    if (name.length < 2) { showToast(t("toast.nick")); return; }
    if (pass.length < 6) { showToast(t("toast.pass")); return; }
    const existing = state.account && state.account.name === name ? state.account : null;
    saveAccount({
      name,
      mail: `${name.toLowerCase().replace(/\s+/g, ".")}@dash.local`,
      avatar: existing ? existing.avatar : null,
      settings: existing ? existing.settings : { patchAlerts: true, hideMail: false },
      sub: existing ? existing.sub : null,
      subHistory: existing ? existing.subHistory : [],
      createdAt: existing ? existing.createdAt : Date.now(),
      hwid: existing && existing.hwid ? existing.hwid : makeHwid()
    });
    closeModal("registerModal");
    $("#registerForm").reset();
    showToast(t("toast.welcome", { n: name }));
    if (state.pendingBuy) {
      state.pendingBuy = false;
      setTimeout(() => openBuy(), 350);
    } else {
      openDrawer();
    }
  }

  function logout() {
    state.account = null;
    try { localStorage.removeItem(LS.acc); } catch { /* ignore */ }
    renderAuth();
    closeDrawer();
    showToast(t("toast.logout"));
  }

  function handleAvatar(file) {
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const side = Math.min(img.width, img.height);
        ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
        let url = canvas.toDataURL("image/jpeg", 0.82);
        if (state.account) {
          saveAccount({ ...state.account, avatar: url });
          showToast(t("toast.avatar"));
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  /* ============================================================
     DRAWER / MODALS
     ============================================================ */
  function openDrawer() {
    showAccView("main");
    $("#accountDrawer").classList.add("is-open");
    $("#accountDrawer").setAttribute("aria-hidden", "false");
  }
  function closeDrawer() {
    $("#accountDrawer").classList.remove("is-open");
    $("#accountDrawer").setAttribute("aria-hidden", "true");
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    $$(".modal.is-open").forEach(m => m.classList.remove("is-open"));
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
  }
  function closeModal(id) {
    const modal = id ? document.getElementById(id) : $(".modal.is-open");
    if (modal) modal.classList.remove("is-open");
    if (!$(".modal.is-open")) document.body.style.overflow = "";
  }

  function openPayDetails(key) {
    const target = PAY_TARGETS[key];
    if (!target) return;
    state.payTarget = key;
    $("#pdIcon").textContent = target.icon;
    $("#pdTitle").textContent = t(target.title);
    $("#pdSub").textContent = t(target.sub);
    $("#pdLabel").textContent = t(target.label);
    $("#pdValue").textContent = target.value;
    $("#payDetailsModal").classList.add("is-open");
    document.body.style.overflow = "hidden";
  }

  function copyRequisite() {
    const target = PAY_TARGETS[state.payTarget];
    if (!target) return;
    copyText(target.value, t("toast.requisite"));
  }

  /* ============================================================
     TOAST / COPY
     ============================================================ */
  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    $("#toastText").textContent = message;
    toast.classList.add("is-open");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-open"), 2800);
  }

  async function copyText(text, message) {
    let ok = false;
    try {
      ok = await Promise.race([
        navigator.clipboard.writeText(text).then(() => true),
        new Promise(resolve => setTimeout(() => resolve(false), 600))
      ]);
    } catch { ok = false; }
    if (!ok) {
      try {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        ok = document.execCommand("copy");
        ta.remove();
      } catch { ok = false; }
    }
    showToast(ok ? (message || t("toast.copied", { v: text })) : t("toast.copyFail"));
  }

  /* ============================================================
     FAQ
     ============================================================ */
  function initFaq() {
    $$(".faq-item").forEach(item => {
      const q = item.querySelector(".faq-q");
      const a = item.querySelector(".faq-a");
      q.addEventListener("click", () => {
        const isOpen = item.classList.contains("is-open");
        $$(".faq-item.is-open").forEach(other => {
          other.classList.remove("is-open");
          other.querySelector(".faq-a").style.maxHeight = "";
        });
        if (!isOpen) {
          item.classList.add("is-open");
          a.style.maxHeight = a.scrollHeight + "px";
        }
      });
    });
  }

  /* ============================================================
     MARQUEE
     ============================================================ */
  function initMarquee() {
    const track = $("#marqueeTrack");
    if (!track) return;
    const items = ["DEV 196", "DEV 217", "DEV 308", "DEV 240", "DEV 246", "DEV 247",
      "DEV 248", "DEV 261", "DEV 265", "DEV 266", "DEV 276", "DEV 285",
      "DEV 286", "DEV 300", "SnowRust"];
    const chips = items.map(x => `<span class="m-chip">${x}</span>`).join("");
    track.innerHTML = chips + chips;
  }

  /* ============================================================
     OBSERVERS / COUNTERS
     ============================================================ */
  function initReveal() {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      $$(".reveal").forEach(el => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px" });
    $$(".reveal").forEach(el => io.observe(el));
  }

  function initCounters() {
    if (!("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        io.unobserve(el);
        const target = Number(el.dataset.count) || 0;
        if (reducedMotion) return;
        const suffix = el.querySelector("b") ? "+" : "";
        const duration = 1100;
        const start = performance.now();
        const step = now => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.innerHTML = `${Math.round(target * eased)}${suffix ? `<b>${suffix}</b>` : ""}`;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: .5 });
    $$("[data-count]").forEach(el => io.observe(el));
  }

  /* ============================================================
     INTERACTIVE SOFTWARE MENU (hero demo)
     ============================================================ */
  function setGuiStatus(text) {
    const el = $("#guiStatus");
    if (el) el.textContent = text;
  }

  function hexToRgb(hex) {
    const h = hex.replace("#", "");
    const full = h.length === 3 ? h.split("").map(c => c + c).join("") : h;
    return [parseInt(full.slice(0, 2), 16), parseInt(full.slice(2, 4), 16), parseInt(full.slice(4, 6), 16)];
  }

  function mixWithWhite(hex, amount) {
    return hexToRgb(hex).map(c => Math.round(c + (255 - c) * amount)).join(", ");
  }

  function applyAccent(hex, silent) {
    const rgb = hexToRgb(hex).join(", ");
    const root = document.documentElement.style;
    root.setProperty("--accent", hex);
    root.setProperty("--accent-rgb", rgb);
    root.setProperty("--accent-2", `rgb(${mixWithWhite(hex, .35)})`);
    root.setProperty("--accent-2-rgb", mixWithWhite(hex, .35));
    root.setProperty("--accent-soft", `rgba(${rgb}, .13)`);
    root.setProperty("--accent-glow", `rgba(${rgb}, .35)`);
    $$(".gui-preset").forEach(p => p.classList.toggle("is-active", p.dataset.guiAccent === hex));
    if (!silent) setGuiStatus(`[theme] accent ${hex}`);
  }

  function initGui() {
    const gui = $("#gui");
    if (!gui) return;

    $$(".gui-tab", gui).forEach(tab => {
      tab.addEventListener("click", () => {
        $$(".gui-tab", gui).forEach(t => {
          const on = t === tab;
          t.classList.toggle("is-active", on);
          t.setAttribute("aria-selected", String(on));
        });
        $$(".gui-pane", gui).forEach(p => p.classList.toggle("is-active", p.dataset.guiPane === tab.dataset.guiTab));
        setGuiStatus(`[${tab.dataset.guiTab}] ready`);
      });
    });

    $$(".gui-toggle", gui).forEach(btn => {
      btn.addEventListener("click", () => {
        const on = btn.classList.toggle("is-on");
        btn.setAttribute("aria-pressed", String(on));
        setGuiStatus(`${btn.dataset.guiToggle}: ${on ? "enabled" : "disabled"}`);
      });
    });

    const keys = ["M5", "M4", "M3", "F", "V", "C", "Z", "None"];
    $$("[data-gui-bind]", gui).forEach(btn => {
      btn.addEventListener("click", () => {
        const current = btn.dataset.guiBind;
        const next = keys[(keys.indexOf(current) + 1) % keys.length];
        btn.dataset.guiBind = next;
        btn.textContent = `[${next}]`;
        setGuiStatus(`[bind] ${next}`);
      });
    });

    $$("[data-gui-slider]", gui).forEach(input => {
      const unit = input.dataset.unit || "";
      const out = input.closest(".gui-slider").querySelector("b");
      const sync = () => {
        const min = Number(input.min);
        const max = Number(input.max);
        const value = Number(input.value);
        const pct = ((value - min) / (max - min)) * 100;
        input.style.setProperty("--p", `${pct}%`);
        out.textContent = `${value}${unit}`;
      };
      sync();
      input.addEventListener("input", () => {
        sync();
        setGuiStatus(`${input.dataset.guiSlider}: ${input.value}${unit}`);
      });
    });

    $$("[data-gui-select]", gui).forEach(select => {
      select.addEventListener("change", () => setGuiStatus(`${select.dataset.guiSelect}: ${select.value}`));
    });

    $$(".gui-preset", gui).forEach(preset => {
      preset.addEventListener("click", () => applyAccent(preset.dataset.guiAccent));
    });

    $$("[data-gui-action]", gui).forEach(btn => {
      btn.addEventListener("click", () => setGuiStatus(`[config] ${btn.dataset.guiAction.toLowerCase()}`));
    });

    const exec = $("#guiExec");
    const lua = $("#guiLua");
    if (exec && lua) {
      exec.addEventListener("click", () => {
        const lines = lua.value.split("\n").filter(line => line.trim()).length;
        setGuiStatus(`[lua] script executed · ${lines} lines`);
      });
    }

    // window controls: close / open the demo app like a desktop window
    const stage = $("#guiStage");
    const launcher = $("#guiLauncher");
    const closeBtn = $("#guiClose");
    if (!stage) return;
    let winTimer = null;

    const setOpen = open => {
      clearTimeout(winTimer);
      stage.classList.remove("is-closing");
      stage.classList.toggle("is-closed", !open);
      stage.classList.toggle("is-opening", open);
      gui.setAttribute("aria-hidden", String(!open));
      if (launcher) launcher.setAttribute("aria-expanded", String(open));
      if (open) {
        setGuiStatus("[ready] menu opened");
        winTimer = setTimeout(() => stage.classList.remove("is-opening"), 340);
      }
    };

    const closeGui = () => {
      if (stage.classList.contains("is-closed") || stage.classList.contains("is-closing")) return;
      clearTimeout(winTimer);
      stage.classList.remove("is-opening");
      gui.setAttribute("aria-hidden", "true");
      setGuiStatus("[window] closed");
      stage.classList.add("is-closing");
      winTimer = setTimeout(() => {
        stage.classList.remove("is-closing");
        stage.classList.add("is-closed");
        if (launcher) {
          launcher.setAttribute("aria-expanded", "false");
          launcher.focus({ preventScroll: true });
        }
      }, 260);
    };

    const openGui = () => {
      if (!stage.classList.contains("is-closed") && !stage.classList.contains("is-closing")) return;
      setOpen(true);
      const firstTab = $(".gui-tab", gui);
      if (firstTab) firstTab.focus({ preventScroll: true });
    };

    if (closeBtn) closeBtn.addEventListener("click", closeGui);
    if (launcher) launcher.addEventListener("click", openGui);
    document.addEventListener("keydown", e => {
      if (e.key !== "Insert" && e.key !== "Ins") return;
      const el = document.activeElement;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.tagName === "SELECT" || el.isContentEditable)) return;
      e.preventDefault();
      if (stage.classList.contains("is-closed") || stage.classList.contains("is-closing")) openGui();
      else closeGui();
    });
  }

  /* ============================================================
     STARS CANVAS
     ============================================================ */
  function initStars() {
    const canvas = $("#stars-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];
    let w = 0, h = 0, dpr = Math.min(devicePixelRatio || 1, 2);
    let raf = null;

    const make = () => {
      const count = Math.min(140, Math.floor(w / 12));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.5 + .35,
        a: Math.random() * .55 + .15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * .012 + .003,
        drift: Math.random() * .06 + .015
      }));
    };
    const resize = () => {
      w = innerWidth;
      h = innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      make();
    };
    const draw = time => {
      ctx.clearRect(0, 0, w, h);
      const tm = time * .001;
      stars.forEach(s => {
        const tw = .55 + .45 * Math.sin(tm * 1.6 + s.phase);
        ctx.beginPath();
        ctx.fillStyle = `rgba(${140 + Math.floor(s.r * 30)}, ${160 + Math.floor(s.r * 28)}, 255, ${(s.a * tw).toFixed(3)})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
        s.y += s.drift;
        if (s.y > h + 4) { s.y = -4; s.x = Math.random() * w; }
      });
      raf = requestAnimationFrame(draw);
    };
    resize();
    addEventListener("resize", resize);
    if (!reducedMotion) raf = requestAnimationFrame(draw);
    else {
      ctx.clearRect(0, 0, w, h);
      stars.forEach(s => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(160, 175, 255, ${s.a})`;
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
    }
    document.addEventListener("visibilitychange", () => {
      if (reducedMotion) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else raf = requestAnimationFrame(draw);
    });
  }

  function initCursor() {
    if (!fineHover || reducedMotion) return;
    const glow = $("#cursorGlow");
    let x = 0, y = 0, cx = 0, cy = 0;
    addEventListener("mousemove", e => {
      x = e.clientX; y = e.clientY;
      glow.style.opacity = "1";
    });
    const loop = () => {
      cx += (x - cx) * .12;
      cy += (y - cy) * .12;
      glow.style.transform = `translate(${cx - 280}px, ${cy - 280}px)`;
      requestAnimationFrame(loop);
    };
    loop();
  }

  /* ============================================================
     HEADER / SCROLL
     ============================================================ */
  function initScroll() {
    const head = $("#siteHead");
    const toTop = $("#toTop");
    const onScroll = () => {
      head.classList.toggle("is-stuck", scrollY > 8);
      toTop.classList.toggle("is-on", scrollY > 620);
    };
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
  }

  /* ============================================================
     EVENTS
     ============================================================ */
  function bindEvents() {
    // language
    $$(".lang button").forEach(btn => btn.addEventListener("click", () => setLang(btn.dataset.lang)));

    // currency
    $("#currencyBtn").addEventListener("click", e => { e.stopPropagation(); toggleCurrency(); });
    $$(".currency-item").forEach(item => item.addEventListener("click", () => setCurrency(item.dataset.cur)));
    document.addEventListener("click", e => {
      if (!e.target.closest("#currencyBox")) closeCurrency();
    });

    // burger
    const burger = $("#burger");
    const nav = $("#mainNav");
    burger.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });
    $$(".nav-link").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
    }));

    // products
    $$(".product").forEach(p => p.addEventListener("click", () => setProduct(p.dataset.product)));
    $$(".price-tab").forEach(tab => tab.addEventListener("click", () => setPriceProduct(tab.dataset.priceProduct)));

    // delegated actions
    document.addEventListener("click", e => {
      const navAction = e.target.closest(".nav-mobile");
      if (navAction) {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }

      const buy = e.target.closest("[data-buy]");
      if (buy) { e.preventDefault(); openBuy(); return; }

      const loginReq = e.target.closest("[data-login]");
      if (loginReq) {
        if (state.account) openDrawer();
        else { showToast(t("toast.loginFirst")); openModal("registerModal"); }
        return;
      }

      const accViewBtn = e.target.closest("[data-acc-view-btn]");
      if (accViewBtn) { showAccView(accViewBtn.dataset.accViewBtn); return; }

      const accBack = e.target.closest("[data-acc-back]");
      if (accBack) { showAccView("main"); return; }

      const payDetails = e.target.closest("[data-pay-details]");
      if (payDetails) { openPayDetails(payDetails.dataset.payDetails); return; }

      const copyReq = e.target.closest("[data-copy-requisite]");
      if (copyReq) { e.preventDefault(); copyRequisite(); return; }

      const planBtn = e.target.closest("[data-plan]");
      if (planBtn) {
        const plan = PLANS.find(p => p.key === planBtn.dataset.plan) || PLANS[2];
        openBuy(plan);
        return;
      }

      const openBtn = e.target.closest("[data-open]");
      if (openBtn) {
        e.preventDefault();
        openModal(openBtn.dataset.open === "crypto" ? "cryptoModal"
          : openBtn.dataset.open === "terms" ? "termsModal" : openBtn.dataset.open);
        return;
      }

      const closeBtn = e.target.closest("[data-close]");
      if (closeBtn) {
        e.preventDefault();
        closeModal(closeBtn.dataset.close);
        return;
      }

      const copyBtn = e.target.closest("[data-copy]");
      if (copyBtn) {
        e.preventDefault();
        const pay = copyBtn.hasAttribute("data-pay");
        const toastKey = copyBtn.dataset.copyToast;
        const msg = toastKey && t(toastKey)
          ? t(toastKey)
          : (pay ? t("toast.copiedPay") : t("toast.copied", { v: copyBtn.dataset.copy }));
        copyText(copyBtn.dataset.copy, msg);
        return;
      }

      const modal = e.target.closest(".modal");
      if (modal && e.target === modal) closeModal(modal.id);
    });

    // HWID (bind once)
    const hwidCopy = $("#hwidCopy");
    if (hwidCopy) {
      hwidCopy.addEventListener("click", () => {
        const hwidEl = $("#accHwid");
        if (!hwidEl) return;
        copyText(hwidEl.textContent, t("toast.copied", { v: t("dash.hwid") }));
      });
    }
    const hwidReset = $("#hwidReset");
    if (hwidReset) {
      hwidReset.addEventListener("click", () => {
        if (!state.account) { showToast(t("toast.loginFirst")); return; }
        saveAccount({ ...state.account, hwid: makeHwid() });
        showToast(t("dash.hwidReset"));
      });
    }

    // modal backdrop / esc
    document.addEventListener("keydown", e => {
      if (e.key !== "Escape") return;
      closeCurrency();
      nav.classList.remove("is-open");
      burger.setAttribute("aria-expanded", "false");
      const modals = $$(".modal.is-open");
      if (modals.length) { closeModal(modals[modals.length - 1].id); return; }
      if ($("#accountDrawer").classList.contains("is-open")) closeDrawer();
    });

    // auth
    $("#registerBtn").addEventListener("click", () => openModal("registerModal"));
    $("#loginBtn").addEventListener("click", () => {
      if (state.account) openDrawer();
      else { showToast(t("toast.loginFirst")); openModal("registerModal"); }
    });
    $("#registerForm").addEventListener("submit", handleRegister);
    $("#accLogin").addEventListener("click", () => { closeDrawer(); openModal("registerModal"); });
    $("#accLogout").addEventListener("click", logout);
    $("#drawerClose").addEventListener("click", closeDrawer);
    $("#accAvatar").addEventListener("click", () => $("#avatarInput").click());
    $("#avatarInput").addEventListener("change", e => {
      handleAvatar(e.target.files[0]);
      e.target.value = "";
    });

    // account settings / subscriptions
    $("#setAvatarBtn").addEventListener("click", () => $("#avatarInput").click());
    $("#setCurrency").addEventListener("change", e => setCurrency(e.target.value));
    $$(".switch[data-setting]").forEach(btn => btn.addEventListener("click", () => toggleSetting(btn.dataset.setting)));
    $("#subChoose").addEventListener("click", choosePlan);
    $("#subExtend").addEventListener("click", () => {
      const s = getSub();
      const plan = s ? PLANS.find(p => p.key === s.planKey) : null;
      if (s && s.product) setPriceProduct(s.product);
      closeDrawer();
      openBuy(plan || undefined);
    });
    $("#keyForm").addEventListener("submit", activateKey);

    // promo
    $("#promoToggle").addEventListener("click", () => togglePromo());
    $("#promoForm").addEventListener("submit", applyPromo);
    $("#promoReset").addEventListener("click", clearPromo);

    // drawer outside click
    document.addEventListener("click", e => {
      if (!$("#accountDrawer").classList.contains("is-open")) return;
      if (e.target.closest("#accountDrawer") || e.target.closest("#loginBtn") || e.target.closest("#accLogin")) return;
      closeDrawer();
    });

    // faq
    initFaq();
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    const cur = CURRENCIES[state.cur];
    $("#curFlag").textContent = cur.flag;
    $("#curCode").textContent = cur.code;
    $$(".currency-item").forEach(item => item.classList.toggle("is-current", item.dataset.cur === state.cur));

    setProduct(state.product, true);
    applyI18n();
    renderAuth();
    initMarquee();
    initReveal();
    initCounters();
    initGui();
    initStars();
    initCursor();
    initScroll();
    bindEvents();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
