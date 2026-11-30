// Все тексты сайта. Структура у трёх языков должна совпадать.
export const STRINGS = {
  ru: {
    title: 'Контур — дизайнерская мебель',
    nav: { materials: 'Материалы', ergonomics: 'Конструкция', catalog: 'Каталог', buy: 'Купить', faq: 'Вопросы', language: 'Язык', menu: 'Меню', toLight: 'Светлая тема', toDark: 'Тёмная тема' },
    hero: { title: 'Тишина в форме кресла', text: 'Контур 01: мягкая обивка, тёплое дерево и тонкий металл. Прокрутите, чтобы рассмотреть.' },
    materials: {
      title: 'Фактура, которую хочется трогать',
      text: 'Плотное букле с объёмной петлёй или мягкая кожа. Букле рассеивает свет и выглядит тёплым, кожа даёт спокойный блеск и со временем приобретает патину.',
      stats: [['100 000', 'циклов истирания ткани по Мартиндейлу'], ['1,2 мм', 'толщина натуральной кожи']],
    },
    ergonomics: {
      title: 'Спинка повторяет линию плеч',
      text: 'Изгиб поддерживает сбоку, а открытое основание делает кресло визуально лёгким.',
      specs: [['Ширина × глубина × высота', '82 × 84 × 91 см'], ['Высота сиденья', '43 см'], ['Наклон спинки', '10°'], ['Наполнитель', 'пена двух плотностей'], ['Каркас', 'дерево и металл'], ['Нагрузка', 'до 130 кг']],
    },
    buy: { title: 'Соберите своё кресло', material: 'Материал', color: 'Цвет', button: 'Купить' },
    colors: { oat: 'Овсяный', cognac: 'Коньяк', moss: 'Мох', ink: 'Чернильный', graphite: 'Графит' },
    finishes: { boucle: 'Букле', leather: 'Кожа' },
    catalog: {
      title: 'Каталог', text: 'Четыре предмета одной серии, которые легко сочетать.',
      order: 'Заказать', configure: 'Настроить в 3D', unit: 'см',
      items: {
        chair: ['Кресло Контур 01', 'Мягкая посадка на лёгком открытом основании.'],
        sofa: ['Диван Контур 02', 'Три посадочных места и низкие мягкие подлокотники.'],
        ottoman: ['Пуф Контур 03', 'Подставка для ног или дополнительное место.'],
        table: ['Столик Контур 04', 'Круглая деревянная столешница на тонкой ножке.'],
      },
    },
    dimensions: {
      title: 'Поместится ли оно у вас', text: 'Размеры кресла Контур 01. Оставьте перед ним около 60 см, чтобы удобно садиться и вставать.',
      front: 'Вид спереди', side: 'Вид сбоку', unit: 'см', seat: 'сиденье',
    },
    steps: {
      title: 'Как заказать',
      items: [
        ['Выберите', 'Модель, материал и цвет обивки.'],
        ['Отправьте заявку', 'Сайт составит текст, который останется отправить продавцу.'],
        ['Подтвердите', 'Менеджер уточнит наличие, адрес и срок.'],
        ['Получите', 'Привезём, и вы оплатите заказ по договорённости с менеджером.'],
      ],
    },
    faq: {
      title: 'Вопросы и ответы',
      items: [
        ['Сколько ждать доставку?', 'По Астане 3–5 дней, в другие города Казахстана 7–14 дней.'],
        ['Можно ли оплатить на сайте?', 'Нет. Оплата обсуждается после подтверждения заявки.'],
        ['Чем букле отличается от кожи?', 'Букле мягче и теплее на ощупь. Кожу проще протирать, и со временем на ней появляется патина.'],
        ['Как ухаживать за обивкой?', 'Букле чистят пылесосом с мягкой насадкой, кожу протирают сухой мягкой тканью. Оба материала лучше держать подальше от батарей и прямого солнца.'],
        ['Какая гарантия?', '24 месяца на каркас и 12 месяцев на обивку.'],
      ],
    },
    footer: {
      blocks: [
        ['Доставка', 'По Астане за 3–5 дней, в другие города Казахстана за 7–14 дней.'],
        ['Гарантия', '24 месяца на каркас и 12 месяцев на обивку.'],
        ['Оплата', 'После подтверждения заявки менеджером. Онлайн-оплаты на сайте нет.'],
      ],
      contacts: 'Контакты', noContacts: 'Контакты пока не указаны.', top: 'Наверх',
      demo: 'Демонстрационный проект: товары, цены и условия вымышлены.',
    },
    order: {
      title: 'Ваша заявка', hello: 'Здравствуйте! Хочу заказать', upholstery: 'Обивка', color: 'Цвет', price: 'Цена',
      send: 'Отправить в WhatsApp', copy: 'Скопировать заявку', copied: 'Текст заявки скопирован',
      failed: 'Не получилось скопировать. Выделите текст выше вручную.', close: 'Закрыть',
    },
    loading: 'Загружаем модель',
  },
  kk: {
    title: 'Контур — дизайнерлік жиһаз',
    nav: { materials: 'Материалдар', ergonomics: 'Құрылымы', catalog: 'Каталог', buy: 'Сатып алу', faq: 'Сұрақтар', language: 'Тіл', menu: 'Мәзір', toLight: 'Жарық тақырып', toDark: 'Қараңғы тақырып' },
    hero: { title: 'Кресло пішініндегі тыныштық', text: 'Контур 01: жұмсақ қаптама, жылы ағаш және жіңішке металл. Толық көру үшін төмен айналдырыңыз.' },
    materials: {
      title: 'Қолмен ұстағыңыз келетін фактура',
      text: 'Тығыз букле немесе жұмсақ былғары. Букле жарықты шашыратып, жылы көрінеді, ал былғары байсалды жылтырайды және уақыт өте патинамен жабылады.',
      stats: [['100 000', 'Мартиндейл бойынша матаның үйкеліс циклі'], ['1,2 мм', 'табиғи былғарының қалыңдығы']],
    },
    ergonomics: {
      title: 'Арқалық иық сызығын қайталайды',
      text: 'Иілім бүйірден тірек болады, ал ашық негіз креслоны жеңіл көрсетеді.',
      specs: [['Ені × тереңдігі × биіктігі', '82 × 84 × 91 см'], ['Отырғыш биіктігі', '43 см'], ['Арқалық еңісі', '10°'], ['Толтырғыш', 'екі тығыздықтағы поролон'], ['Қаңқасы', 'ағаш және металл'], ['Жүктеме', '130 кг дейін']],
    },
    buy: { title: 'Өз креслоңызды құрастырыңыз', material: 'Материал', color: 'Түсі', button: 'Сатып алу' },
    colors: { oat: 'Сұлы', cognac: 'Коньяк', moss: 'Мүк', ink: 'Қою көк', graphite: 'Графит' },
    finishes: { boucle: 'Букле', leather: 'Былғары' },
    catalog: {
      title: 'Каталог', text: 'Бір-бірімен үйлесетін бір топтаманың төрт бұйымы.',
      order: 'Тапсырыс беру', configure: '3D-де баптау', unit: 'см',
      items: {
        chair: ['Контур 01 креслосы', 'Жеңіл ашық негіздегі жұмсақ отырғыш.'],
        sofa: ['Контур 02 диваны', 'Үш орындық, аласа жұмсақ шынтақшалары бар.'],
        ottoman: ['Контур 03 пуфы', 'Аяқ қоюға немесе қосымша орын ретінде.'],
        table: ['Контур 04 үстелшесі', 'Жіңішке аяқтағы дөңгелек ағаш үстел.'],
      },
    },
    dimensions: {
      title: 'Үйіңізге сыя ма', text: 'Контур 01 креслосының өлшемдері. Отырып-тұру ыңғайлы болуы үшін алдында шамамен 60 см орын қалдырыңыз.',
      front: 'Алдынан көрініс', side: 'Бүйірінен көрініс', unit: 'см', seat: 'отырғыш',
    },
    steps: {
      title: 'Қалай тапсырыс беруге болады',
      items: [
        ['Таңдаңыз', 'Модельді, материалды және қаптама түсін.'],
        ['Өтінім жіберіңіз', 'Сайт мәтінді дайындайды, оны сатушыға жіберу ғана қалады.'],
        ['Растаңыз', 'Менеджер тауардың бар-жоғын, мекенжайды және мерзімді нақтылайды.'],
        ['Қабылдап алыңыз', 'Жеткіземіз, төлемді менеджермен келісім бойынша жасайсыз.'],
      ],
    },
    faq: {
      title: 'Сұрақтар мен жауаптар',
      items: [
        ['Жеткізуді қанша күту керек?', 'Астана бойынша 3–5 күн, Қазақстанның басқа қалаларына 7–14 күн.'],
        ['Сайтта төлеуге бола ма?', 'Жоқ. Төлем өтінім расталғаннан кейін талқыланады.'],
        ['Букленің былғарыдан айырмашылығы неде?', 'Букле жұмсақ әрі жылы. Былғарыны сүрту оңай, уақыт өте онда патина пайда болады.'],
        ['Қаптаманы қалай күту керек?', 'Буклені жұмсақ саптамалы шаңсорғышпен тазалайды, былғарыны құрғақ жұмсақ матамен сүртеді. Екеуін де батареядан және тік күн сәулесінен алыс ұстаған дұрыс.'],
        ['Кепілдік қандай?', 'Қаңқаға 24 ай, қаптамаға 12 ай.'],
      ],
    },
    footer: {
      blocks: [
        ['Жеткізу', 'Астана бойынша 3–5 күн, Қазақстанның басқа қалаларына 7–14 күн.'],
        ['Кепілдік', 'Қаңқаға 24 ай, қаптамаға 12 ай.'],
        ['Төлем', 'Менеджер өтінімді растағаннан кейін. Сайтта онлайн төлем жоқ.'],
      ],
      contacts: 'Байланыс', noContacts: 'Байланыс деректері әлі көрсетілмеген.', top: 'Жоғары',
      demo: 'Демонстрациялық жоба: тауарлар, бағалар мен шарттар ойдан алынған.',
    },
    order: {
      title: 'Сіздің өтініміңіз', hello: 'Сәлеметсіз бе! Тапсырыс бергім келеді', upholstery: 'Қаптамасы', color: 'Түсі', price: 'Бағасы',
      send: 'WhatsApp арқылы жіберу', copy: 'Өтінімді көшіру', copied: 'Өтінім мәтіні көшірілді',
      failed: 'Көшіру мүмкін болмады. Жоғарыдағы мәтінді қолмен белгілеңіз.', close: 'Жабу',
    },
    loading: 'Модель жүктелуде',
  },
  en: {
    title: 'Kontur — designer furniture',
    nav: { materials: 'Materials', ergonomics: 'Construction', catalog: 'Catalog', buy: 'Buy', faq: 'FAQ', language: 'Language', menu: 'Menu', toLight: 'Light theme', toDark: 'Dark theme' },
    hero: { title: 'Quiet, shaped as a chair', text: 'Kontur 01: soft upholstery, warm wood and slim metal. Scroll to take a closer look.' },
    materials: {
      title: 'A texture you want to touch',
      text: 'Dense bouclé or soft leather. Bouclé scatters light and feels warm; leather has a calm sheen and develops a patina over time.',
      stats: [['100,000', 'Martindale abrasion cycles'], ['1.2 mm', 'genuine leather thickness']],
    },
    ergonomics: {
      title: 'The back follows your shoulders',
      text: 'The curve supports your sides, and the open base keeps the chair visually light.',
      specs: [['Width × depth × height', '82 × 84 × 91 cm'], ['Seat height', '43 cm'], ['Back angle', '10°'], ['Filling', 'dual-density foam'], ['Frame', 'wood and metal'], ['Load', 'up to 130 kg']],
    },
    buy: { title: 'Make it yours', material: 'Material', color: 'Colour', button: 'Buy' },
    colors: { oat: 'Oat', cognac: 'Cognac', moss: 'Moss', ink: 'Ink', graphite: 'Graphite' },
    finishes: { boucle: 'Bouclé', leather: 'Leather' },
    catalog: {
      title: 'Catalog', text: 'Four pieces from one series, easy to combine.',
      order: 'Order', configure: 'Configure in 3D', unit: 'cm',
      items: {
        chair: ['Kontur 01 chair', 'A soft seat on a light, open base.'],
        sofa: ['Kontur 02 sofa', 'Three seats with low, soft armrests.'],
        ottoman: ['Kontur 03 ottoman', 'A footrest or an extra seat.'],
        table: ['Kontur 04 side table', 'Round wooden top on a slim stem.'],
      },
    },
    dimensions: {
      title: 'Will it fit your room', text: 'Dimensions of the Kontur 01 chair. Leave about 60 cm in front so you can sit down and get up comfortably.',
      front: 'Front view', side: 'Side view', unit: 'cm', seat: 'seat',
    },
    steps: {
      title: 'How to order',
      items: [
        ['Choose', 'A model, material and upholstery colour.'],
        ['Send a request', 'The site writes the message; you just send it to the seller.'],
        ['Confirm', 'A manager checks availability, address and timing.'],
        ['Receive', 'We deliver, and you pay as agreed with the manager.'],
      ],
    },
    faq: {
      title: 'Questions and answers',
      items: [
        ['How long is delivery?', '3–5 days within Astana, 7–14 days to other cities in Kazakhstan.'],
        ['Can I pay on the site?', 'No. Payment is arranged after your request is confirmed.'],
        ['How does bouclé differ from leather?', 'Bouclé is softer and warmer to the touch. Leather is easier to wipe and develops a patina over time.'],
        ['How do I care for the upholstery?', 'Vacuum bouclé with a soft nozzle; wipe leather with a dry soft cloth. Keep both away from radiators and direct sunlight.'],
        ['What is the warranty?', '24 months on the frame, 12 months on upholstery.'],
      ],
    },
    footer: {
      blocks: [
        ['Delivery', '3–5 days within Astana, 7–14 days to other cities in Kazakhstan.'],
        ['Warranty', '24 months on the frame, 12 months on upholstery.'],
        ['Payment', 'After a manager confirms your request. No online payment on this site.'],
      ],
      contacts: 'Contacts', noContacts: 'No contacts listed yet.', top: 'Back to top',
      demo: 'Demo project: products, prices and terms are fictional.',
    },
    order: {
      title: 'Your request', hello: 'Hello! I would like to order', upholstery: 'Upholstery', color: 'Colour', price: 'Price',
      send: 'Send via WhatsApp', copy: 'Copy request', copied: 'Request copied',
      failed: 'Could not copy. Select the text above manually.', close: 'Close',
    },
    loading: 'Loading model',
  },
}
