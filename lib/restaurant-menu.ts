import type { Locale } from './i18n'

export type MenuCategoryId =
  | 'breakfast'
  | 'soups'
  | 'salads'
  | 'mains'
  | 'desserts'
  | 'drinks'

export interface MenuItem {
  name: string
  price: string
  description?: string
}

export interface MenuCategory {
  id: MenuCategoryId
  title: string
  items: MenuItem[]
}

export interface RestaurantMenuLocale {
  heading: string
  allTab: string
  categories: MenuCategory[]
}

export const restaurantMenus: Record<Locale, RestaurantMenuLocale> = {
  uk: {
    heading: 'Меню ресторану',
    allTab: 'Усе меню',
    categories: [
      {
        id: 'breakfast',
        title: 'Сніданки',
        items: [
          {
            name: 'Яйця бенедикт з беконом',
            price: '195 ₴',
            description: 'ніжні яйця пашот на булочці з хрумким беконом та шовковистим соусом',
          },
          {
            name: 'Яйця бенедикт з лососем',
            price: '250 ₴',
            description: 'вишукане поєднання яєць пашот, слабосоленого лосося та сирного соусу',
          },
          {
            name: 'Омлет з беконом та овочами',
            price: '160 ₴',
            description: 'класичний ароматний омлет із скоринкою',
          },
          {
            name: 'Яєчня з сосисками та картоплею по-домашньому',
            price: '165 ₴',
            description: 'ситний та знайомий з дитинства сніданок',
          },
          { name: 'Вівсяна каша з грибами та яйцем пашот', price: '165 ₴' },
          { name: 'Вівсяна каша з горішками та журавлиною', price: '125 ₴' },
        ],
      },
      {
        id: 'soups',
        title: 'Перші страви',
        items: [
          {
            name: 'Ніжний грибний крем-суп',
            price: '175 ₴',
            description:
              'крем-суп із відбірних грибів та густих вершків, подається з обсмаженими печерицями, пармезаном та хрумкими злаковими сухариками',
          },
          {
            name: 'Бограч',
            price: '195 ₴',
            description: 'насичений і густий закарпатський суп з м\u2019ясом та паприкою',
          },
          {
            name: 'Грибна юшка',
            price: '180 ₴',
            description: 'ароматна грибна юшка з білих грибів',
          },
          {
            name: 'Карпатський борщ',
            price: '175 ₴',
            description: 'насичений традиційний борщ',
          },
        ],
      },
      {
        id: 'salads',
        title: 'Салати & свіжі закуски',
        items: [
          {
            name: 'Салат з буряка з карамельним соусом та автентичним сиром',
            price: '190 ₴',
            description:
              'печений солодкуватий буряк під карамельним акцентом у поєднанні з пікантним карпатським сиром',
          },
          {
            name: 'Салат з буряка з чорносливом, горішками та крафтовим сиром',
            price: '140 ₴',
            description:
              'ніжний буряк у поєднанні з чорносливом, хрумкими горішками та ароматним крафтовим сиром',
          },
          {
            name: 'Капуста квашена',
            price: '135 ₴',
            description: 'хрустка квашена капуста з домашньою олією',
          },
          { name: 'Салат овочевий', price: '145 ₴' },
          { name: 'Салат зі свіжої капусти', price: '115 ₴' },
        ],
      },
      {
        id: 'mains',
        title: 'Основні страви & гарніри',
        items: [
          {
            name: 'Шашлик свинячий (готовий)',
            price: '110 ₴ / 100 г',
            description: 'соковите м\u2019ясо з мангалу, подається з апетитною красивою подачею',
          },
          {
            name: 'Шашлик курячий (готовий)',
            price: '80 ₴ / 100 г',
            description: 'ніжне куряче філе з мангалу, гаряче та соковите',
          },
          {
            name: 'Запечена форель',
            price: '180 ₴ / 100 г',
            description:
              'ніжна карпатська форель, запечена до золотистої скоринки з ароматними травами та лимоном',
          },
          {
            name: 'Лоці-печене з карамелізованою цибулею',
            price: '160 ₴ / 100 г',
            description:
              'традиційна закарпатська страва із соковитої свинини під подушкою з ніжної карамелізованої цибулі',
          },
          {
            name: 'Деруни з грибною мачинкою',
            price: '205 ₴',
            description: 'пухкі картопляні деруни під духмяною грибною мачинкою',
          },
          { name: 'Деруни зі сметаною', price: '145 ₴' },
          {
            name: 'Курячий шніцель',
            price: '195 ₴',
            description: 'соковите куряче філе в хрусткій золотистій паніровці',
          },
          {
            name: 'Картопляне пюре',
            price: '95 ₴',
            description: 'ніжне домашнє пюре з вершковим маслом',
          },
          {
            name: 'Картопля по-гуцульськи',
            price: '145 ₴',
            description: 'картопля з духмяними спеціями та грудинкою',
          },
          {
            name: 'Паста «Полонини» з беконом та автентичним карпатським сиром',
            price: '180 ₴',
            description: 'ніжні спагеті з локальним сиром',
          },
        ],
      },
      {
        id: 'desserts',
        title: 'Десерти',
        items: [
          {
            name: 'Чізкейк домашній',
            price: '165 ₴',
            description: 'ніжний чізкейк з вершковою текстурою, що тане у роті',
          },
          {
            name: 'Шоколадний фондан з морозивом',
            price: '160 ₴',
            description:
              'теплий шоколадний кекс із рідкою гарячою серединкою та кулькою ніжного морозива',
          },
          {
            name: 'Вершкова панакота з вишневим соусом',
            price: '95 ₴',
            description: 'ніжний ванільно-вершковий десерт під домашньою поливкою з цілих ягід вишні',
          },
          {
            name: 'Млинці по-домашньому',
            price: '135 ₴',
            description: 'з вершковим маслом, сметанкою та ароматним медом',
          },
          {
            name: 'Сирнички з джемом та сметаною',
            price: '165 ₴',
            description: 'ніжні та пухкенькі, випечені з турботою',
          },
          { name: 'Млинці з вишнею', price: '165 ₴' },
          { name: 'Млинці з яблуком та сметаною', price: '165 ₴' },
          { name: 'Млинці з сиром та сметаною', price: '165 ₴' },
          {
            name: 'Горішки зі згущенкою (6 шт.)',
            price: '95 ₴',
            description: 'хрумке розсипчасте печиво з вареною згущенкою та цілим горішком',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Напої & хліб',
        items: [
          {
            name: 'Авторський чай «Обліпиха & імбир»',
            price: '65 ₴ / 95 ₴',
            description:
              'фірмовий напій саме для зимового відпочинку — зігрівальний імбир, яскрава обліпиха та свіжа м\u2019ята',
          },
          { name: 'Компот з лісових ягід', price: '50 ₴' },
          { name: 'Узвар', price: '45 ₴' },
          { name: 'Кава', price: '60 ₴' },
          { name: 'Чай', price: '55 ₴' },
          { name: 'Хліб білий / Бородінський', price: '15 ₴' },
        ],
      },
    ],
  },

  en: {
    heading: 'Restaurant Menu',
    allTab: 'Full Menu',
    categories: [
      {
        id: 'breakfast',
        title: 'Breakfasts',
        items: [
          {
            name: 'Eggs Benedict with Bacon',
            price: '195 ₴',
            description: 'poached eggs on a warm bun with crispy bacon and silky sauce',
          },
          {
            name: 'Eggs Benedict with Salmon',
            price: '250 ₴',
            description: 'delicate poached eggs, lightly cured salmon and rich cheese sauce',
          },
          {
            name: 'Omelette with Bacon & Vegetables',
            price: '160 ₴',
            description: 'classic aromatic omelette with a golden crust',
          },
          {
            name: 'Fried Eggs with Sausages & Homestyle Potatoes',
            price: '165 ₴',
            description: 'hearty, comforting childhood-style breakfast',
          },
          { name: 'Oatmeal with Mushrooms & Poached Egg', price: '165 ₴' },
          { name: 'Oatmeal with Nuts & Cranberries', price: '125 ₴' },
        ],
      },
      {
        id: 'soups',
        title: 'First Courses',
        items: [
          {
            name: 'Creamy Forest Mushroom Soup',
            price: '175 ₴',
            description:
              'velvety cream soup from selected mushrooms, served with sautéed champignons, parmesan and crispy grain croutons',
          },
          {
            name: 'Bograch',
            price: '195 ₴',
            description: 'rich traditional Transcarpathian meat and paprika soup',
          },
          {
            name: 'Wild Porcini Soup',
            price: '180 ₴',
            description: 'fragrant Carpathian white mushroom broth',
          },
          {
            name: 'Carpathian Borscht',
            price: '175 ₴',
            description: 'rich traditional Ukrainian borscht',
          },
        ],
      },
      {
        id: 'salads',
        title: 'Salads & Starters',
        items: [
          {
            name: 'Roasted Beet Salad with Caramel Sauce & Carpathian Cheese',
            price: '190 ₴',
            description: 'sweet roasted beet with a caramel glaze paired with savory local cheese',
          },
          {
            name: 'Beet Salad with Prunes, Walnuts & Craft Cheese',
            price: '140 ₴',
            description: 'tender beetroot with prunes, crunchy nuts and aromatic craft cheese',
          },
          {
            name: 'Sauerkraut with Homemade Oil',
            price: '135 ₴',
            description: 'crisp fermented cabbage dressed with aromatic house oil',
          },
          { name: 'Fresh Vegetable Salad', price: '145 ₴' },
          { name: 'Fresh Cabbage Salad', price: '115 ₴' },
        ],
      },
      {
        id: 'mains',
        title: 'Main Courses & Sides',
        items: [
          {
            name: 'Grilled Pork Shashlyk',
            price: '110 ₴ / 100 g',
            description: 'juicy charcoal-grilled pork served hot',
          },
          {
            name: 'Grilled Chicken Shashlyk',
            price: '80 ₴ / 100 g',
            description: 'tender chicken fillet straight from the grill',
          },
          {
            name: 'Baked Carpathian Trout',
            price: '180 ₴ / 100 g',
            description: 'tender trout baked to a golden crust with fragrant herbs and lemon',
          },
          {
            name: 'Lotsi Roast with Caramelized Onion',
            price: '160 ₴ / 100 g',
            description: 'traditional Transcarpathian pork roast under sweet caramelized onions',
          },
          {
            name: 'Potato Pancakes (Deruny) with Mushroom Sauce',
            price: '205 ₴',
            description: 'fluffy golden potato pancakes with creamy wild mushroom gravy',
          },
          { name: 'Potato Pancakes with Sour Cream', price: '145 ₴' },
          {
            name: 'Chicken Schnitzel',
            price: '195 ₴',
            description: 'juicy chicken breast in a crisp golden crust',
          },
          {
            name: 'Mashed Potatoes with Butter',
            price: '95 ₴',
            description: 'creamy homestyle potato purée with real butter',
          },
          {
            name: 'Hutsul-Style Potatoes',
            price: '145 ₴',
            description: 'roasted potatoes with aromatic spices and bacon',
          },
          {
            name: 'Pasta “Polonyny” with Bacon & Local Carpathian Cheese',
            price: '180 ₴',
            description: 'al dente spaghetti tossed with aged mountain cheese',
          },
        ],
      },
      {
        id: 'desserts',
        title: 'Desserts',
        items: [
          {
            name: 'Homemade Cheesecake',
            price: '165 ₴',
            description: 'velvety creamy cheesecake that melts in your mouth',
          },
          {
            name: 'Chocolate Fondant with Ice Cream',
            price: '160 ₴',
            description: 'warm chocolate cake with a molten center and a scoop of ice cream',
          },
          {
            name: 'Vanilla Panna Cotta with Cherry Sauce',
            price: '95 ₴',
            description: 'silky cream dessert topped with homemade whole-cherry compote',
          },
          {
            name: 'Homestyle Crepes',
            price: '135 ₴',
            description: 'served with butter, sour cream and fragrant honey',
          },
          {
            name: 'Syrnyky with Jam & Sour Cream',
            price: '165 ₴',
            description: 'fluffy sweet cottage-cheese pancakes baked with care',
          },
          { name: 'Crepes with Cherries', price: '165 ₴' },
          { name: 'Crepes with Apple & Sour Cream', price: '165 ₴' },
          { name: 'Crepes with Sweet Cheese & Sour Cream', price: '165 ₴' },
          {
            name: 'Walnut Cookies with Caramelized Milk (6 pcs)',
            price: '95 ₴',
            description: 'crisp shortbread shells filled with boiled condensed milk and whole walnuts',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Drinks & Bread',
        items: [
          {
            name: 'Signature Sea Buckthorn & Ginger Tea',
            price: '65 ₴ / 95 ₴',
            description: 'house winter warmer with fresh ginger, bright sea buckthorn and mint',
          },
          { name: 'Forest Berry Compote', price: '50 ₴' },
          { name: 'Traditional Dried Fruit Uzvar', price: '45 ₴' },
          { name: 'Coffee', price: '60 ₴' },
          { name: 'Tea', price: '55 ₴' },
          { name: 'White / Borodinsky Bread', price: '15 ₴' },
        ],
      },
    ],
  },

  ro: {
    heading: 'Meniul restaurantului',
    allTab: 'Tot meniul',
    categories: [
      {
        id: 'breakfast',
        title: 'Mic dejun',
        items: [
          {
            name: 'Ouă Benedict cu bacon',
            price: '195 ₴',
            description: 'ouă poșate pe chiflă caldă cu bacon crocant și sos catifelat',
          },
          {
            name: 'Ouă Benedict cu somon',
            price: '250 ₴',
            description: 'combinație rafinată de ouă poșate, somon ușor sărat și sos de brânză',
          },
          {
            name: 'Omletă cu bacon și legume',
            price: '160 ₴',
            description: 'omletă clasică aromată cu crustă aurie',
          },
          {
            name: 'Ouă ochiuri cu cârnăciori și cartofi de casă',
            price: '165 ₴',
            description: 'mic dejun sățios, cu gust familiar din copilărie',
          },
          { name: 'Terci de ovăz cu ciuperci și ou poșat', price: '165 ₴' },
          { name: 'Terci de ovăz cu nuci și merișoare', price: '125 ₴' },
        ],
      },
      {
        id: 'soups',
        title: 'Feluri întâi',
        items: [
          {
            name: 'Supă cremă fină de ciuperci',
            price: '175 ₴',
            description: 'cu smântână dulce, champignon rumenite, parmezan și crutoane crocante',
          },
          {
            name: 'Bograci',
            price: '195 ₴',
            description: 'supă transcarpatică bogată și consistentă cu carne și paprika',
          },
          {
            name: 'Ciorbă de hribi',
            price: '180 ₴',
            description: 'supă aromată din ciuperci albe de pădure',
          },
          {
            name: 'Borș carpatic',
            price: '175 ₴',
            description: 'borș tradițional bogat și aromat',
          },
        ],
      },
      {
        id: 'salads',
        title: 'Salate & aperitive',
        items: [
          {
            name: 'Salată de sfeclă cu sos caramel și brânză autentică',
            price: '190 ₴',
            description: 'sfeclă coaptă dulceagă cu accent de caramel și brânză carpatică picantă',
          },
          {
            name: 'Salată de sfeclă cu prune uscate, nuci și brânză artizanală',
            price: '140 ₴',
            description: 'sfeclă fragedă cu prune, nuci crocante și brânză aromată',
          },
          {
            name: 'Varză murată cu ulei de casă',
            price: '135 ₴',
            description: 'varză crocantă cu ulei aromat presat la rece',
          },
          { name: 'Salată de legume', price: '145 ₴' },
          { name: 'Salată de varză proaspătă', price: '115 ₴' },
        ],
      },
      {
        id: 'mains',
        title: 'Feluri principale & garnituri',
        items: [
          {
            name: 'Frigărui de porc la grătar',
            price: '110 ₴ / 100 g',
            description: 'carne suculentă pe jar, servită fierbinte',
          },
          {
            name: 'Frigărui de pui la grătar',
            price: '80 ₴ / 100 g',
            description: 'piept de pui fraged și suculent pe jar',
          },
          {
            name: 'Păstrăv la cuptor',
            price: '180 ₴ / 100 g',
            description: 'păstrăv carpatic copt până la crustă aurie cu ierburi aromate și lămâie',
          },
          {
            name: 'Loți-friptură cu ceapă caramelizată',
            price: '160 ₴ / 100 g',
            description: 'preparat tradițional transcarpatic de porc sub strat de ceapă caramelizată',
          },
          {
            name: 'Clătite de cartofi (Deruny) cu sos de ciuperci',
            price: '205 ₴',
            description: 'chifteluțe pufoase de cartofi în sos aromat de ciuperci',
          },
          { name: 'Clătite de cartofi cu smântână', price: '145 ₴' },
          {
            name: 'Șnițel de pui',
            price: '195 ₴',
            description: 'file de pui suculent în crustă crocantă aurie',
          },
          {
            name: 'Piure de cartofi cu unt',
            price: '95 ₴',
            description: 'piure fin de casă cu unt proaspăt',
          },
          {
            name: 'Cartofi în stil huțul',
            price: '145 ₴',
            description: 'cartofi rumeniți cu condimente aromate și costiță',
          },
          {
            name: 'Paste «Polonîny» cu bacon și brânză carpatică',
            price: '180 ₴',
            description: 'spaghete fine cu brânză locală autentică',
          },
        ],
      },
      {
        id: 'desserts',
        title: 'Deserturi',
        items: [
          {
            name: 'Cheesecake de casă',
            price: '165 ₴',
            description: 'cheesecake cremos și fin care se topește în gură',
          },
          {
            name: 'Fondant de ciocolată cu înghețată',
            price: '160 ₴',
            description: 'prăjitură caldă cu miez lichid de ciocolată și o cupă de înghețată',
          },
          {
            name: 'Panna cotta cu sos de vișine',
            price: '95 ₴',
            description: 'desert fin cu vanilie și frișcă sub topping de vișine întregi',
          },
          {
            name: 'Clătite de casă',
            price: '135 ₴',
            description: 'cu unt, smântână și miere aromată',
          },
          {
            name: 'Brânzoaice (Syrnyky) cu gem și smântână',
            price: '165 ₴',
            description: 'fragede și pufoase, coapte cu grijă',
          },
          { name: 'Clătite cu vișine', price: '165 ₴' },
          { name: 'Clătite cu măr și smântână', price: '165 ₴' },
          { name: 'Clătite cu brânză dulce și smântână', price: '165 ₴' },
          {
            name: 'Nuci umplute cu cremă de caramel (6 buc.)',
            price: '95 ₴',
            description: 'fursecuri fragede cu lapte condensat fiert și miez de nucă',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Băuturi & pâine',
        items: [
          {
            name: 'Ceai de autor «Cătină & ghimbir»',
            price: '65 ₴ / 95 ₴',
            description: 'băutura casei pentru zile reci — ghimbir încălzitor, cătină și mentă proaspătă',
          },
          { name: 'Compot de fructe de pădure', price: '50 ₴' },
          { name: 'Uzvar tradițional', price: '45 ₴' },
          { name: 'Cafea', price: '60 ₴' },
          { name: 'Ceai', price: '55 ₴' },
          { name: 'Pâine albă / Borodinsky', price: '15 ₴' },
        ],
      },
    ],
  },

  md: {
    heading: 'Meniul restaurantului',
    allTab: 'Tot meniul',
    categories: [
      {
        id: 'breakfast',
        title: 'Dejunuri',
        items: [
          {
            name: 'Ouă Benedict cu bacon',
            price: '195 ₴',
            description: 'ouă poșate pe chiflă caldă cu bacon crocant și sos mătăsos',
          },
          {
            name: 'Ouă Benedict cu somon',
            price: '250 ₴',
            description: 'ouă poșate, somon ușor sărat și sos fin de brânză',
          },
          {
            name: 'Omletă cu bacon și legume',
            price: '160 ₴',
            description: 'omletă clasică aromată cu crustă rumenă',
          },
          {
            name: 'Ouă prăjite cu cârnăciori și cartofi ca acasă',
            price: '165 ₴',
            description: 'dejun sățios cu gust familiar din copilărie',
          },
          { name: 'Terci de ovăz cu ciuperci și ou poșat', price: '165 ₴' },
          { name: 'Terci de ovăz cu nuci și merișoare', price: '125 ₴' },
        ],
      },
      {
        id: 'soups',
        title: 'Feluri întâi',
        items: [
          {
            name: 'Supă cremă fină de ciuperci',
            price: '175 ₴',
            description: 'cu frișcă naturală, ciuperci prăjite, parmezan și crutoane crocante',
          },
          {
            name: 'Bograci',
            price: '195 ₴',
            description: 'supă transcarpatică densă cu carne și boia',
          },
          {
            name: 'Zamă de hribi',
            price: '180 ₴',
            description: 'zamă aromată din ciuperci albe de pădure',
          },
          {
            name: 'Borș carpatic',
            price: '175 ₴',
            description: 'borș tradițional bogat și gustos',
          },
        ],
      },
      {
        id: 'salads',
        title: 'Salate & gustări',
        items: [
          {
            name: 'Salată de sfeclă cu sos caramel și brânză autentică',
            price: '190 ₴',
            description: 'sfeclă coaptă dulceagă cu glazură caramel și brânză carpatică',
          },
          {
            name: 'Salată de sfeclă cu prune uscate, nuci și brânză artizanală',
            price: '140 ₴',
            description: 'sfeclă fragedă cu prune uscate, nuci și brânză de casă',
          },
          {
            name: 'Varză murată cu ulei de casă',
            price: '135 ₴',
            description: 'varză crocantă cu ulei aromat de floarea-soarelui',
          },
          { name: 'Salată de legume', price: '145 ₴' },
          { name: 'Salată de varză proaspătă', price: '115 ₴' },
        ],
      },
      {
        id: 'mains',
        title: 'Bucate calde & garnituri',
        items: [
          {
            name: 'Frigărui de porc la grătar',
            price: '110 ₴ / 100 g',
            description: 'carne suculentă pe jar, servită apetisant',
          },
          {
            name: 'Frigărui de pui la grătar',
            price: '80 ₴ / 100 g',
            description: 'file de pui fraged și fierbinte de pe mangal',
          },
          {
            name: 'Păstrăv copt la cuptor',
            price: '180 ₴ / 100 g',
            description: 'păstrăv carpatic rumenit frumos cu ierburi și lămâie',
          },
          {
            name: 'Loți-friptură cu ceapă caramelizată',
            price: '160 ₴ / 100 g',
            description: 'bucate tradiționale din carne de porc sub ceapă caramelizată',
          },
          {
            name: 'Plăcințele de cartofi (Deruny) cu sos de ciuperci',
            price: '205 ₴',
            description: 'deruny pufoși sub sos aromat de ciuperci de pădure',
          },
          { name: 'Deruny cu smântână', price: '145 ₴' },
          {
            name: 'Șnițel de pui',
            price: '195 ₴',
            description: 'file suculent în panadă crocantă aurie',
          },
          {
            name: 'Piure de cartofi cu unt',
            price: '95 ₴',
            description: 'piure fin ca acasă cu unt natural',
          },
          {
            name: 'Cartofi în stil huțul',
            price: '145 ₴',
            description: 'cartofi cu mirodenii aromate și costiță',
          },
          {
            name: 'Paste «Polonîny» cu bacon și brânză carpatică',
            price: '180 ₴',
            description: 'spaghete fine cu brânză locală din Carpați',
          },
        ],
      },
      {
        id: 'desserts',
        title: 'Deserturi',
        items: [
          {
            name: 'Cheesecake de casă',
            price: '165 ₴',
            description: 'cheesecake fin cu textură cremoasă',
          },
          {
            name: 'Fondant de ciocolată cu înghețată',
            price: '160 ₴',
            description: 'chec cald cu mijloc fierbinte de ciocolată și înghețată',
          },
          {
            name: 'Panna cotta cu sos de vișine',
            price: '95 ₴',
            description: 'desert fin de vanilie cu dulceață de vișine întregi',
          },
          {
            name: 'Clătite ca acasă',
            price: '135 ₴',
            description: 'cu unt, smântână și miere parfumată',
          },
          {
            name: 'Brânzoaice cu dulceață și smântână',
            price: '165 ₴',
            description: 'pufoase și rumene, coapte cu grijă',
          },
          { name: 'Clătite cu vișine', price: '165 ₴' },
          { name: 'Clătite cu mere și smântână', price: '165 ₴' },
          { name: 'Clătite cu brânză și smântână', price: '165 ₴' },
          {
            name: 'Nuci cu lapte condensat fiert (6 buc.)',
            price: '95 ₴',
            description: 'biscuiți crocanți umpluți cu cremă caramel și nucă întreagă',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Băuturi & pâine',
        items: [
          {
            name: 'Ceai de autor «Cătină & ghimbir»',
            price: '65 ₴ / 95 ₴',
            description: 'băutură caldă de iarnă cu ghimbir, cătină și mentă proaspătă',
          },
          { name: 'Compot din fructe de pădure', price: '50 ₴' },
          { name: 'Uzvar', price: '45 ₴' },
          { name: 'Cafea', price: '60 ₴' },
          { name: 'Ceai', price: '55 ₴' },
          { name: 'Pâine albă / Borodinsky', price: '15 ₴' },
        ],
      },
    ],
  },

  pl: {
    heading: 'Menu restauracji',
    allTab: 'Całe menu',
    categories: [
      {
        id: 'breakfast',
        title: 'Śniadania',
        items: [
          {
            name: 'Jajka po benedyktyńsku z bekonem',
            price: '195 ₴',
            description: 'delikatne jajka w koszulce na bułeczce z chrupiącym bekonem i sosem',
          },
          {
            name: 'Jajka po benedyktyńsku z łososiem',
            price: '250 ₴',
            description: 'jajka w koszulce, lekko solony łosoś i aksamitny sos serowy',
          },
          {
            name: 'Omlet z bekonem i warzywami',
            price: '160 ₴',
            description: 'klasyczny aromatyczny omlet ze złocistą skórką',
          },
          {
            name: 'Jajecznica z kiełbaskami i domowymi ziemniakami',
            price: '165 ₴',
            description: 'sycące śniadanie o domowym smaku dzieciństwa',
          },
          { name: 'Owsianka z grzybami i jajkiem w koszulce', price: '165 ₴' },
          { name: 'Owsianka z orzechami i żurawiną', price: '125 ₴' },
        ],
      },
      {
        id: 'soups',
        title: 'Zupy',
        items: [
          {
            name: 'Aksamitny krem z grzybów',
            price: '175 ₴',
            description:
              'z wyselekcjonowanych grzybów i gęstej śmietanki, z pieczarkami, parmezanem i grzankami',
          },
          {
            name: 'Bogracz',
            price: '195 ₴',
            description: 'esencjonalna zakarpacka zupa gulaszowa z mięsem i papryką',
          },
          {
            name: 'Zupa z prawdziwków',
            price: '180 ₴',
            description: 'aromatyczna zupa grzybowa z borowików karpackich',
          },
          {
            name: 'Barszcz karpacki',
            price: '175 ₴',
            description: 'tradycyjny, bogaty w smaku barszcz',
          },
        ],
      },
      {
        id: 'salads',
        title: 'Sałatki i przekąski',
        items: [
          {
            name: 'Sałatka z buraka z sosem karmelowym i serem karpackim',
            price: '190 ₴',
            description: 'pieczony słodkawy burak z karmelem i wyrazistym lokalnym serem',
          },
          {
            name: 'Sałatka z buraka ze śliwką, orzechami i serem kraftowym',
            price: '140 ₴',
            description: 'delikatny burak z suszoną śliwką, chrupiącymi orzechami i serem',
          },
          {
            name: 'Kapusta kiszona z domowym olejem',
            price: '135 ₴',
            description: 'chrupiąca kiszona kapusta z aromatycznym olejem',
          },
          { name: 'Sałatka warzywna', price: '145 ₴' },
          { name: 'Surówka ze świeżej kapusty', price: '115 ₴' },
        ],
      },
      {
        id: 'mains',
        title: 'Dania główne i dodatki',
        items: [
          {
            name: 'Szaszłyk wieprzowy z rusztu',
            price: '110 ₴ / 100 g',
            description: 'soczyste mięso prosto z grilla',
          },
          {
            name: 'Szaszłyk drobiowy z rusztu',
            price: '80 ₴ / 100 g',
            description: 'delikatny filet z kurczaka prosto z ognia',
          },
          {
            name: 'Pieczony pstrąg karpacki',
            price: '180 ₴ / 100 g',
            description: 'delikatny pstrąg pieczony na złoto z ziołami i cytryną',
          },
          {
            name: 'Pieczeń Loci z karmelizowaną cebulą',
            price: '160 ₴ / 100 g',
            description: 'tradycyjne danie zakarpackie z soczystej wieprzowiny pod cebulką',
          },
          {
            name: 'Placki ziemniaczane (Deruny) z sosem grzybowym',
            price: '205 ₴',
            description: 'puszyste placki ziemniaczane w aromatycznym sosie grzybowym',
          },
          { name: 'Placki ziemniaczane ze śmietaną', price: '145 ₴' },
          {
            name: 'Sznycel drobiowy',
            price: '195 ₴',
            description: 'soczysty filet z kurczaka w chrupiącej złocistej panierce',
          },
          {
            name: 'Purée ziemniaczane z masłem',
            price: '95 ₴',
            description: 'aksamitne domowe purée z prawdziwym masłem',
          },
          {
            name: 'Ziemniaki po huculsku',
            price: '145 ₴',
            description: 'pieczone ziemniaki z aromatycznymi przyprawami i boczkiem',
          },
          {
            name: 'Makaron «Połoniny» z bekonem i karpackim serem',
            price: '180 ₴',
            description: 'delikatne spaghetti z autentycznym górskim serem',
          },
        ],
      },
      {
        id: 'desserts',
        title: 'Desery',
        items: [
          {
            name: 'Sernik domowy',
            price: '165 ₴',
            description: 'delikatny kremowy sernik rozpływający się w ustach',
          },
          {
            name: 'Fondant czekoladowy z lodami',
            price: '160 ₴',
            description: 'ciepłe ciastko czekoladowe z płynnym środkiem i gałką lodów',
          },
          {
            name: 'Śmietankowa panna cotta z sosem wiśniowym',
            price: '95 ₴',
            description: 'deser waniliowo-śmietankowy z domową polewą z całych wiśni',
          },
          {
            name: 'Naleśniki domowe',
            price: '135 ₴',
            description: 'z masłem, śmietanką i aromatycznym miodem',
          },
          {
            name: 'Serniczki z dżemem i śmietaną',
            price: '165 ₴',
            description: 'puszyste placuszki twarogowe wypiekane z troską',
          },
          { name: 'Naleśniki z wiśniami', price: '165 ₴' },
          { name: 'Naleśniki z jabłkiem i śmietaną', price: '165 ₴' },
          { name: 'Naleśniki z twarogiem i śmietaną', price: '165 ₴' },
          {
            name: 'Orzeszki z masą kajmakową (6 szt.)',
            price: '95 ₴',
            description: 'kruche ciasteczka z gotowanym mlekiem skondensowanym i orzechem',
          },
        ],
      },
      {
        id: 'drinks',
        title: 'Napoje i pieczywo',
        items: [
          {
            name: 'Autorska herbata «Rokitnik & imbir»',
            price: '65 ₴ / 95 ₴',
            description: 'firmowy rozgrzewający napój na zimę z imbirem, rokitnikiem i miętą',
          },
          { name: 'Kompot z owoców leśnych', price: '50 ₴' },
          { name: 'Tradycyjny kompot z suszu (Uzwar)', price: '45 ₴' },
          { name: 'Kawa', price: '60 ₴' },
          { name: 'Herbata', price: '55 ₴' },
          { name: 'Chleb biały / Borodiński', price: '15 ₴' },
        ],
      },
    ],
  },
}
