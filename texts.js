// Тексты открыток. Меняются здесь, вёрстку трогать не нужно.
// Источник: таблица «Тексты открыток» — листы «Финальные тексты» (RU) и «Переводы» (EN, PL, HE, KA).
//
// CARD_PROJECTS — оформление проектов (общее для всех языков):
//   style: "sky" — своя вёрстка Sky Castle; bg — фото 2160×2700 без текста; logo — SVG проекта (логотип EV общий);
//   logoH — высота логотипа (по умолчанию 39); shade — сила затемнения под текстом (1 — как в макете);
//   unit — тип объекта: room (отельный номер), townhouse, villa.
//
// CARD_TEXTS — тексты по языкам:
//   ui.congrats — заголовок; ui.purchase — строка над плашкой; ui.namePh — пример имени в поле;
//   units — строка в плашке: [целиком, доля]. {n} — номер юнита, {s} — размер доли (оба жирным),
//           « | » делит строку доли на две ячейки (у Sky Castle — две клетки плашки);
//   projects — project (строка проекта в плашке), body (основной текст, \n — новый абзац),
//              final (текст под линией: пожелание; у Sky Castle — «Добро пожаловать…»);
//   rtl — письмо справа налево (иврит); upper: false — заголовок не переводить в прописные (грузинский);
//   nameFirst — сначала имя, потом «Поздравляем» (грузинский);
//   italic: false — без курсива в Sky Castle (у шрифтов иврита и грузинского его нет);
//   note — пометка над открыткой для менеджера.

window.CARD_PROJECTS = [
  {
    "id": "sky-castle",
    "name": "Sky Castle",
    "style": "sky",
    "bg": "bg/sky-castle.jpg",
    "logo": "logos/sky-castle.svg",
    "logoH": 40,
    "unit": "room"
  },
  {
    "id": "aqua",
    "name": "Aqua",
    "bg": "bg/aqua.jpg",
    "logo": "logos/aqua.svg",
    "unit": "room"
  },
  {
    "id": "family-club",
    "name": "Family Club",
    "bg": "bg/family-club.jpg",
    "logo": "logos/family-club.svg",
    "unit": "room"
  },
  {
    "id": "riviera",
    "name": "Riviera",
    "bg": "bg/riviera.jpg",
    "logo": "logos/riviera.svg",
    "shade": 2,
    "unit": "townhouse"
  },
  {
    "id": "villas",
    "name": "Villas",
    "bg": "bg/villas.jpg",
    "logo": "logos/villas.svg",
    "unit": "villa"
  },
  {
    "id": "grand-life",
    "name": "Grand Life",
    "bg": "bg/grand-life.jpg",
    "logo": "logos/grand-life.svg",
    "logoH": 100,
    "unit": "room"
  }
];

window.CARD_TEXTS = {
  "ru": {
    "label": "RU",
    "ui": {
      "congrats": "ПОЗДРАВЛЯЕМ",
      "purchase": "С приобретением",
      "namePh": "Ивана Иванова",
      "nameHint": "в винительном падеже"
    },
    "units": {
      "room": [
        "отельного номера {n}",
        "{s} части | {n} номера"
      ],
      "townhouse": [
        "таунхауса {n}",
        "{s} части | {n} таунхауса"
      ],
      "villa": [
        "виллы {n}",
        "{s} части | {n} виллы"
      ]
    },
    "projects": [
      {
        "id": "sky-castle",
        "project": "в проекте Wyndham Grand Batumi Gonio. Sky Castle",
        "body": "Вы стали частью легендарного проекта — символа величия, успеха и безупречного вкуса. Пусть это владение принесёт вам достойные дивиденды, гармонию и новые возможности.",
        "final": "Добро пожаловать в рыцарский орден Sky Castle.\nВаше наследие начинается здесь."
      },
      {
        "id": "aqua",
        "project": "в проекте Wyndham Grand Batumi Gonio. Aqua",
        "body": "Вы стали частью современной гостиничной концепции, где эстетика морского отдыха сочетается с профессиональным hospitality-менеджментом и перспективами туристического рынка.",
        "final": "Пусть ваша инвестиция с каждым годом приобретает всё большую ценность, открывая новые возможности для финансового роста и комфортного отдыха."
      },
      {
        "id": "family-club",
        "project": "Wyndham Grand Batumi Gonio. Family Club",
        "body": "Вы сделали выбор в пользу концепции семейного гостеприимства, где комфорт, разнообразие инфраструктуры и продуманный гостиничный сервис создают пространство для незабываемого отдыха.",
        "final": "Пусть Family Club станет не только частью вашего инвестиционного портфеля, но и источником новых возможностей и впечатлений."
      },
      {
        "id": "riviera",
        "project": "Wyndham Grand Batumi Gonio. Riviera",
        "body": "Вы стали частью проекта, вдохновлённого философией курортной жизни.\nRiviera — это сочетание привлекательности прибрежной отельной недвижимости, атмосферы отдыха и инвестиционных перспектив.",
        "final": "Пусть приобретение Riviera станет началом вашей успешной инвестиционной истории."
      },
      {
        "id": "villas",
        "project": "Wyndham Grand Batumi Gonio. Villas",
        "body": "Вы выбрали особый формат инвестирования, в котором приватность, эксклюзивность и премиальный уровень гостеприимства формируют самостоятельную ценность.",
        "final": "Пусть Villas станет вашим активом особого класса и воплощением инвестиционной философии, где комфорт встречается с возможностями."
      },
      {
        "id": "grand-life",
        "project": "Grand Life. WorldHotels Luxury",
        "body": "Вы сделали важный шаг в мир гостиничных инвестиций.\nКонцепция Grand Life объединяет комфорт современной отельной недвижимости и узнаваемость международного бренда WorldHotels.",
        "final": "Пусть Grand Life оправдает своё название и станет достойной частью вашего инвестиционного портфеля."
      }
    ]
  },
  "en": {
    "label": "EN",
    "ui": {
      "congrats": "CONGRATULATIONS",
      "purchase": "On your purchase of",
      "namePh": "John Smith",
      "nameHint": "в обычной форме"
    },
    "units": {
      "room": [
        "hotel room {n}",
        "{s} share of | hotel room {n}"
      ],
      "townhouse": [
        "townhouse {n}",
        "{s} share of | townhouse {n}"
      ],
      "villa": [
        "villa {n}",
        "{s} share of | villa {n}"
      ]
    },
    "projects": [
      {
        "id": "sky-castle",
        "project": "at Wyndham Grand Batumi Gonio. Sky Castle",
        "body": "You have become part of a legendary project — a symbol of grandeur, success and impeccable taste. May this property bring you worthy dividends, harmony and new opportunities.",
        "final": "Welcome to the knightly order of Sky Castle.\nYour legacy begins here."
      },
      {
        "id": "aqua",
        "project": "at Wyndham Grand Batumi Gonio. Aqua",
        "body": "You have become part of a modern hotel concept where the aesthetics of a seaside holiday meet professional hospitality management and the prospects of the tourism market.",
        "final": "May your investment grow in value year after year, opening up new opportunities for financial growth and comfortable relaxation."
      },
      {
        "id": "family-club",
        "project": "Wyndham Grand Batumi Gonio. Family Club",
        "body": "You have chosen a concept of family hospitality, where comfort, diverse amenities and thoughtful hotel service create the setting for an unforgettable holiday.",
        "final": "May Family Club become not only part of your investment portfolio, but also a source of new opportunities and experiences."
      },
      {
        "id": "riviera",
        "project": "Wyndham Grand Batumi Gonio. Riviera",
        "body": "You have become part of a project inspired by the philosophy of resort living.\nRiviera combines the appeal of seaside hotel property, a holiday atmosphere and investment prospects.",
        "final": "May your Riviera purchase mark the beginning of your successful investment story."
      },
      {
        "id": "villas",
        "project": "Wyndham Grand Batumi Gonio. Villas",
        "body": "You have chosen a special investment format in which privacy, exclusivity and premium hospitality create value in their own right.",
        "final": "May Villas become an asset of a special class for you and the embodiment of an investment philosophy where comfort meets opportunity."
      },
      {
        "id": "grand-life",
        "project": "Grand Life. WorldHotels Luxury",
        "body": "You have taken an important step into the world of hotel investment.\nThe Grand Life concept combines the comfort of modern hotel property with the recognition of the international WorldHotels brand.",
        "final": "May Grand Life live up to its name and become a worthy part of your investment portfolio."
      }
    ]
  },
  "pl": {
    "label": "PL",
    "ui": {
      "congrats": "GRATULACJE",
      "purchase": "Z okazji zakupu",
      "namePh": "Jan Kowalski",
      "nameHint": "в обычной форме"
    },
    "units": {
      "room": [
        "pokoju nr {n}",
        "{s} udziału w | pokoju nr {n}"
      ],
      "townhouse": [
        "domu szeregowego nr {n}",
        "{s} udziału w | domu szeregowym nr {n}"
      ],
      "villa": [
        "willi nr {n}",
        "{s} udziału w | willi nr {n}"
      ]
    },
    "projects": [
      {
        "id": "sky-castle",
        "project": "w projekcie Wyndham Grand Batumi Gonio. Sky Castle",
        "body": "Stali się Państwo częścią legendarnego projektu — symbolu wielkości, sukcesu i nienagannego gustu. Niech ta własność przyniesie Państwu godne dywidendy, harmonię i nowe możliwości.",
        "final": "Witamy w rycerskim zakonie Sky Castle.\nTu zaczyna się Państwa dziedzictwo."
      },
      {
        "id": "aqua",
        "project": "w projekcie Wyndham Grand Batumi Gonio. Aqua",
        "body": "Stali się Państwo częścią nowoczesnej koncepcji hotelowej, w której estetyka nadmorskiego wypoczynku łączy się z profesjonalnym zarządzaniem hotelarskim i perspektywami rynku turystycznego.",
        "final": "Niech Państwa inwestycja z roku na rok zyskuje na wartości, otwierając nowe możliwości wzrostu finansowego i komfortowego wypoczynku."
      },
      {
        "id": "family-club",
        "project": "Wyndham Grand Batumi Gonio. Family Club",
        "body": "Wybrali Państwo koncepcję rodzinnej gościnności, w której komfort, bogata infrastruktura i przemyślana obsługa hotelowa tworzą przestrzeń dla niezapomnianego wypoczynku.",
        "final": "Niech Family Club stanie się nie tylko częścią Państwa portfela inwestycyjnego, lecz także źródłem nowych możliwości i wrażeń."
      },
      {
        "id": "riviera",
        "project": "Wyndham Grand Batumi Gonio. Riviera",
        "body": "Stali się Państwo częścią projektu inspirowanego filozofią kurortowego życia.\nRiviera to połączenie atrakcyjności nadmorskich nieruchomości hotelowych, wakacyjnej atmosfery i perspektyw inwestycyjnych.",
        "final": "Niech zakup w Riviera stanie się początkiem Państwa udanej historii inwestycyjnej."
      },
      {
        "id": "villas",
        "project": "Wyndham Grand Batumi Gonio. Villas",
        "body": "Wybrali Państwo wyjątkową formę inwestowania, w której prywatność, ekskluzywność i gościnność na najwyższym poziomie stanowią wartość samą w sobie.",
        "final": "Niech Villas stanie się dla Państwa aktywem szczególnej klasy i ucieleśnieniem filozofii inwestycyjnej, w której komfort spotyka się z możliwościami."
      },
      {
        "id": "grand-life",
        "project": "Grand Life. WorldHotels Luxury",
        "body": "Zrobili Państwo ważny krok w świat inwestycji hotelowych.\nKoncepcja Grand Life łączy komfort nowoczesnych nieruchomości hotelowych z rozpoznawalnością międzynarodowej marki WorldHotels.",
        "final": "Niech Grand Life spełni obietnicę swojej nazwy i stanie się godną częścią Państwa portfela inwestycyjnego."
      }
    ]
  },
  "he": {
    "label": "HE",
    "rtl": true,
    "italic": false,
    "note": "Перевод не проверен носителем языка — перед отправкой клиенту лучше показать тому, кто знает иврит.",
    "ui": {
      "congrats": "מזל טוב",
      "purchase": "על רכישת",
      "namePh": "ישראל ישראלי",
      "nameHint": "в обычной форме, можно латиницей"
    },
    "units": {
      "room": [
        "חדר מלון מס' {n}",
        "{s} מהזכויות | בחדר מלון מס' {n}"
      ],
      "townhouse": [
        "בית טורי מס' {n}",
        "{s} מהזכויות | בבית טורי מס' {n}"
      ],
      "villa": [
        "וילה מס' {n}",
        "{s} מהזכויות | בווילה מס' {n}"
      ]
    },
    "projects": [
      {
        "id": "sky-castle",
        "project": "בפרויקט Wyndham Grand Batumi Gonio. Sky Castle",
        "body": "הפכתם לחלק מפרויקט אגדי — סמל של הוד, הצלחה וטעם ללא רבב. שהנכס הזה יביא לכם דיבידנדים ראויים, הרמוניה והזדמנויות חדשות.",
        "final": "ברוכים הבאים למסדר האבירים של Sky Castle.\nהמורשת שלכם מתחילה כאן."
      },
      {
        "id": "aqua",
        "project": "בפרויקט Wyndham Grand Batumi Gonio. Aqua",
        "body": "הפכתם לחלק מקונספט מלונאי מודרני, שבו האסתטיקה של חופשה על חוף הים משתלבת עם ניהול מלונאי מקצועי ועם הפוטנציאל של שוק התיירות.",
        "final": "שההשקעה שלכם תלך ותעלה בערכה משנה לשנה, ותפתח בפניכם הזדמנויות חדשות לצמיחה כלכלית ולנופש איכותי."
      },
      {
        "id": "family-club",
        "project": "Wyndham Grand Batumi Gonio. Family Club",
        "body": "בחרתם בקונספט של אירוח משפחתי, שבו נוחות, מגוון מתקנים ושירות מלונאי מוקפד יוצרים מרחב לחופשה בלתי נשכחת.",
        "final": "ש-Family Club יהפוך לא רק לחלק מתיק ההשקעות שלכם, אלא גם למקור להזדמנויות ולחוויות חדשות."
      },
      {
        "id": "riviera",
        "project": "Wyndham Grand Batumi Gonio. Riviera",
        "body": "הפכתם לחלק מפרויקט בהשראת הפילוסופיה של חיי נופש.\nRiviera משלב את האטרקטיביות של נדל\"ן מלונאי על חוף הים, אווירת חופשה ופוטנציאל השקעה.",
        "final": "שהרכישה ב-Riviera תהיה תחילתו של סיפור השקעה מוצלח."
      },
      {
        "id": "villas",
        "project": "Wyndham Grand Batumi Gonio. Villas",
        "body": "בחרתם במסלול השקעה ייחודי, שבו פרטיות, בלעדיות ואירוח ברמת פרימיום יוצרים ערך בפני עצמו.",
        "final": "ש-Villas יהפוך לנכס מסוג מיוחד עבורכם ולהתגלמות של פילוסופיית השקעה שבה נוחות פוגשת הזדמנות."
      },
      {
        "id": "grand-life",
        "project": "Grand Life. WorldHotels Luxury",
        "body": "עשיתם צעד חשוב אל עולם ההשקעות במלונאות.\nהקונספט של Grand Life משלב את הנוחות של נדל\"ן מלונאי מודרני עם המוניטין של המותג הבינלאומי WorldHotels.",
        "final": "ש-Grand Life יצדיק את שמו ויהפוך לחלק ראוי בתיק ההשקעות שלכם."
      }
    ]
  },
  "ka": {
    "label": "KA",
    "upper": false,
    "nameFirst": true,
    "italic": false,
    "ui": {
      "congrats": "გილოცავთ",
      "purchase": "",
      "namePh": "გიორგი ბერიძე",
      "nameHint": "в обычной форме"
    },
    "units": {
      "room": [
        "სასტუმრო ნომრის № {n} შეძენას",
        "სასტუმრო ნომრის № {n}-ის | {s} წილის შეძენას"
      ],
      "townhouse": [
        "თაუნჰაუსი № {n}-ს შეძენას",
        "თაუნჰაუსის № {n}-ის | {s} წილის შეძენას"
      ],
      "villa": [
        "ვილა № {n}-ის შეძენას",
        "ვილის № {n}-ის | {s} წილის შეძენას"
      ]
    },
    "projects": [
      {
        "id": "sky-castle",
        "project": "პროექტში Wyndham Grand Batumi Gonio. Sky Castle",
        "body": "თქვენ გახდით ლეგენდარული პროექტის ნაწილი — სიდიადის, წარმატებისა და უზადო გემოვნების სიმბოლოსი. დაე, ამ საკუთრებამ მოგიტანოთ ღირსეული დივიდენდები, ჰარმონია და ახალი შესაძლებლობები.",
        "final": "კეთილი იყოს თქვენი მობრძანება Sky Castle-ის რაინდულ ორდენში.\nთქვენი მემკვიდრეობა აქ იწყება."
      },
      {
        "id": "aqua",
        "project": "პროექტში Wyndham Grand Batumi Gonio. Aqua",
        "body": "თქვენ გახდით თანამედროვე სასტუმრო კონცეფციის ნაწილი, სადაც საზღვაო დასვენების ესთეტიკა ერწყმის პროფესიონალურ სასტუმრო მენეჯმენტს და ტურისტული ბაზრის პერსპექტივებს.",
        "final": "დაე, თქვენი ინვესტიცია ყოველწლიურად სულ უფრო მეტ ღირებულებას იძენდეს და ახალ შესაძლებლობებს გიხსნიდეთ ფინანსური ზრდისა და კომფორტული დასვენებისთვის."
      },
      {
        "id": "family-club",
        "project": "Wyndham Grand Batumi Gonio. Family Club",
        "body": "თქვენ აირჩიეთ საოჯახო სტუმართმოყვარეობის კონცეფცია, სადაც კომფორტი, მრავალფეროვანი ინფრასტრუქტურა და გააზრებული სასტუმრო სერვისი დაუვიწყარი დასვენების სივრცეს ქმნის.",
        "final": "დაე, Family Club გახდეს არა მხოლოდ თქვენი საინვესტიციო პორტფელის ნაწილი, არამედ ახალი შესაძლებლობებისა და შთაბეჭდილებების წყარო."
      },
      {
        "id": "riviera",
        "project": "Wyndham Grand Batumi Gonio. Riviera",
        "body": "თქვენ გახდით კურორტული ცხოვრების ფილოსოფიით შთაგონებული პროექტის ნაწილი.\nRiviera აერთიანებს სანაპირო სასტუმრო უძრავი ქონების მიმზიდველობას, დასვენების ატმოსფეროს და საინვესტიციო პერსპექტივებს.",
        "final": "დაე, Riviera-ს შეძენა თქვენი წარმატებული საინვესტიციო ისტორიის დასაწყისი გახდეს."
      },
      {
        "id": "villas",
        "project": "Wyndham Grand Batumi Gonio. Villas",
        "body": "თქვენ აირჩიეთ ინვესტირების განსაკუთრებული ფორმატი, სადაც კონფიდენციალურობა, ექსკლუზიურობა და პრემიუმ დონის სტუმართმოყვარეობა თავისთავად ქმნის ღირებულებას.",
        "final": "დაე, Villas გახდეს თქვენი განსაკუთრებული კლასის აქტივი და იმ საინვესტიციო ფილოსოფიის განსახიერება, სადაც კომფორტი შესაძლებლობებს ხვდება."
      },
      {
        "id": "grand-life",
        "project": "Grand Life. WorldHotels Luxury",
        "body": "თქვენ მნიშვნელოვანი ნაბიჯი გადადგით სასტუმრო ინვესტიციების სამყაროში.\nGrand Life-ის კონცეფცია აერთიანებს თანამედროვე სასტუმრო უძრავი ქონების კომფორტსა და საერთაშორისო ბრენდის — WorldHotels-ის ცნობადობას.",
        "final": "დაე, Grand Life-მა გაამართლოს თავისი სახელი და თქვენი საინვესტიციო პორტფელის ღირსეული ნაწილი გახდეს."
      }
    ]
  }
};
