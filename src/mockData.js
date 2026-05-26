// Початкові тестові дані для додатку

export const initialCategories = [
  {
    id: "editors",
    name: "Редактори коду та IDE",
    description: "Порівняння інструментів для написання коду та розробки програмного забезпечення."
  },
  {
    id: "readers",
    name: "Книжкові рідери (Е-читалки)",
    description: "Програми та сервіси для читання електронних книг на різних пристроях."
  },
  {
    id: "cloud",
    name: "Хмарні файлові сховища",
    description: "Сервіси для збереження файлів у хмарі та спільної роботи."
  }
];

export const initialFeatures = [
  // Редактори коду
  {
    id: "editing",
    categoryId: "editors",
    name: "Робота з кодом та текстом",
    description: "Базовий функціонал для редагування текстових файлів та коду.",
    parentId: null 
  },
  {
    id: "syntax",
    categoryId: "editors",
    name: "Підсвітка синтаксису",
    description: "Розпізнавання та розфарбовування ключових слів різних мов програмування.",
    parentId: "editing" 
  },
  {
    id: "autocomplete",
    categoryId: "editors",
    name: "Автодоповнення коду",
    description: "Підказки під час введення коду для прискорення розробки.",
    parentId: "editing"
  },
  {
    id: "basic_auto",
    categoryId: "editors",
    name: "Базовий IntelliSense",
    description: "Автодоповнення на основі аналізу локальних файлів проекту.",
    parentId: "autocomplete" 
  },
  {
    id: "ai_auto",
    categoryId: "editors",
    name: "ШІ-помічник (AI Copilot)",
    description: "Генерація коду та підказки цілих рядків за допомогою нейромереж.",
    parentId: "autocomplete"
  },
  {
    id: "vcs",
    categoryId: "editors",
    name: "Інтеграція та термінал",
    description: "Зв'язок із системами контролю версій та командним рядком.",
    parentId: null
  },
  {
    id: "git",
    categoryId: "editors",
    name: "Клієнт Git",
    description: "Можливість робити комміти, пуші та переглядати diff безпосередньо в редакторі.",
    parentId: "vcs"
  },
  {
    id: "terminal",
    categoryId: "editors",
    name: "Вбудований термінал",
    description: "Запуск командних оболонок (bash, powershell) прямо всередині вікна програми.",
    parentId: "vcs"
  },
  {
    id: "performance",
    categoryId: "editors",
    name: "Продуктивність та ресурси",
    description: "Швидкість роботи та вимоги до апаратного забезпечення комп'ютера.",
    parentId: null
  },
  {
    id: "startup",
    categoryId: "editors",
    name: "Швидкість запуску",
    description: "Час від кліку по іконці до повної готовності редактора до роботи.",
    parentId: "performance"
  },
  {
    id: "memory",
    categoryId: "editors",
    name: "Споживання оперативної пам'яті",
    description: "Кількість RAM, необхідна для стабільної роботи з середнім проектом (більше оцінка - менше споживання).",
    parentId: "performance"
  },

  // Книжкові рідери
  {
    id: "formats",
    categoryId: "readers",
    name: "Підтримка форматів",
    description: "Які типи файлів вміє відкривати додаток.",
    parentId: null
  },
  {
    id: "epub",
    categoryId: "readers",
    name: "Підтримка EPUB / FB2",
    description: "Відображення стандартних адаптивних книжкових форматів.",
    parentId: "formats"
  },
  {
    id: "pdf_djvu",
    categoryId: "readers",
    name: "Робота з важкими PDF / DJVU",
    description: "Рендеринг фіксованих сторінок та сканованих документів.",
    parentId: "formats"
  },
  {
    id: "library",
    categoryId: "readers",
    name: "Керування бібліотекою",
    description: "Сортування, пошук та каталогізація книг.",
    parentId: null
  },
  {
    id: "metadata",
    categoryId: "readers",
    name: "Редагування метаданих про книгу",
    description: "Можливість вручну вказати автора, назву, рік видання та серію.",
    parentId: "library"
  },
  {
    id: "tag_import",
    categoryId: "readers",
    name: "Імпорт тегів з онлайн сервісів",
    description: "Автоматичне скачування обкладинок та описів книг з Google Books чи Goodreads.",
    parentId: "metadata"
  },
  {
    id: "reading_ui",
    categoryId: "readers",
    name: "Інтерфейс та налаштування читання",
    description: "Комфорт під час безпосереднього читання тексту.",
    parentId: null
  },
  {
    id: "dark_mode",
    categoryId: "readers",
    name: "Нічний режим / Теми",
    description: "Наявність темної теми, сепії та регулювання яскравості для захисту очей.",
    parentId: "reading_ui"
  },
  {
    id: "sync",
    categoryId: "readers",
    name: "Синхронізація прогресу",
    description: "Збереження поточної сторінки та цитат між телефоном та комп'ютером.",
    parentId: "reading_ui"
  },

  // Хмарні сховища
  {
    id: "syncing",
    categoryId: "cloud",
    name: "Синхронізація та завантаження",
    description: "Надійність передачі файлів на сервер та локальний комп'ютер.",
    parentId: null
  },
  {
    id: "folder_sync",
    categoryId: "cloud",
    name: "Синхронізація папок у реальному часі",
    description: "Автоматичне виявлення змін у файловій системі та оновлення у хмарі.",
    parentId: "syncing"
  },
  {
    id: "versioning",
    categoryId: "cloud",
    name: "Версійність файлів",
    description: "Можливість відкотитися до попередньої версії файлу в разі помилки.",
    parentId: "syncing"
  },
  {
    id: "collaboration",
    categoryId: "cloud",
    name: "Спільна робота",
    description: "Інструменти для взаємодії з іншими користувачами.",
    parentId: null
  },
  {
    id: "share_links",
    categoryId: "cloud",
    name: "Спільні посилання та права доступу",
    description: "Створення лінків для скачування, налаштування паролів та терміну дії.",
    parentId: "collaboration"
  },
  {
    id: "realtime_edit",
    categoryId: "cloud",
    name: "Одночасне онлайн-редагування",
    description: "Спільне редагування документів (доків, таблиць) кількома людьми одночасно.",
    parentId: "collaboration"
  },
  {
    id: "security",
    categoryId: "cloud",
    name: "Безпека та конфіденційність",
    description: "Захист даних від несанкціонованого доступу.",
    parentId: null
  },
  {
    id: "mfa",
    categoryId: "cloud",
    name: "Двофакторна автентифікація (2FA)",
    description: "Захист входу в аккаунт за допомогою СМС чи кодів з додатків.",
    parentId: "security"
  },
  {
    id: "e2ee",
    categoryId: "cloud",
    name: "Наскрізне шифрування (E2EE)",
    description: "Шифрування файлів на пристрої клієнта перед відправкою, щоб навіть провайдер не міг їх прочитати.",
    parentId: "security"
  }
];

export const initialProducts = [
  // Редактори коду
  {
    id: "vscode",
    categoryId: "editors",
    name: "VS Code",
    description: "Популярний легковажний редактор від Microsoft з величезною екосистемою плагінів."
  },
  {
    id: "webstorm",
    categoryId: "editors",
    name: "WebStorm",
    description: "Професійна комерційна IDE від JetBrains, заточена під JavaScript/TypeScript розробку."
  },
  {
    id: "sublime",
    categoryId: "editors",
    name: "Sublime Text",
    description: "Надшвидкий та компактний текстовий редактор, написаний на C++."
  },

  // Книжкові рідери
  {
    id: "calibre",
    categoryId: "readers",
    name: "Calibre",
    description: "Потужний безкоштовний менеджер бібліотеки для ПК з вбудованим рідером та конвертером."
  },
  {
    id: "fbreader",
    categoryId: "readers",
    name: "FBReader",
    description: "Простий кросплатформний рідер для мобільних пристроїв та комп'ютерів."
  },
  {
    id: "kindle",
    categoryId: "readers",
    name: "Amazon Kindle App",
    description: "Офіційний мобільний та десктопний додаток від Amazon для читання придбаних книг."
  },

  // Хмарні сховища
  {
    id: "gdrive",
    categoryId: "cloud",
    name: "Google Drive",
    description: "Хмара від Google, тісно інтегрована з офісним пакетом Google Docs."
  },
  {
    id: "dropbox",
    categoryId: "cloud",
    name: "Dropbox",
    description: "Один з перших сервісів хмарної синхронізації з високою швидкістю та версійністю."
  },
  {
    id: "onedrive",
    categoryId: "cloud",
    name: "OneDrive",
    description: "Хмара від Microsoft, вбудована у Windows та інтегрована з MS Office."
  }
];

export const initialRatings = {
  // VS Code
  "vscode_syntax": { score: 4, comment: "Підтримка майже всього з коробки або через плагіни." },
  "vscode_basic_auto": { score: 4, comment: "IntelliSense працює стабільно та розумно." },
  "vscode_ai_auto": { score: 3, comment: "GitHub Copilot та інші ШІ інтегруються дуже легко." },
  "vscode_git": { score: 3, comment: "Базовий функціонал хороший, але для зручності треба розширення." },
  "vscode_terminal": { score: 4, comment: "Зручний, швидкий та мульти-вкладочний термінал." },
  "vscode_startup": { score: 2, comment: "Швидко для Electron додатка, але не миттєво (1-3 секунди)." },
  "vscode_memory": { score: 2, comment: "Споживає близько 300-600 МБ в залежності від розширень." },

  // WebStorm
  "webstorm_syntax": { score: 4, comment: "Глибокий аналіз коду та підсвітка помилок «на льоту»." },
  "webstorm_basic_auto": { score: 4, comment: "Найкраще розуміння контексту проекту та автодоповнення." },
  "webstorm_ai_auto": { score: 4, comment: "Власний ШІ JetBrains Assistant чудово інтегрований." },
  "webstorm_git": { score: 4, comment: "Краща візуалізація розгалужень та вирішення конфліктів злиття." },
  "webstorm_terminal": { score: 3, comment: "Термінал зручний, нещодавно оновили інтерфейс." },
  "webstorm_startup": { score: 1, comment: "Запуск триває 5-10 секунд, індексує важкі проекти." },
  "webstorm_memory": { score: 1, comment: "Вимагає багато оперативки (від 1 до 2 ГБ)." },

  // Sublime Text
  "sublime_syntax": { score: 3, comment: "Підсвітка швидка, але інтелектуальності бракує без LSP." },
  "sublime_basic_auto": { score: 2, comment: "Автодоповнення просте, за словами. Інтелектуальне - через плагіни." },
  "sublime_ai_auto": { score: 0, comment: "Немає вбудованого ШІ, тільки неофіційні пакети." },
  "sublime_git": { score: 1, comment: "Для нормальної роботи треба окрема утиліта Sublime Merge." },
  "sublime_terminal": { score: 0, comment: "Термінал відсутній, відкриває стандартну консоль ОС." },
  "sublime_startup": { score: 4, comment: "Запускається миттєво, відкриває гігантські файли." },
  "sublime_memory": { score: 4, comment: "Дуже економний, споживає всього 50-80 МБ ОЗУ." },

  // Calibre
  "calibre_epub": { score: 4, comment: "Ідеальний рендеринг EPUB, можна налаштувати шрифти та поля." },
  "calibre_pdf_djvu": { score: 2, comment: "PDF відкриває, але інтерфейс для великих схем незручний." },
  "calibre_metadata": { score: 4, comment: "Найпотужніший редактор метаданих з усіх існуючих." },
  "calibre_tag_import": { score: 4, comment: "Автоматично тягне обкладинки та описи з багатьох джерел." },
  "calibre_dark_mode": { score: 3, comment: "Є темна тема інтерфейсу та читалки." },
  "calibre_sync": { score: 1, comment: "Синхронізація лише кабелем або через локальний OPDS сервер." },

  // FBReader
  "fbreader_epub": { score: 4, comment: "Дуже швидкий рендеринг EPUB та FB2." },
  "fbreader_pdf_djvu": { score: 1, comment: "PDF підтримується тільки через додатковий платний плагін." },
  "fbreader_metadata": { score: 2, comment: "Можна редагувати лише назву та автора локально." },
  "fbreader_tag_import": { score: 0, comment: "Функція імпорту з мережевих баз даних відсутня." },
  "fbreader_dark_mode": { score: 4, comment: "Відмінна підтримка тем та нічного режиму читання." },
  "fbreader_sync": { score: 3, comment: "Є власна книжкова мережа FBReader Book Network для синхронізації." },

  // Kindle
  "kindle_epub": { score: 2, comment: "Офіційно EPUB треба конвертувати в AZW3 перед відправкою." },
  "kindle_pdf_djvu": { score: 3, comment: "PDF читати можна, є масштабування, але DjVu не підтримується." },
  "kindle_metadata": { score: 1, comment: "Метадані можна правити тільки для особистих документів через Send to Kindle." },
  "kindle_tag_import": { score: 1, comment: "Підтягує інформацію тільки якщо книга куплена в Amazon." },
  "kindle_dark_mode": { score: 4, comment: "Чудовий інтерфейс читання з фірмовими шрифтами Bookerly." },
  "kindle_sync": { score: 4, comment: "Ідеальна синхронізація Whispersync між усіма пристроями та Kindle." },

  // Google Drive
  "gdrive_folder_sync": { score: 3, comment: "Клієнт Google Drive для ПК синхронізує добре, але іноді тупить." },
  "gdrive_versioning": { score: 3, comment: "Зберігає версії файлів до 30 днів." },
  "gdrive_share_links": { score: 4, comment: "Дуже гнучке налаштування шарингу (читач, коментатор, редактор)." },
  "gdrive_realtime_edit": { score: 4, comment: "Найкраща у світі сумісність для спільної роботи в Google Docs." },
  "gdrive_mfa": { score: 4, comment: "Двофакторна авторизація через Google Prompt чи Authenticator." },
  "gdrive_e2ee": { score: 0, comment: "Дані на серверах шифруються, але ключі у Google. Наскрізного шифрування немає." },

  // Dropbox
  "dropbox_folder_sync": { score: 4, comment: "Найшвидший алгоритм синхронізації (поблочне завантаження)." },
  "dropbox_versioning": { score: 4, comment: "Зберігає історію версій бездоганно, є функція Dropbox Rewind." },
  "dropbox_share_links": { score: 3, comment: "Посилання створювати легко, але на безкоштовному тарифі мало опцій." },
  "dropbox_realtime_edit": { score: 2, comment: "Інтеграція з Microsoft Office Online є, але працює повільніше." },
  "dropbox_mfa": { score: 4, comment: "Підтримка 2FA через SMS або TOTP додатки." },
  "dropbox_e2ee": { score: 1, comment: "Пропонується лише у спеціальному тарифі Dropbox Vault, не на рівні всієї хмари." },

  // OneDrive
  "onedrive_folder_sync": { score: 4, comment: "Ідеальна інтеграція у Windows 10/11 (Files On-Demand)." },
  "onedrive_versioning": { score: 3, comment: "Є версійність, особливо для файлів MS Office." },
  "onedrive_share_links": { score: 3, comment: "Зручний шаринг через Провідник Windows." },
  "onedrive_realtime_edit": { score: 3, comment: "Спільна робота через Office Desktop або Online." },
  "onedrive_mfa": { score: 4, comment: "Авторизація через Microsoft Authenticator з FaceID." },
  "onedrive_e2ee": { score: 0, comment: "Ключі шифрування у Microsoft, повного E2EE немає." }
};
