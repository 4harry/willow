/* ============================================================
   MENU DATA. Чтобы поменять цену, блюдо, Wi-Fi или фото — правьте этот файл.
   n = название, d = описание, p = цена в RSD, v = объём,
   ph = id фото (файлы img/<id>.webp), tags: 'vegan' | 'new'
   ============================================================ */
const UI = {
  sr: {
    htmlLang: 'sr-Latn', hero: ['Meni', ''], note: 'Hrana, kafa i pića. Sve cene su u dinarima (RSD).',
    sections: 'Delovi menija', language: 'Jezik', switchLang: 'Promeni jezik',
    themeLight: 'Svetla tema', themeDark: 'Tamna tema', toTop: 'Na vrh',
    vegan: 'vegansko', new: 'novo',
    photo: 'Pogledaj fotografiju', photos: 'fotografije', close: 'Zatvori', prev: 'Prethodna', next: 'Sledeća',
    wifi: 'Wi-Fi', network: 'Mreža', password: 'Lozinka', copy: 'Kopiraj', copied: '✓ Kopirano',
    wifiQrOpen: 'Otvori Wi-Fi QR kod', wifiQrHint: 'Skenirajte kamerom drugog telefona da se povežete na Wi-Fi.', copyPass: 'Kopiraj lozinku',
    address: 'Adresa', hours: 'Radno vreme', map: 'Otvori mapu',
    find: 'Pratite nas', instagram: 'Instagram', review: 'Ostavite recenziju', skip: 'Pređi na meni',
    rsd: 'dinara', heroAlt: 'Sto sa fokačama, tartinom, kolačima i pićima iz Willow menija'
  },
  en: {
    htmlLang: 'en', hero: ['Menu', ''], note: 'Food, coffee and drinks. All prices are in Serbian dinars (RSD).',
    sections: 'Menu sections', language: 'Language', switchLang: 'Switch language',
    themeLight: 'Switch to light theme', themeDark: 'Switch to dark theme', toTop: 'Back to top',
    vegan: 'vegan', new: 'new',
    photo: 'View photo', photos: 'photos', close: 'Close', prev: 'Previous', next: 'Next',
    wifi: 'Wi-Fi', network: 'Network', password: 'Password', copy: 'Copy', copied: '✓ Copied',
    wifiQrOpen: 'Open Wi-Fi QR code', wifiQrHint: 'Scan with another phone camera to join Wi-Fi.', copyPass: 'Copy password',
    address: 'Address', hours: 'Hours', map: 'Open map',
    find: 'Find us', instagram: 'Instagram', review: 'Leave a review', skip: 'Skip to menu',
    rsd: 'dinars', heroAlt: 'A table with focaccia, tartine, cakes and drinks from the Willow menu'
  },
  ru: {
    htmlLang: 'ru', hero: ['Меню', ''], note: 'Еда, кофе и напитки. Все цены указаны в сербских динарах (RSD).',
    sections: 'Разделы меню', language: 'Язык', switchLang: 'Сменить язык',
    themeLight: 'Светлая тема', themeDark: 'Тёмная тема', toTop: 'Наверх',
    vegan: 'веган', new: 'новинка',
    photo: 'Открыть фото', photos: 'фото', close: 'Закрыть', prev: 'Предыдущее', next: 'Следующее',
    wifi: 'Wi-Fi', network: 'Сеть', password: 'Пароль', copy: 'Скопировать', copied: '✓ Скопировано',
    wifiQrOpen: 'Открыть QR-код Wi-Fi', wifiQrHint: 'Наведите камеру другого телефона, чтобы подключиться к Wi-Fi.', copyPass: 'Скопировать пароль',
    address: 'Адрес', hours: 'Часы работы', map: 'Открыть на карте',
    find: 'Мы в сети', instagram: 'Instagram', review: 'Оставить отзыв', skip: 'Перейти к меню',
    rsd: 'динаров', heroAlt: 'Стол с фокаччей, тартином, десертами и напитками из меню Willow'
  }
};

const INFO = {
  wifi: { network: 'Willow_We_Love', password: 'Willow2025' },
  instagram: 'https://www.instagram.com/willow.we.love/',
  review: 'https://maps.app.goo.gl/Ed55S772WbZNo2HW9?g_st=ipc',
  /* Раскомментируйте и заполните, когда будете готовы добавить адрес и часы работы:
  address: { sr: 'Ulica i broj, Beograd', en: 'Street & number, Belgrade', ru: 'Улица и дом, Белград' },
  hours: { sr: 'Pon–Ned: 08:00–22:00', en: 'Mon–Sun: 08:00–22:00', ru: 'Пн–Вс: 08:00–22:00' },
  map: 'https://maps.app.goo.gl/Ed55S772WbZNo2HW9?g_st=ipc'
  */
};

const MENU = [
  {
    id: 'food',
    t: { sr: 'Hrana', en: 'Food', ru: 'Еда' },
    sections: [
      {
        id: 'bistro',
        t: { sr: 'Bistro klasici', en: 'Bistro classics', ru: 'Бистро-классика' },
        items: [
          {
            n: { sr: 'Tartin sa paradajzom i gvakamoleom', en: 'Tomato & Guacamole Tartine', ru: 'Тартин с томатом и гуакамоле' },
            d: { sr: 'domaći džem od paradajza, krem od gvakamolea, tartin hleb', en: 'homemade tomato jam, guacamole cream, tartine bread', ru: 'домашний томатный джем, крем из гуакамоле, хлеб тартин' },
            p: '630', ph: ['p22'], tags: ['vegan']
          },
          {
            n: { sr: 'Tartin sa džemom od paradajza i krem sirom', en: 'Tomato Jam & Cream Cheese Tartine', ru: 'Тартин с томатным джемом и сливочным сыром' },
            d: { sr: 'domaći džem od paradajza, krem sir, gvakamole, jaje, tartin hleb', en: 'homemade tomato jam, cream cheese, guacamole, egg, tartine bread', ru: 'домашний томатный джем, сливочный сыр, гуакамоле, яйцо, хлеб тартин' },
            p: '730'
          },
          {
            n: { sr: 'Tartin sa pršutom', en: 'Prosciutto Tartine', ru: 'Тартин с прошутто' },
            d: { sr: 'pršut, rukola, sušeni paradajz, tartin hleb', en: 'prosciutto, arugula, pelati tomatoes, tartine bread', ru: 'прошутто, руккола, вяленые томаты, хлеб тартин' },
            p: '830'
          },
          {
            n: { sr: 'Tartin sa lososom i gvakamoleom', en: 'Salmon & Guacamole Tartine', ru: 'Тартин с лососем и гуакамоле' },
            d: { sr: 'blago soljeni losos, jaje, krem od gvakamolea, tartin hleb', en: 'lightly salted salmon, egg, guacamole cream, tartine bread', ru: 'слабосолёный лосось, яйцо, крем из гуакамоле, хлеб тартин' },
            p: '990'
          },
          {
            n: { sr: 'Domaći sirniki', en: 'Homemade Syrniki', ru: 'Домашние сырники' },
            d: { sr: 'sirniki (3 kom), domaći džem, jogurt', en: 'syrniki (3 pcs), homemade jam, yogurt', ru: 'сырники (3 шт.), домашний джем, йогурт' },
            p: '670', ph: ['p29']
          },
          {
            n: { sr: 'Pašteta od pileće džigerice sa tartufima', en: 'Chicken Liver Pâté with Truffle', ru: 'Паштет из куриной печени с трюфелем' },
            d: { sr: 'pašteta od pileće džigerice, tartin, rukola, voćni džem, pasta od tartufa', en: 'chicken liver pâté, tartine, arugula, fruit jam, truffle paste', ru: 'паштет из куриной печени, тартин, руккола, фруктовый джем, трюфельная паста' },
            p: '830'
          },
          {
            n: { sr: 'Krompir hleb sa ćuretinom / lososom', en: 'Potato Bread with Turkey Ham / Salmon', ru: 'Картофельный хлеб с индейкой / лососем' },
            d: { sr: 'domaći krompir hleb, rukola, jogurt dresing, ćuretina / losos', en: 'homemade potato bread, turkey ham / salmon, arugula, yogurt dressing', ru: 'домашний картофельный хлеб, руккола, йогуртовая заправка, индейка / лосось' },
            p: '830 / 930', ph: ['p12'] /* добавьте 'p14' когда появится второе фото img/p14.webp */
          }
        ]
      },
      {
        id: 'specials',
        panel: 'c4',
        t: { sr: ['Willow', 'Specijaliteti'], en: ['Willow', 'Special'], ru: ['Willow', 'Фирменное'] },
        items: [
          {
            n: { sr: 'Fokača sa pilećim rijetom', en: 'Focaccia with Chicken Rillettes', ru: 'Фокачча с куриным рийетом' },
            d: { sr: 'fokača, piletina, majonez, senf u zrnu, rukola, maslinovo ulje', en: 'focaccia, chicken, mayo, grain mustard, rocket salad, olive oil', ru: 'фокачча, курица, майонез, зернистая горчица, руккола, оливковое масло' },
            p: '830', ph: ['p11']
          },
          {
            n: { sr: 'Fokača sa pršutom', en: 'Focaccia with Prosciutto', ru: 'Фокачча с прошутто' },
            d: { sr: 'fokača, pršut, pelat, rukola, maslinovo ulje', en: 'focaccia, prosciutto, chopped tomatoes, rocket salad, olive oil', ru: 'фокачча, прошутто, томаты пелати, руккола, оливковое масло' },
            p: '890', ph: ['p18']
          },
          {
            n: { sr: 'Fokača sa Caesar sosom', en: 'Focaccia with Caesar Sauce', ru: 'Фокачча с соусом «Цезарь»' },
            d: { sr: 'fokača, piletina, majonez, inćuni, kapari, paradajz, rukola, maslinovo ulje', en: 'focaccia, chicken, mayo, anchovies, capers, tomato, rocket salad, olive oil', ru: 'фокачча, курица, майонез, анчоусы, каперсы, томат, руккола, оливковое масло' },
            p: '990', ph: ['p08']
          },
          {
            n: { sr: 'Fokača sa ćuretinom', en: 'Focaccia with Turkey Ham', ru: 'Фокачча с индейкой' },
            d: { sr: 'fokača, ćuretina, rikota-pesto, kruška, rukola', en: 'focaccia, turkey ham, ricotta, pesto, pear, rocket salad, olive oil', ru: 'фокачча, индейка, рикотта-песто, груша, руккола' },
            p: '990', ph: ['p01']
          }
        ]
      },
      {
        id: 'soup',
        one: true,
        t: { sr: 'Potaž', en: 'Soups', ru: 'Суп' },
        items: [
          {
            n: { sr: 'Potaž od bundeve', en: 'Pumpkin Cream Soup', ru: 'Тыквенный крем-суп' },
            d: { sr: 'bundeva, krompir, šargarepa, crni luk, beli luk, pavlaka, semenke od bundeve, maslinovo ulje', en: 'pumpkin, potato, carrot, onion, garlic, cream, pumpkin seeds, olive oil', ru: 'тыква, картофель, морковь, репчатый лук, чеснок, сливки, тыквенные семечки, оливковое масло' },
            p: '550'
          }
        ]
      },
      {
        id: 'extras',
        t: { sr: 'Dodaci', en: 'Extras', ru: 'Добавки' },
        items: [
          { n: { sr: 'Jaje', en: 'Egg', ru: 'Яйцо' }, p: '120', ph: ['p19'] },
          { n: { sr: 'Grčki jogurt', en: 'Greek yogurt', ru: 'Греческий йогурт' }, p: '160', ph: ['p26'] },
          { n: { sr: 'Džem od jagode', en: 'Strawberry jam', ru: 'Клубничный джем' }, p: '160', ph: ['p32'] },
          { n: { sr: 'Džem od paradajza', en: 'Tomato jam', ru: 'Томатный джем' }, p: '160', ph: ['p25'] },
          { n: { sr: 'Sirni namaz', en: 'Cheese spread', ru: 'Сырный намаз' }, p: '160', ph: ['p31'] },
          { n: { sr: 'Gvakamole krem', en: 'Guacamole cream', ru: 'Крем из гуакамоле' }, p: '180', ph: ['p20'] },
          { n: { sr: 'Krompir hleb (kom)', en: 'Potato bread (piece)', ru: 'Картофельный хлеб (шт.)' }, p: '100', ph: ['p15'] },
          { n: { sr: 'Sirnik (kom)', en: 'Syrnik (piece)', ru: 'Сырник (шт.)' }, p: '180', ph: ['p28'] },
          { n: { sr: 'Tartin hleb (kom)', en: 'Tartine bread (piece)', ru: 'Хлеб тартин (шт.)' }, p: '180', ph: ['p27'] },
          { n: { sr: 'Ćureća šunka', en: 'Turkey ham', ru: 'Ветчина из индейки' }, p: '200', ph: ['p13'] },
          { n: { sr: 'Pršuta', en: 'Prosciutto', ru: 'Прошутто' }, p: '250', ph: ['p16'] },
          { n: { sr: 'Losos', en: 'Salmon', ru: 'Лосось' }, p: '400', ph: ['p17'] }
        ]
      }
    ]
  },
  {
    id: 'coffee-desserts',
    t: { sr: 'Kafa i dezerti', en: 'Coffee & Desserts', ru: 'Кофе и десерты' },
    sections: [
      {
        id: 'desserts',
        t: { sr: 'Dezerti', en: 'Desserts', ru: 'Десерты' },
        items: [
          {
            n: { sr: 'Medovik', en: 'Medovik (honey cake)', ru: 'Медовик' },
            d: { sr: 'brašno, med, jaja, šećer, mleko', en: 'flour, honey, eggs, sugar, milk', ru: 'мука, мёд, яйца, сахар, молоко' },
            p: '590', ph: ['p10']
          },
          {
            n: { sr: 'Banoffee', en: 'Banoffee', ru: 'Баноффи' },
            d: { sr: 'brašno, krem sir, banana, kondenzovano mleko, šećer, puter', en: 'flour, cream cheese, banana, condensed milk, sugar, butter', ru: 'мука, сливочный сыр, банан, сгущённое молоко, сахар, сливочное масло' },
            p: '590', ph: ['p07']
          },
          {
            n: { sr: 'Čizkejk sa limunom', en: 'Lemon Cheesecake', ru: 'Лимонный чизкейк' },
            d: { sr: 'brašno, limunov sok, mleko, šećer, krem sir, jaja', en: 'flour, lemon juice, milk, sugar, cream cheese, eggs', ru: 'мука, лимонный сок, молоко, сахар, сливочный сыр, яйца' },
            p: '590', ph: ['p06']
          },
          {
            n: { sr: 'Kolač sa jabukom', en: 'Apple Charlotte', ru: 'Яблочная шарлотка' },
            d: { sr: 'brašno, jabuke, šećer, cimet, limunov sok', en: 'flour, apples, sugar, cinnamon, lemon juice', ru: 'мука, яблоки, сахар, корица, лимонный сок' },
            p: '490', tags: ['vegan']
          },
          {
            n: { sr: 'Red Velvet', en: 'Red Velvet', ru: 'Красный бархат' },
            d: { sr: 'brašno, kakao, mleko, jaja', en: 'flour, cocoa, milk, eggs, red food coloring (powder)', ru: 'мука, какао, молоко, яйца' },
            p: '590'
          },
          {
            n: { sr: 'Mravinjak', en: 'Ant Hill Cake', ru: 'Муравейник' },
            d: { sr: 'brašno, mleko, šećer, jaja, orasi, čokolada', en: 'flour, milk, sugar, eggs, walnuts, chocolate', ru: 'мука, молоко, сахар, яйца, грецкие орехи, шоколад' },
            p: '490'
          },
          {
            n: { sr: 'Sirok', en: 'Sirok', ru: 'Сырок' },
            d: { sr: 'čokolada, mleko, šećer', en: 'chocolate, milk, sugar', ru: 'шоколад, молоко, сахар' },
            p: '490', ph: ['p09']
          },
          {
            n: { sr: 'Veganski čokoladni barovi', en: 'Vegan Chocolate Bars', ru: 'Веганские шоколадные батончики' },
            d: { sr: 'bez mleka, bez glutena, bez šećera, bez putera', en: 'lactose free, gluten free, sugar free, butter free', ru: 'без молока, без глютена, без сахара, без сливочного масла' },
            p: '490', ph: ['p02'] /* добавьте 'p03', 'p04', 'p05' когда появятся остальные фото */, tags: ['vegan']
          }
        ]
      },
      {
        id: 'coffee',
        t: { sr: 'Kafa', en: 'Coffee', ru: 'Кофе' },
        items: [
          { n: { sr: 'Espresso', en: 'Espresso', ru: 'Эспрессо' }, p: '250' },
          { n: { sr: 'Americano', en: 'Americano', ru: 'Американо' }, p: '250 / 290' },
          { n: { sr: 'Filter kafa', en: 'Filter coffee', ru: 'Фильтр-кофе' }, p: '250 / 350' },
          { n: { sr: 'Cappuccino', en: 'Cappuccino', ru: 'Капучино' }, p: '270 / 350' },
          { n: { sr: 'Latte', en: 'Latte', ru: 'Латте' }, p: '370' },
          { n: { sr: 'Flat White', en: 'Flat White', ru: 'Флэт уайт' }, p: '350' },
          { n: { sr: 'Espresso Tonik', en: 'Espresso Tonic', ru: 'Эспрессо-тоник' }, p: '380', ph: ['p33'] },
          { n: { sr: 'Bumble', en: 'Bumble', ru: 'Бамбл' }, p: '490', ph: ['p37'] },
          {
            n: { sr: 'Tropski Espresso Tonik', en: 'Tropical Espresso Tonic', ru: 'Тропический эспрессо-тоник' },
            d: { sr: 'pire od maline i marakuje, espreso, tonik', en: 'raspberry & passion fruit purée, espresso, tonic', ru: 'пюре из малины и маракуйи, эспрессо, тоник' },
            p: '450', ph: ['p34'], tags: ['new']
          },
          {
            n: { sr: 'Raf', en: 'Raf', ru: 'Раф' },
            d: { sr: 'Bourbon Vanilla Raf / Citrus Raf / Lavender Raf', en: 'Bourbon Vanilla / Citrus / Lavender', ru: 'бурбонская ваниль / цитрус / лаванда' },
            p: '380 / 450'
          }
        ]
      }
    ]
  },
  {
    id: 'drinks',
    t: { sr: 'Pića', en: 'Drinks', ru: 'Напитки' },
    sections: [
      {
        id: 'bar',
        panel: 'c3',
        t: { sr: ['Willow', 'Barski Specijali'], en: ['Willow', 'Bar Specials'], ru: ['Willow', 'Авторские напитки'] },
        items: [
          {
            n: { sr: 'Matcha / Hojicha Latte', en: 'Matcha / Hojicha Latte', ru: 'Матча / ходзича латте' },
            d: { sr: 'matcha / hojicha, mleko', en: 'matcha / hojicha, milk', ru: 'матча / ходзича, молоко' },
            p: '550', ph: ['p21']
          },
          {
            n: { sr: 'Matcha sa bobičastim voćem', en: 'Matcha with Berries', ru: 'Матча с ягодами' },
            d: { sr: 'matcha, kokosovo mleko, slatka pavlaka, pire od bobičastog voća', en: 'matcha, coconut milk, whipping cream, berry purée', ru: 'матча, кокосовое молоко, сливки, ягодное пюре' },
            p: '650', ph: ['p38']
          },
          {
            n: { sr: 'Matcha sa crnom ribizlom', en: 'Matcha with Black Currant', ru: 'Матча с чёрной смородиной' },
            d: { sr: 'matcha, kokosovo mleko, slatka pavlaka, crna ribizla', en: 'matcha, coconut milk, whipping cream, black currant', ru: 'матча, кокосовое молоко, сливки, чёрная смородина' },
            p: '670', ph: ['p36']
          },
          {
            n: { sr: 'Limunada sa crnom ribizlom i lavandom', en: 'Black Currant & Lavender Lemonade', ru: 'Лимонад с чёрной смородиной и лавандой' },
            d: { sr: 'crna ribizla, cvetovi lavande', en: 'black currant, lavender flowers', ru: 'чёрная смородина, цветки лаванды' },
            p: '450', ph: ['p40']
          },
          {
            n: { sr: 'Limunada sa đumbirom i krastavcem', en: 'Ginger & Cucumber Lemonade', ru: 'Лимонад с имбирём и огурцом' },
            d: { sr: 'sveži pire od krastavca, đumbir', en: 'fresh cucumber purée, ginger', ru: 'свежее огуречное пюре, имбирь' },
            p: '450', ph: ['p41']
          },
          {
            n: { sr: 'Limunada sa višnjom i ruzmarinom', en: 'Cherry & Rosemary Lemonade', ru: 'Лимонад с вишней и розмарином' },
            d: { sr: 'višnja, ruzmarin, dostupno i kao topli punč', en: 'cherry, rosemary, also available as a hot punch', ru: 'вишня, розмарин; можно в виде горячего пунша' },
            p: '450', ph: ['p42']
          }
        ]
      },
      {
        id: 'soft',
        t: { sr: 'Bezalkoholna pića', en: 'Soft drinks', ru: 'Безалкогольные напитки' },
        items: [
          { n: { sr: 'Coca-Cola / Coca-Cola Zero', en: 'Coca-Cola / Coca-Cola Zero', ru: 'Coca-Cola / Coca-Cola Zero' }, v: '0,25 l', p: '280' },
          { n: { sr: 'Rosa gazirana', en: 'Rosa sparkling water', ru: 'Rosa, газированная вода' }, v: '0,33 / 0,75 l', p: '210 / 290' },
          { n: { sr: 'Rosa', en: 'Rosa still water', ru: 'Rosa, негазированная вода' }, v: '0,33 / 0,75 l', p: '210 / 290' },
          { n: { sr: 'Orange Fresh Juice', en: 'Fresh orange juice', ru: 'Свежевыжатый апельсиновый сок' }, p: '420' },
          { n: { sr: 'Cocoa (Madre Cocoa)', en: 'Cocoa (Madre Cocoa)', ru: 'Какао (Madre Cocoa)' }, p: '370' },
          {
            n: { sr: 'Čaj', en: 'Tea', ru: 'Чай' },
            d: { sr: 'earl grey / assam / jasmine / milk oolong / sencha', en: 'earl grey / assam / jasmine / milk oolong / sencha', ru: 'эрл грей / ассам / жасмин / молочный улун / сенча' },
            p: '400'
          }
        ]
      },
      {
        id: 'alcohol',
        t: { sr: 'Alkoholna pića', en: 'Alcohol', ru: 'Алкоголь' },
        items: [
          { n: { sr: 'Heineken', en: 'Heineken', ru: 'Heineken' }, v: '0,25 l', p: '340' },
          { n: { sr: 'Kapuziner', en: 'Kapuziner', ru: 'Kapuziner' }, v: '0,5 l', p: '210 / 290' },
          { n: { sr: 'Belo vino Žuti Cvet', en: 'White wine Žuti Cvet', ru: 'Белое вино Žuti Cvet' }, v: '0,187 l', p: '440' },
          { n: { sr: 'Roze vino Barbara', en: 'Rosé wine Barbara', ru: 'Розовое вино Barbara' }, v: '0,187 l', p: '420' },
          { n: { sr: 'Crveno vino Kardaš', en: 'Red wine Kardaš', ru: 'Красное вино Kardaš' }, v: '0,187 l', p: '440' },
          { n: { sr: 'Rakija Zarić šljiva', en: 'Rakija Zarić, plum', ru: 'Ракия Zarić, сливовая' }, v: '0,033 l', p: '370' }
        ]
      },
      {
        id: 'beer',
        t: { sr: 'Pivo', en: 'Beer', ru: 'Пиво' },
        items: [
          { n: { sr: 'Kabinet Brka', en: 'Kabinet Brka', ru: 'Kabinet Brka' }, v: '0,33 l', p: '440' },
          { n: { sr: 'Kabinet Wanna Bee Lee', en: 'Kabinet Wanna Bee Lee', ru: 'Kabinet Wanna Bee Lee' }, v: '0,33 l', p: '440' }
        ]
      }
    ]
  }
];
