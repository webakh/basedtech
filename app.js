"use strict";

const APP_VERSION="4.3";

/*
  BASEDTECH DATABASE
  price — ориентировочная цена базовой версии в рублях.
  Сегменты — ориентировочная классификация.
*/
const phones=[
{id:1,brand:"Apple",name:"iPhone 16",category:"apple",segment:"flagship",img:1,tag:"Apple",price:70000,year:2024,
 chip:"Apple A18",screen:"6.1″ OLED Super Retina XDR, 2556×1179",hz:"60 Гц",
 camera:"48 МП основная + 12 МП ультраширокая",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП",
 battery:"3561 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe до 25 Вт, Qi2",
 os:"iOS",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"170 г",thick:"7,8 мм",
 extra:"Dynamic Island, Face ID, кнопка «Камера», Ceramic Shield.",
 description:"Компактный смартфон Apple с мощным чипом и качественной камерой."},
{id:2,brand:"Apple",name:"iPhone 17",category:"apple",segment:"flagship",img:2,tag:"Новое поколение",price:89000,year:2025,
 chip:"Apple A19",screen:"6.3″ OLED Super Retina XDR, 2622×1206",hz:"120 Гц ProMotion",
 camera:"48 МП основная + 48 МП ультраширокая",video:"4K 60 к/с, Dolby Vision",selfie:"18 МП Center Stage",
 battery:"3692 мА·ч",charge:"USB-C, 50% за 20 мин (адаптер 40 Вт)",wireless:"MagSafe до 25 Вт, Qi2.2",
 os:"iOS",memory:"8 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"177 г",thick:"7,95 мм",
 extra:"Dynamic Island, Ceramic Shield 2, Always-On дисплей.",
 description:"Новое поколение базового iPhone с плавным 120 Гц экраном."},
{id:3,brand:"Apple",name:"iPhone 17 Pro",category:"apple",segment:"flagship",img:3,tag:"Pro",price:111000,year:2025,
 chip:"Apple A19 Pro",screen:"6.3″ OLED Super Retina XDR, 2622×1206",hz:"120 Гц ProMotion",
 camera:"Три модуля по 48 МП, телевик 4x",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП Center Stage",
 battery:"до 4252 мА·ч (версия с eSIM)",charge:"USB-C, 50% за 20 мин (адаптер 40 Вт)",wireless:"MagSafe до 25 Вт, Qi2.2",
 os:"iOS",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"204 г",thick:"8,75 мм",
 extra:"Алюминиевый unibody, испарительная камера охлаждения, LiDAR.",
 description:"Флагман Apple для фотографии, видео и высокой производительности."},
{id:4,brand:"Samsung",name:"Galaxy A16 5G",category:"android",segment:"budget",img:4,tag:"Доступный",price:17000,year:2024,
 chip:"Exynos 1330 или Dimensity 6300",screen:"6.7″ Super AMOLED, 2340×1080",hz:"90 Гц",
 camera:"50 МП + 5 МП + 2 МП",video:"Full HD 30 к/с",selfie:"13 МП",
 battery:"5000 мА·ч",charge:"25 Вт",wireless:"Нет",
 os:"Android / One UI",memory:"4–8 ГБ RAM; 128/256 ГБ",ip:"IP54",weight:"200 г",thick:"7,9 мм",
 extra:"Слот microSD, до 6 лет обновлений Android.",
 description:"Доступный Samsung с AMOLED-дисплеем и большой батареей."},
{id:5,brand:"Samsung",name:"Galaxy A56 5G",category:"android",segment:"mid",img:5,tag:"Средний класс",price:35000,year:2025,
 chip:"Exynos 1580",screen:"6.7″ Super AMOLED, 2340×1080",hz:"120 Гц",
 camera:"50 МП + 12 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / One UI",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP67",weight:"198 г",thick:"7,4 мм",
 extra:"Оптическая стабилизация, функции Awesome Intelligence.",
 description:"Сбалансированный смартфон с ярким экраном и долгой поддержкой."},
{id:6,brand:"Samsung",name:"Galaxy S25 Ultra",category:"android",segment:"flagship",img:6,tag:"Флагман",price:71000,year:2025,
 chip:"Snapdragon 8 Elite for Galaxy",screen:"6.9″ Dynamic AMOLED 2X, 3120×1440",hz:"1–120 Гц",
 camera:"200 + 50 + 50 + 10 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"45 Вт",wireless:"15 Вт",
 os:"Android / One UI",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"218 г",thick:"8,2 мм",
 extra:"S Pen, Galaxy AI, титановая рамка, 7 лет обновлений.",
 description:"Флагман Samsung с большим экраном, стилусом и продвинутыми камерами."},
{id:7,brand:"Vivo",name:"Vivo V50",category:"android",segment:"mid",img:7,tag:"Портреты",price:38000,year:2025,
 chip:"Snapdragon 7 Gen 3",screen:"6.77″ AMOLED, изогнутый, 2392×1080",hz:"120 Гц",
 camera:"50 МП основная + 50 МП ультраширокая",video:"4K 30 к/с",selfie:"50 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / Funtouch OS",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69",weight:"189 г",thick:"7,39 мм",
 extra:"Оптическая стабилизация, ZEISS-портретные эффекты, Aura Light.",
 description:"Тонкий смартфон с акцентом на портретную съёмку и автономность."},
{id:8,brand:"Vivo",name:"Vivo X200 Pro",category:"android",segment:"flagship",img:8,tag:"Флагман",price:85000,year:2024,
 chip:"MediaTek Dimensity 9400",screen:"6.78″ LTPO AMOLED, 2800×1260",hz:"1–120 Гц",
 camera:"50 + 50 + 200 МП, перископ 3,7x",video:"4K 120 к/с, Dolby Vision",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"30 Вт",
 os:"Android / Funtouch OS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"223 г",thick:"8,2 мм",
 extra:"Оптика ZEISS, чип обработки изображений V3+.",
 description:"Флагман Vivo с мощной камерной системой и перископом."},
{id:9,brand:"Motorola",name:"Moto G86",category:"android",segment:"budget",img:9,tag:"Бюджетный",price:25000,year:2025,
 chip:"MediaTek Dimensity 7300",screen:"6.67″ pOLED, 2712×1220",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 30 к/с",selfie:"32 МП",
 battery:"5200 мА·ч",charge:"30 Вт",wireless:"Нет",
 os:"Android / Hello UX",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"185 г",thick:"7,8 мм",
 extra:"Корпус с эко-кожей, стереодинамики Dolby Atmos.",
 description:"Недорогой смартфон с качественным OLED-экраном и защитой."},
{id:10,brand:"Motorola",name:"Edge 60 Pro",category:"android",segment:"mid",img:10,tag:"Средний класс",price:40000,year:2025,
 chip:"MediaTek Dimensity 8350",screen:"6.7″ pOLED, изогнутый, 2712×1220",hz:"120 Гц",
 camera:"50 + 50 + 10 МП, телевик 3x",video:"4K 30 к/с",selfie:"50 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"15 Вт",
 os:"Android / Hello UX",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"186 г",thick:"8,2 мм",
 extra:"Pantone-цвета, функции moto ai.",
 description:"Стильный Motorola с хорошим экраном и телеобъективом."},
{id:11,brand:"OPPO",name:"OPPO A5 Pro 5G",category:"android",segment:"budget",img:11,tag:"Прочный",price:20000,year:2025,
 chip:"MediaTek Dimensity 6300",screen:"6.67″ LCD, 1604×720",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"Full HD 30 к/с",selfie:"8 МП",
 battery:"5800 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / ColorOS",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP66/IP68/IP69",weight:"194 г",thick:"7,8 мм",
 extra:"Ударопрочный корпус, режим работы в перчатках.",
 description:"Доступный смартфон с упором на прочность и автономность."},
{id:12,brand:"OPPO",name:"OPPO Reno13 Pro",category:"android",segment:"mid",img:12,tag:"Портреты",price:45000,year:2024,
 chip:"MediaTek Dimensity 8350",screen:"6.83″ AMOLED, 2800×1272",hz:"120 Гц",
 camera:"50 + 50 + 8 МП, телевик 3,5x",video:"4K 60 к/с",selfie:"50 МП",
 battery:"5800 мА·ч",charge:"80 Вт",wireless:"Нет (в глобальной версии)",
 os:"Android / ColorOS",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69",weight:"195 г",thick:"7,6 мм",
 extra:"Съёмка под водой, ИИ-редактор фото.",
 description:"Среднебюджетный камерофон с портретными возможностями."},
{id:13,brand:"OPPO",name:"OPPO Find X8 Pro",category:"android",segment:"flagship",img:13,tag:"Флагман",price:95000,year:2024,
 chip:"MediaTek Dimensity 9400",screen:"6.78″ LTPO AMOLED, 2780×1264",hz:"1–120 Гц",
 camera:"Четыре камеры по 50 МП, 2 перископа",video:"4K 60 к/с, Dolby Vision",selfie:"32 МП",
 battery:"5910 мА·ч",charge:"80 Вт",wireless:"50 Вт",
 os:"Android / ColorOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"215 г",thick:"8,2 мм",
 extra:"Оптика Hasselblad, кнопка Quick Button.",
 description:"Премиальный смартфон с универсальной камерной системой."},
{id:14,brand:"OnePlus",name:"OnePlus Nord CE5",category:"android",segment:"mid",img:14,tag:"Баланс",price:31000,year:2025,
 chip:"MediaTek Dimensity 8350 Apex",screen:"6.77″ AMOLED, 2392×1080",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"16 МП",
 battery:"5200 мА·ч (в индийской версии 7100)",charge:"80 Вт",wireless:"Нет",
 os:"Android / OxygenOS",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"199 г",thick:"8,2 мм",
 extra:"Обходная зарядка в играх, конфигурации батареи отличаются по рынкам.",
 description:"Доступный OnePlus с быстрой зарядкой и производительным чипом."},
{id:15,brand:"OnePlus",name:"OnePlus 13",category:"android",segment:"flagship",img:15,tag:"Флагман",price:56000,year:2024,
 chip:"Snapdragon 8 Elite",screen:"6.82″ LTPO AMOLED, 3168×1440",hz:"1–120 Гц",
 camera:"50 + 50 + 50 МП, телевик 3x",video:"8K 30 к/с, 4K 60 к/с Dolby Vision",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"100 Вт",wireless:"50 Вт",
 os:"Android / OxygenOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"213 г",thick:"8,5 мм",
 extra:"Оптика Hasselblad, ультразвуковой сканер отпечатков.",
 description:"Мощный флагман с универсальными камерами и быстрой зарядкой."},
{id:16,brand:"POCO",name:"POCO M7 Pro 5G",category:"android",segment:"budget",img:16,tag:"Бюджет",price:20000,year:2024,
 chip:"MediaTek Dimensity 7025 Ultra",screen:"6.67″ AMOLED, 2400×1080",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"Full HD 30 к/с",selfie:"20 МП",
 battery:"5110 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"6/8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"190 г",thick:"8 мм",
 extra:"Оптическая стабилизация основной камеры, стереодинамики.",
 description:"Недорогой POCO с AMOLED-экраном и 5G."},
{id:17,brand:"POCO",name:"POCO X7 Pro",category:"android",segment:"mid",img:17,tag:"Производительность",price:32000,year:2025,
 chip:"MediaTek Dimensity 8400-Ultra",screen:"6.67″ AMOLED, 2712×1220",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"20 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69",weight:"195 г",thick:"8,3 мм",
 extra:"Производительный графический ускоритель, система охлаждения.",
 description:"Мощный смартфон среднего класса для игр и повседневных задач."},
{id:18,brand:"realme",name:"realme C75",category:"android",segment:"budget",img:18,tag:"Бюджет",price:14000,year:2024,
 chip:"MediaTek Helio G92 Max",screen:"6.72″ IPS LCD, 2400×1080",hz:"90 Гц",
 camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"8 МП",
 battery:"6000 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / realme UI",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP69",weight:"196 г",thick:"8 мм",
 extra:"Прочный корпус, обратная проводная зарядка.",
 description:"Практичный смартфон с большой батареей и доступной ценой."},
{id:19,brand:"realme",name:"realme 14 Pro+",category:"android",segment:"mid",img:19,tag:"Камера",price:38000,year:2025,
 chip:"Snapdragon 7s Gen 3",screen:"6.83″ OLED, 2800×1272",hz:"120 Гц",
 camera:"50 + 50 + 8 МП, перископ 3x",video:"4K 30 к/с",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"80 Вт",wireless:"Нет",
 os:"Android / realme UI",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP66/IP68/IP69",weight:"194 г",thick:"8 мм",
 extra:"Корпус, меняющий цвет от холода.",
 description:"Смартфон среднего класса с перископической камерой."},
{id:20,brand:"Redmi",name:"Redmi 14C",category:"android",segment:"budget",img:20,tag:"Начальный уровень",price:10000,year:2024,
 chip:"MediaTek Helio G81 Ultra",screen:"6.88″ IPS LCD, 1640×720",hz:"120 Гц",
 camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"13 МП",
 battery:"5160 мА·ч",charge:"18 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"4/6/8 ГБ RAM; 128/256 ГБ",ip:"Защита от брызг (без IP-рейтинга)",weight:"204 г",thick:"8,2 мм",
 extra:"Слот microSD, большой экран, разъём 3,5 мм.",
 description:"Простой смартфон для общения, видео и повседневных задач."},
{id:21,brand:"Redmi",name:"Redmi Note 14 Pro 5G",category:"android",segment:"mid",img:21,tag:"Средний класс",price:28000,year:2024,
 chip:"MediaTek Dimensity 7300-Ultra",screen:"6.67″ AMOLED, 2712×1220",hz:"120 Гц",
 camera:"200 + 8 + 2 МП",video:"4K 30 к/с",selfie:"20 МП",
 battery:"5110 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"190 г",thick:"8,4 мм",
 extra:"OIS, стекло Gorilla Glass Victus 2, ИК-порт.",
 description:"Популярный средний класс с камерой высокого разрешения."},
{id:22,brand:"iQOO",name:"iQOO Z10",category:"android",segment:"mid",img:22,tag:"Автономность",price:25000,year:2025,
 chip:"Snapdragon 7s Gen 3",screen:"6.77″ AMOLED, изогнутый, 2392×1080",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"4K 30 к/с",selfie:"32 МП",
 battery:"7300 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / Funtouch OS",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"Защита от брызг, MIL-STD-810H",weight:"199 г",thick:"7,9 мм",
 extra:"Огромная батарея в тонком корпусе, версия для индийского рынка.",
 description:"Смартфон с упором на длительную работу без подзарядки."},
{id:23,brand:"iQOO",name:"iQOO Neo10",category:"android",segment:"flagship",img:23,tag:"Игровой",price:35000,year:2024,
 chip:"Snapdragon 8 Gen 3",screen:"6.78″ AMOLED, 2800×1260",hz:"144 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"16 МП",
 battery:"6100 мА·ч",charge:"120 Вт",wireless:"Нет",
 os:"Android / OriginOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"Без IP-рейтинга",weight:"199 г",thick:"8 мм",
 extra:"Игровой чип Q2, ориентир на китайскую версию устройства.",
 description:"Производительный смартфон для игр с быстрой зарядкой."},
{id:24,brand:"Xiaomi",name:"Xiaomi 15T",category:"android",segment:"mid",img:24,tag:"Универсальный",price:42000,year:2025,
 chip:"MediaTek Dimensity 8400-Ultra",screen:"6.83″ AMOLED, 2772×1280",hz:"120 Гц",
 camera:"50 + 50 + 12 МП, телевик 2x",video:"4K 60 к/с",selfie:"32 МП",
 battery:"5500 мА·ч",charge:"67 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"194 г",thick:"7,5 мм",
 extra:"Оптика Leica, телеобъектив 2x, защита IP68.",
 description:"Сбалансированный Xiaomi с большим экраном и универсальной камерой."},
{id:25,brand:"Xiaomi",name:"Xiaomi 15 Ultra",category:"android",segment:"flagship",img:25,tag:"Leica Ultra",price:91000,year:2025,
 chip:"Snapdragon 8 Elite",screen:"6.73″ LTPO AMOLED, 3200×1440",hz:"1–120 Гц",
 camera:"50 + 50 + 50 + 200 МП, 1″ сенсор",video:"8K 30 к/с, 4K 120 к/с",selfie:"32 МП",
 battery:"5410 мА·ч",charge:"90 Вт",wireless:"80 Вт",
 os:"Android / HyperOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"226 г",thick:"9,4 мм",
 extra:"Leica, перископический телеобъектив 4,3x, фото-кит.",
 description:"Флагманский камерофон с большим модулем камер Leica."},
{id:26,brand:"Apple",name:"iPhone 18 Pro",category:"apple",segment:"flagship",img:null,tag:"Флагман 2026",price:145000,year:2026,
 chip:"Apple A20 Pro",screen:"6.3″ OLED Super Retina XDR, 2622×1206",hz:"120 Гц ProMotion",
 camera:"48 + 48 + 48 МП, телевик 4x",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП",
 battery:"4056 мА·ч (версия только с eSIM — 4288)",charge:"USB-C, 50% за 15 мин (адаптер 60 Вт)",wireless:"MagSafe и Qi2 до 25 Вт",
 os:"iOS 27",memory:"256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ",ip:"IP68",weight:"211 г",thick:"8,75 мм",
 extra:"Dynamic Island, ProMotion, Ceramic Shield 2.",
 description:"Компактный профессиональный флагман Apple 2026 года."},
{id:27,brand:"Apple",name:"iPhone 18 Pro Max",category:"apple",segment:"flagship",img:null,tag:"Большой флагман",price:144000,year:2026,
 chip:"Apple A20 Pro",screen:"6.9″ OLED Super Retina XDR, 2868×1320",hz:"120 Гц ProMotion",
 camera:"48 + 48 + 48 МП, телевик 4x",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП",
 battery:"5391 мА·ч (версия только с eSIM — 5567)",charge:"USB-C, 50% за 15 мин (адаптер 60 Вт)",wireless:"MagSafe и Qi2 до 25 Вт",
 os:"iOS 27",memory:"256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ",ip:"IP68",weight:"249 г",thick:"8,75 мм",
 extra:"ProMotion, Ceramic Shield 2, Apple Intelligence.",
 description:"Максимальная версия профессионального iPhone."},
{id:28,brand:"Xiaomi",name:"Xiaomi 17 Ultra",category:"android",segment:"flagship",img:28,tag:"Leica Ultra",price:119000,year:2025,
 chip:"Snapdragon 8 Elite Gen 5",screen:"6.9″ HyperRGB LTPO OLED, 1200×2608",hz:"1–120 Гц",
 camera:"50 + 200 + 50 МП",video:"8K 30 к/с, 4K 120 к/с, Dolby Vision",selfie:"50 МП (автофокус)",
 battery:"6000 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",
 os:"Android / HyperOS",memory:"16 ГБ RAM; 512 ГБ / 1 ТБ",ip:"IP68",weight:"218,4 г",thick:"8,29 мм",
 extra:"Leica, перископический телеобъектив.",
 description:"Флагманский камерофон Xiaomi с оптикой Leica."},
{id:29,brand:"Vivo",name:"Vivo X300 Ultra",category:"android",segment:"flagship",img:29,tag:"ZEISS Camera",price:120000,year:2026,
 chip:"Snapdragon 8 Elite Gen 5",screen:"6.82″ LTPO AMOLED, 3168×1440",hz:"144 Гц",
 camera:"200 + 50 + 200 + 5 МП",video:"4K 120 к/с, Dolby Vision",selfie:"50 МП",
 battery:"6600 мА·ч",charge:"100 Вт",wireless:"40 Вт",
 os:"Android 16 / OriginOS 6",memory:"16 ГБ RAM; 512 ГБ / 1 ТБ",ip:"IP68/IP69",weight:"232 г",thick:"8,19 мм",
 extra:"Оптика ZEISS, перископический телеобъектив 200 МП.",
 description:"Флагман vivo с продвинутой системой камер ZEISS."},
{id:30,brand:"Samsung",name:"Galaxy S26 Ultra",category:"android",segment:"flagship",img:30,tag:"Galaxy AI",price:101000,year:2026,
 chip:"Snapdragon 8 Elite Gen 5 for Galaxy",screen:"6.9″ Dynamic AMOLED 2X, 3120×1440",hz:"1–120 Гц",
 camera:"200 + 50 + 10 + 50 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"60 Вт",wireless:"25 Вт (Qi2.2)",
 os:"Android 16 / One UI",memory:"12/16 ГБ RAM; 256/512 ГБ / 1 ТБ",ip:"IP68",weight:"214 г",thick:"7,9 мм",
 extra:"S Pen, Galaxy AI, 5-кратный оптический зум, Privacy Display.",
 description:"Топовый смартфон Samsung с универсальной камерой."},
{id:31,brand:"OPPO",name:"OPPO Find X10",category:"android",segment:"flagship",img:31,tag:"Hasselblad Camera",price:140000,year:2026,
 chip:"MediaTek Dimensity 9600M",screen:"6.59″ LTPO AMOLED, 2768×1272",hz:"1–144 Гц",
 camera:"200 + 200 МП (телевик 2,8x) + 50 МП",video:"8K 30 к/с, 4K 120 к/с, Dolby Vision",selfie:"50 МП",
 battery:"8000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"50 Вт",
 os:"Android 17 / ColorOS 17",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68 / IP69",weight:"216 г",thick:"8,35 мм",
 extra:"Оптика Hasselblad.",
 description:"Камерофон OPPO с двумя 200-мегапиксельными камерами."},
{id:32,brand:"OPPO",name:"OPPO Find X10 Pro Max",category:"android",segment:"flagship",img:32,tag:"Triple 200 MP",price:145000,year:2026,
 chip:"MediaTek Dimensity 9600 Pro",screen:"6.78″ LTPO AMOLED, 1272×2772",hz:"1–144 Гц",
 camera:"200 + 200 + 200 МП",video:"8K 30 к/с, 4K 120 к/с, Dolby Vision",selfie:"50 МП",
 battery:"8000 мА·ч (в Европе 7150)",charge:"USB-C, проводная 80 Вт",wireless:"50 Вт",
 os:"Android 17 / ColorOS 17",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68 / IP69",weight:"233–235 г",thick:"8,4 мм",
 extra:"Hasselblad, тройная система камер 200 МП.",
 description:"Старшая модель Find X10 с тремя 200-мегапиксельными камерами."},
{id:33,brand:"Motorola",name:"Motorola Signature",category:"android",segment:"flagship",img:33,tag:"Motorola Premium",price:80000,year:2026,
 chip:"Snapdragon 8 Gen 5",screen:"6.8″ pOLED, 1264×2780",hz:"165 Гц",
 camera:"50 МП + 50 МП (сверхширокая) + 50 МП (телеобъектив)",video:"8K 30 к/с, 4K 60 к/с, Dolby Vision",selfie:"50 МП",
 battery:"5200 мА·ч",charge:"90 Вт",wireless:"50 Вт",
 os:"Android 16",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68 / IP69",weight:"186 г",thick:"6,99 мм",
 extra:"Премиальный дизайн, корпус с текстурной отделкой.",
 description:"Премиальный флагман Motorola."},
{id:34,brand:"OnePlus",name:"OnePlus 16",category:"android",segment:"flagship",img:34,tag:"Performance Beast",price:96000,year:2026,
 chip:"Snapdragon 8 Elite Extreme Gen 6",screen:"6.78″ LTPO AMOLED, 1272×2772",hz:"185 Гц",
 camera:"200 + 50 + 50 МП",video:"4K 60 к/с",selfie:"50 МП",
 battery:"9000 мА·ч",charge:"100 Вт",wireless:"50 Вт",
 os:"Android 17 / OxygenOS",memory:"До 16 ГБ RAM; до 1 ТБ",ip:"IP68 / IP69",weight:"217–220 г",thick:"8,45–8,55 мм",
 extra:"Игровой дисплей, огромная батарея.",
 description:"Производительный флагман OnePlus с огромной батареей."},
{id:35,brand:"Google",name:"Google Pixel 11 Pro",category:"android",segment:"flagship",img:35,tag:"Tensor G6",price:92000,year:2026,chip:"Google Tensor G6",screen:"6.3″ LTPO OLED Super Actua, 1280×2856",hz:"1–120 Гц",camera:"50 МП + 48 МП + 48 МП (5x)",video:"4K 60 к/с, 8K 30 к/с (Video Boost)",selfie:"42 МП",battery:"4850 мА·ч",charge:"USB-C, 55% за 30 мин (адаптер 30 Вт)",wireless:"Pixelsnap, Qi2.2 до 25 Вт",os:"Android 17",memory:"12 ГБ RAM + 256 ГБ; 16 ГБ RAM + 512 ГБ / 1 ТБ",ip:"IP68",weight:"204 г",thick:"8,4 мм",extra:"7 лет обновлений, Gemini Nano, зум Pro Zoom до 120x, индикатор HiLight, Titan M3.",description:"Компактный флагман Google с лучшей computational-камерой и чистым Android."},
{id:36,brand:"Samsung",name:"Galaxy S26",category:"android",segment:"flagship",img:36,tag:"Galaxy AI",price:65000,year:2026,chip:"Exynos 2600 (в части регионов — Snapdragon 8 Elite Gen 5 for Galaxy)",screen:"6.3″ Dynamic AMOLED 2X, 1080×2340",hz:"120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4300 мА·ч",charge:"USB-C, проводная до 25 Вт",wireless:"До 15 Вт",os:"Android 16 / One UI 8.5",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"167 г",thick:"7,2 мм",extra:"Первый 2-нм мобильный чип Exynos, испарительная камера охлаждения, Galaxy AI.",description:"Компактный флагман Samsung: лёгкий корпус и долгая поддержка обновлений."},
{id:37,brand:"Honor",name:"Honor Magic8 Pro",category:"android",segment:"flagship",img:37,tag:"AiMAGE Camera",price:97000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.71″ LTPO OLED, 1256×2808",hz:"120 Гц",camera:"50 МП + 50 МП + 200 МП (3,7x)",video:"4K 60 к/с",selfie:"50 МП + 3D-сканер лица",battery:"7100 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"80 Вт",os:"Android 16 / MagicOS 10",memory:"12 ГБ RAM; 512 ГБ",ip:"IP68 / IP69 / IP69K",weight:"219 г",thick:"8,3 мм",extra:"Пиковая яркость до 6000 нит, ИИ-кнопка с сенсорным слоем, кремний-углеродный аккумулятор.",description:"Фотофлагман Honor с огромной батареей и перископным телеобъективом на 200 МП."},
{id:38,brand:"Apple",name:"iPhone Air",category:"apple",segment:"flagship",img:38,tag:"Самый тонкий",price:75000,year:2025,chip:"Apple A19 Pro",screen:"6.5″ OLED Super Retina XDR, 2736×1260",hz:"120 Гц ProMotion",camera:"48 МП Fusion (одна основная камера)",video:"4K 60 к/с, Dolby Vision",selfie:"18 МП Center Stage",battery:"3149 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe / Qi2.2 до 20 Вт",os:"iOS 26",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"165 г",thick:"5,64 мм",extra:"Титановая рама, только eSIM, чип N1 (Wi-Fi 7, Bluetooth 6) и модем C1X.",description:"Самый тонкий iPhone: лёгкий корпус из титана и мощный чип A19 Pro."},
{id:39,brand:"Nothing",name:"Nothing Phone (3)",category:"android",segment:"flagship",img:39,tag:"Glyph Matrix",price:44000,year:2025,chip:"Snapdragon 8s Gen 4",screen:"6.67″ LTPO AMOLED, 1260×2800",hz:"1–120 Гц",camera:"50 МП + 50 МП (3x) + 50 МП",video:"4K 60 к/с",selfie:"50 МП",battery:"5150 мА·ч",charge:"USB-C, проводная 65 Вт",wireless:"15 Вт",os:"Android 15 / Nothing OS 3.5",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"218 г",thick:"8,99 мм",extra:"Матрица Glyph Matrix на задней панели, кнопка Essential Key, прозрачный дизайн.",description:"Необычный флагман Nothing с матричным индикатором и фирменным дизайном."},
{id:40,brand:"Sony",name:"Sony Xperia 1 VII",category:"android",segment:"flagship",img:40,tag:"Для творцов",price:105000,year:2025,chip:"Snapdragon 8 Elite",screen:"6.5″ OLED 21:9, 1080×2340",hz:"120 Гц",camera:"48 МП + 48 МП + 12 МП (3,5–7,1x)",video:"4K 120 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 30 Вт",wireless:"15 Вт",os:"Android 15",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP65 / IP68",weight:"197 г",thick:"8,2 мм",extra:"Разъём 3,5 мм, слот microSD, телеобъектив с плавным зумом, оптика ZEISS.",description:"Флагман Sony для фото и видео с разъёмом для наушников и картой памяти."},
{id:41,brand:"ASUS",name:"ROG Phone 9 Pro",category:"android",segment:"flagship",img:41,tag:"Игровой",price:100000,year:2024,chip:"Snapdragon 8 Elite",screen:"6.78″ AMOLED, 1080×2400",hz:"165 Гц",camera:"50 МП + 13 МП + 32 МП (3x)",video:"8K 24 к/с, 4K 60 к/с",selfie:"32 МП",battery:"5800 мА·ч",charge:"USB-C, проводная 65 Вт",wireless:"15 Вт",os:"Android 15 / ROG UI",memory:"16 ГБ RAM; 512 ГБ",ip:"IP68",weight:"227 г",thick:"8,9 мм",extra:"Ультразвуковые триггеры AirTrigger, кулер AeroActive Cooler X в комплекте, ROG Vision на задней панели.",description:"Топовый игровой смартфон ASUS с мощным охлаждением и экраном 165 Гц."},
{id:42,brand:"Xiaomi",name:"Xiaomi 15",category:"android",segment:"flagship",img:42,tag:"Leica Summilux",price:57000,year:2025,chip:"Snapdragon 8 Elite",screen:"6.36″ LTPO OLED, 1200×2670",hz:"1–120 Гц",camera:"50 МП + 50 МП (2,6x) + 50 МП",video:"4K 60 к/с, Dolby Vision, 8K 24 к/с",selfie:"32 МП",battery:"5240 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android 15 / HyperOS 2",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"189 г",thick:"8,08 мм",extra:"Объективы Leica Summilux, пиковая яркость до 3200 нит, компактный размер.",description:"Компактный флагман Xiaomi с камерой Leica и быстрой зарядкой."},
{id:43,brand:"Samsung",name:"Galaxy Z Fold7",category:"android",segment:"flagship",img:43,tag:"Складной",price:104000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"8.0″ LTPO Dynamic AMOLED 2X, 1968×2184 + внешний 6,5″",hz:"1–120 Гц",camera:"200 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 60 к/с",selfie:"10 МП (внешний) + 10 МП (внутренний)",battery:"4400 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12/16 ГБ RAM; 256/512 ГБ / 1 ТБ",ip:"IP48",weight:"215 г",thick:"4,2 мм (раскрыт) / 8,9 мм (сложен)",extra:"Самый тонкий складной флагман Samsung, Galaxy AI, внешний экран 6,5″.",description:"Складной флагман Samsung: планшетный экран в корпусе обычного смартфона."},
{id:44,brand:"RedMagic",name:"RedMagic 10 Pro",category:"android",segment:"flagship",img:44,tag:"Игровой",price:65000,year:2024,chip:"Snapdragon 8 Elite",screen:"6.85″ AMOLED без выреза, 1116×2480",hz:"144 Гц",camera:"50 МП + 50 МП + 2 МП",video:"4K 60 к/с",selfie:"16 МП (под экраном)",battery:"7050 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"Android 15 / RedMagic OS 10",memory:"12/16/24 ГБ RAM; 256 ГБ–1 ТБ",ip:"Не заявлена",weight:"229 г",thick:"8,9 мм",extra:"Активное охлаждение с вентилятором, плечевые кнопки, подэкранная камера.",description:"Доступный игровой флагман с активным охлаждением и огромной батареей."},
{id:45,brand:"Redmi",name:"Redmi Note 14 Pro+ 5G",category:"android",segment:"mid",img:45,tag:"200 МП",price:33000,year:2025,chip:"Snapdragon 7s Gen 3",screen:"6.67″ AMOLED, 1220×2712",hz:"120 Гц",camera:"200 + 8 + 2 МП",video:"4K 30 к/с",selfie:"20 МП",battery:"5110 мА·ч",charge:"USB-C, проводная 120 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"205 г",thick:"8,8 мм",extra:"Камера 200 МП с OIS, стекло Gorilla Glass Victus 2, пиковая яркость до 3000 нит.",description:"Среднеценовой Redmi с камерой на 200 МП и быстрой зарядкой 120 Вт."},
{id:46,brand:"Nothing",name:"Nothing Phone (3a) Pro",category:"android",segment:"mid",img:46,tag:"Перископ 3x",price:36000,year:2025,chip:"Snapdragon 7s Gen 3",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП + 50 МП (3x) + 8 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 50 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.1",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"211 г",thick:"8,4 мм",extra:"Glyph Interface, кнопка Essential Key, перископная камера с 3x зумом.",description:"Стильный смартфон среднего класса с перископом и необычным дизайном."},
{id:47,brand:"Xiaomi",name:"Xiaomi 17",category:"android",segment:"flagship",img:47,tag:"Leica Light Fusion 950",price:73000,year:2026,chip:"Snapdragon 8 Elite Gen 5",screen:"6.3″ AMOLED, 1220×2656",hz:"1–120 Гц",camera:"50 МП + 50 МП + 50 МП",video:"4K 120 к/с, Dolby Vision",selfie:"50 МП (автофокус)",battery:"6330 мА·ч",charge:"USB-C, проводная 100 Вт (PPS)",wireless:"50 Вт",os:"Android 16 / HyperOS 3",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"191 г",thick:"8,06 мм",extra:"Кремний-углеродный аккумулятор 6330 мА·ч в компактном корпусе, яркость до 3500 нит, камера Leica.",description:"Компактный флагман Xiaomi: мощный чип, большая батарея и камера Leica."},
{id:48,brand:"Redmi",name:"Redmi Note 15 Pro+ 5G",category:"android",segment:"mid",img:48,tag:"200 МП",price:37000,year:2026,chip:"Snapdragon 7s Gen 4",screen:"6.83″ CrystalRes AMOLED, 1280×2772",hz:"120 Гц",camera:"200 МП + 8 МП",video:"4K 30 к/с",selfie:"32 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP66 / IP68 / IP69 / IP69K",weight:"207 г",thick:"7,91 мм",extra:"Главная камера 200 МП с OIS, пиковая яркость экрана 3200 нит, защита от погружения до 2 м.",description:"Самый защищённый Redmi: камера 200 МП, батарея 6500 мА·ч и зарядка 100 Вт."},
{id:49,brand:"Apple",name:"iPhone 17 Pro Max",category:"apple",segment:"flagship",img:49,tag:"Pro Max",price:122000,year:2025,chip:"Apple A19 Pro",screen:"6.9″ LTPO OLED Super Retina XDR, 2868×1320",hz:"1–120 Гц ProMotion",camera:"48 МП + 48 МП + 48 МП (4x)",video:"4K 120 к/с, Dolby Vision, ProRes RAW",selfie:"18 МП Center Stage",battery:"4823 мА·ч (версия только с eSIM — 5088)",charge:"USB-C, 50% за 20 мин (адаптер 40 Вт)",wireless:"MagSafe / Qi2.2 до 25 Вт",os:"iOS 26",memory:"12 ГБ RAM; 256 ГБ–2 ТБ",ip:"IP68",weight:"233 г",thick:"8,75 мм",extra:"Испарительная камера охлаждения, корпус unibody из алюминия, USB 3 до 10 Гбит/с, Camera Control.",description:"Самый большой и автономный iPhone с телеобъективом на 48 МП и чипом A19 Pro."},
{id:50,brand:"Samsung",name:"Galaxy S25",category:"android",segment:"flagship",img:50,tag:"Galaxy AI",price:64000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"6.2″ Dynamic AMOLED 2X, 1080×2340",hz:"1–120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"162 г",thick:"7,2 мм",extra:"7 лет обновлений, Galaxy AI, рамка Armor Aluminum, защитное стекло Gorilla Glass Victus 2.",description:"Компактный и лёгкий флагман Samsung на топовом Snapdragon."},
{id:51,brand:"Samsung",name:"Galaxy S26+",category:"android",segment:"flagship",img:51,tag:"QHD+",price:79000,year:2026,chip:"Exynos 2600 (в части регионов — Snapdragon 8 Elite Gen 5 for Galaxy)",screen:"6.7″ Dynamic AMOLED 2X, 1440×3120",hz:"1–120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4900 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8.5",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"190 г",thick:"7,3 мм",extra:"Экран QHD+, 2-нм чип Exynos 2600, 7 лет обновлений, Galaxy AI.",description:"Большой флагман Samsung с экраном QHD+ и батареей 4900 мА·ч."},
{id:52,brand:"CMF",name:"CMF Phone 2 Pro",category:"android",segment:"mid",img:52,tag:"Сменные панели",price:24000,year:2025,chip:"MediaTek Dimensity 7300 Pro",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП + 50 МП (2x) + 8 МП",video:"4K 30 к/с",selfie:"16 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.2",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP54",weight:"185 г",thick:"7,8 мм",extra:"Сменные задние панели, кнопка Essential Key, видимые винты (ремонтопригодность).",description:"Недорогой смартфон от Nothing с телеобъективом и оригинальным дизайном."},
{id:53,brand:"Google",name:"Google Pixel 10 Pro",category:"android",segment:"flagship",img:53,tag:"Tensor G5",price:85000,year:2025,chip:"Google Tensor G5",screen:"6.3″ LTPO OLED Super Actua, 1280×2856",hz:"1–120 Гц",camera:"50 МП + 48 МП + 48 МП (5x)",video:"4K 60 к/с, 8K 30 к/с (Video Boost)",selfie:"42 МП",battery:"4870 мА·ч",charge:"USB-C, 55% за 30 мин (адаптер 30 Вт)",wireless:"Pixelsnap, Qi2 до 15 Вт",os:"Android 16",memory:"16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"207 г",thick:"8,6 мм",extra:"7 лет обновлений, Gemini Nano, Pro Res Zoom до 100x, магниты Pixelsnap.",description:"Предыдущий флагман Google с лучшим ИИ-режимом камеры и чистым Android."},
{id:54,brand:"Vivo",name:"Vivo X300 Pro",category:"android",segment:"flagship",img:54,tag:"ZEISS",price:87000,year:2025,chip:"MediaTek Dimensity 9500",screen:"6.78″ LTPO AMOLED, 1260×2800",hz:"1–120 Гц",camera:"50 МП + 50 МП + 200 МП (3,7x APO)",video:"4K 120 к/с, Dolby Vision, 8K 30 к/с",selfie:"50 МП",battery:"6510 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"40 Вт",os:"Android 16 / OriginOS 6",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP68 / IP69",weight:"226 г",thick:"7,95 мм",extra:"Оптика ZEISS, перископный телеобъектив 200 МП с APO-линзой.",description:"Камерный флагман Vivo с телеобъективом на 200 МП и батареей 6510 мА·ч."},
{id:55,brand:"POCO",name:"POCO F7 Pro",category:"android",segment:"flagship",img:55,tag:"Цена/качество",price:42000,year:2025,chip:"Snapdragon 8 Gen 3",screen:"6.67″ LTPO AMOLED, 1440×3200",hz:"1–120 Гц",camera:"50 МП + 8 МП",video:"8K 24 к/с, 4K 60 к/с",selfie:"20 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android 15 / HyperOS 2",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"222 г",thick:"8,12 мм",extra:"Экран 2K с яркостью до 3200 нит, Wi-Fi 7, стереодинамики.",description:"Флагманская производительность по цене среднего класса."},
{id:56,brand:"Honor",name:"Honor 400",category:"android",segment:"mid",img:56,tag:"200 МП",price:38000,year:2025,chip:"Snapdragon 7 Gen 3",screen:"6.55″ AMOLED, 1200×2736",hz:"120 Гц",camera:"200 МП + 12 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"5300 мА·ч",charge:"USB-C, проводная 66 Вт",wireless:"Нет",os:"Android 15 / MagicOS 9",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"184 г",thick:"7,3 мм",extra:"Камера 200 МП, пиковая яркость экрана до 5300 нит, тонкий корпус.",description:"Тонкий и лёгкий Honor с камерой на 200 МП и ярким экраном."},
{id:57,brand:"OnePlus",name:"OnePlus Nord 5",category:"android",segment:"mid",img:57,tag:"144 Гц",price:36000,year:2025,chip:"Snapdragon 8s Gen 3",screen:"6.83″ AMOLED, 1272×2800",hz:"144 Гц",camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"50 МП",battery:"6800 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android 15 / OxygenOS 15",memory:"8/12/16 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"211 г",thick:"8,1 мм",extra:"Экран 144 Гц, ИИ-функции Plus Mind, мощный чип 8s Gen 3.",description:"Производительный Nord с большой батареей и экраном 144 Гц."},
{id:58,brand:"Samsung",name:"Galaxy A36 5G",category:"android",segment:"mid",img:58,tag:"6 лет обновлений",price:29000,year:2025,chip:"Snapdragon 6 Gen 3",screen:"6.7″ Super AMOLED, 1080×2340",hz:"120 Гц",camera:"50 МП + 8 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / One UI 7",memory:"6/8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP67",weight:"195 г",thick:"7,4 мм",extra:"6 лет обновлений, Gorilla Glass Victus+, функции Galaxy AI.",description:"Надёжный смартфон среднего класса с долгой поддержкой от Samsung."},
{id:59,brand:"Apple",name:"iPhone 16e",category:"apple",segment:"mid",img:59,tag:"Самый доступный",price:48000,year:2025,chip:"Apple A18",screen:"6.1″ OLED Super Retina XDR, 2532×1170",hz:"60 Гц",camera:"48 МП Fusion (одна основная камера)",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП TrueDepth",battery:"4005 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"Qi до 7,5 Вт (без MagSafe)",os:"iOS 18",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"167 г",thick:"7,8 мм",extra:"Первый собственный модем Apple C1, Apple Intelligence, кнопка действия, Face ID.",description:"Самый доступный iPhone с чипом A18 и Apple Intelligence."},
{id:60,brand:"Samsung",name:"Galaxy Z Flip7",category:"android",segment:"flagship",img:60,tag:"Раскладушка",price:69000,year:2025,chip:"Exynos 2500",screen:"6.9″ Dynamic AMOLED 2X, 1080×2520 + внешний 4,1″",hz:"1–120 Гц",camera:"50 МП + 12 МП",video:"4K 60 к/с",selfie:"10 МП",battery:"4300 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP48",weight:"188 г",thick:"6,5 мм (раскрыт) / 13,7 мм (сложен)",extra:"Внешний экран 4,1″ на всю переднюю панель, Galaxy AI, Gemini Live.",description:"Компактная раскладушка с большим внешним экраном и камерой 50 МП."},
{id:61,brand:"Redmi",name:"Redmi Note 15",category:"android",segment:"budget",img:61,tag:"108 МП",price:19000,year:2026,chip:"MediaTek Helio G100 Ultra",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"108 МП основная",video:"Full HD 60 к/с",selfie:"20 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"6/8 ГБ RAM; 128/256/512 ГБ + microSD",ip:"IP64",weight:"184 г",thick:"7,9 мм",extra:"Стереодинамики с Dolby Atmos, ИК-порт, NFC, сканер отпечатков в экране.",description:"Доступный Redmi с AMOLED-экраном 120 Гц, камерой 108 МП и батареей 6000 мА·ч."},
{id:62,brand:"Redmi",name:"Redmi 15",category:"android",segment:"budget",img:62,tag:"7000 мА·ч",price:13000,year:2025,chip:"Snapdragon 685",screen:"6.9″ IPS LCD, 1080×2340",hz:"144 Гц",camera:"50 МП + вспомогательная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP64",weight:"224 г",thick:"8,6 мм",extra:"Огромный экран 6,9″ 144 Гц, ИК-порт, NFC, сканер отпечатков сбоку.",description:"Недорогой смартфон-долгожитель с большим экраном и батареей 7000 мА·ч."},
{id:63,brand:"Redmi",name:"Redmi 15C",category:"android",segment:"budget",img:63,tag:"Бюджет",price:13000,year:2025,chip:"MediaTek Helio G81 Ultra",screen:"6.9″ IPS LCD, 720×1600",hz:"120 Гц",camera:"50 МП + вспомогательная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"4/6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP64",weight:"205 г",thick:"8 мм",extra:"Разъём 3,5 мм, NFC, Gorilla Glass 3, слот microSD.",description:"Простой Redmi с большим экраном 120 Гц и ёмкой батареей."},
{id:64,brand:"POCO",name:"POCO M8 5G",category:"android",segment:"budget",img:64,tag:"5G",price:19000,year:2026,chip:"Snapdragon 6 Gen 3",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП + вспомогательная",video:"4K 30 к/с",selfie:"20 МП",battery:"5520 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"6/8 ГБ RAM; 128/256/512 ГБ",ip:"IP66",weight:"178 г",thick:"7,4 мм",extra:"Стереодинамики с Dolby Atmos, NFC, сканер отпечатков в экране.",description:"Тонкий и лёгкий POCO с 5G, AMOLED-экраном и записью 4K."},
{id:65,brand:"Tecno",name:"Tecno Spark Slim",category:"android",segment:"budget",img:65,tag:"Самый тонкий",price:18000,year:2025,chip:"MediaTek Helio G200",screen:"6.78″ AMOLED, 1224×2720",hz:"144 Гц",camera:"50 МП основная",video:"1440p 30 к/с",selfie:"13 МП",battery:"5160 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / HiOS 15",memory:"8 ГБ RAM; 256 ГБ",ip:"IP64",weight:"156 г",thick:"5,9 мм",extra:"Корпус 5,9 мм, Gorilla Glass 7i, стереодинамики с Dolby Atmos, NFC.",description:"Ультратонкий смартфон за разумные деньги с ярким AMOLED-экраном 144 Гц."},
{id:66,brand:"Tecno",name:"Tecno Pova 7 5G",category:"android",segment:"budget",img:66,tag:"Игровой",price:17000,year:2025,chip:"MediaTek Dimensity 7300 Ultimate",screen:"6.78″ IPS LCD, 1080×2460",hz:"144 Гц",camera:"50 МП основная",video:"4K 30 к/с",selfie:"13 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Магнитная до 30 Вт",os:"Android 15 / HiOS 15",memory:"8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP64",weight:"207 г",thick:"8,9 мм",extra:"Подсветка на задней панели, стереодинамики, ИК-порт, NFC.",description:"Производительный недорогой Tecno с 5G, экраном 144 Гц и беспроводной зарядкой."},
{id:67,brand:"Infinix",name:"Infinix Note Edge",category:"android",segment:"budget",img:67,tag:"Тонкий",price:22000,year:2026,chip:"MediaTek Dimensity 7100",screen:"6.78″ AMOLED, 1208×2644",hz:"120 Гц",camera:"50 МП основная",video:"1440p 30 к/с",selfie:"13 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 16 / XOS 16",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"190 г",thick:"7,2 мм",extra:"Стереодинамики JBL, Gorilla Glass 7i, ИК-порт, NFC, 3 обновления Android.",description:"Тонкий Infinix с изогнутым AMOLED-экраном, 5G и батареей 6500 мА·ч."},
{id:68,brand:"Infinix",name:"Infinix Hot 60 Pro",category:"android",segment:"budget",img:68,tag:"6,6 мм",price:15000,year:2025,chip:"MediaTek Helio G200",screen:"6.78″ AMOLED, 1224×2720",hz:"144 Гц",camera:"50 МП основная",video:"1440p 30 к/с",selfie:"13 МП",battery:"5160 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / XOS 15.1",memory:"8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP64",weight:"170 г",thick:"6,6 мм",extra:"Стереодинамики, разъём 3,5 мм, ИК-порт, NFC, Gorilla Glass 7i.",description:"Тонкий и лёгкий бюджетник с AMOLED-экраном 144 Гц."},
{id:69,brand:"Honor",name:"Honor X8d",category:"android",segment:"budget",img:69,tag:"7000 мА·ч",price:19000,year:2025,chip:"Snapdragon 6s 4G Gen 2",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"108 МП (OIS) + 5 МП ультраширокая",video:"Full HD 30 к/с",selfie:"16 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / MagicOS 10",memory:"8 ГБ RAM; 128/256/512 ГБ + microSD",ip:"IP65",weight:"188 г",thick:"7,5 мм",extra:"Батарея 7000 мА·ч в корпусе 7,5 мм, стереодинамики, NFC.",description:"Тонкий Honor с огромной батареей и камерой 108 МП со стабилизацией."},
{id:70,brand:"Samsung",name:"Galaxy A17 4G",category:"android",segment:"budget",img:70,tag:"6 лет обновлений",price:23000,year:2025,chip:"MediaTek Helio G99",screen:"6.7″ Super AMOLED, 1080×2340",hz:"90 Гц",camera:"50 МП (OIS) + 5 МП + 2 МП",video:"Full HD 30 к/с",selfie:"13 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"Нет",os:"Android 15 / One UI 7",memory:"4/6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP54",weight:"190 г",thick:"7,5 мм",extra:"Gorilla Glass Victus+, 6 лет обновлений Android, NFC.",description:"Недорогой Samsung с AMOLED-экраном, стабилизацией камеры и долгой поддержкой."},
{id:71,brand:"Samsung",name:"Galaxy A26 5G",category:"android",segment:"budget",img:71,tag:"IP67",price:24000,year:2025,chip:"Exynos 1380",screen:"6.7″ Super AMOLED, 1080×2340",hz:"120 Гц",camera:"50 МП (OIS) + 8 МП + 2 МП",video:"4K 30 к/с",selfie:"13 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"Нет",os:"Android 15 / One UI 7",memory:"6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP67",weight:"200 г",thick:"7,7 мм",extra:"Стекло Gorilla Glass Victus+ с двух сторон, 6 лет обновлений, NFC.",description:"Защищённый от воды Samsung с 5G, экраном 120 Гц и записью 4K."},
{id:72,brand:"realme",name:"realme C85 Pro",category:"android",segment:"budget",img:72,tag:"Прочный",price:22000,year:2025,chip:"Snapdragon 685",screen:"6.8″ AMOLED, 1080×2344",hz:"120 Гц",camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / realme UI 6",memory:"6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP68/IP69K",weight:"205 г",thick:"8,1 мм",extra:"Защита IP69K и MIL-STD-810H, яркость до 4000 нит, RGB-индикатор, NFC.",description:"Защищённый бюджетник с AMOLED-экраном и батареей 7000 мА·ч."},
{id:73,brand:"Nothing",name:"Nothing Phone (3a) Lite",category:"android",segment:"budget",img:73,tag:"Дизайн",price:17000,year:2025,chip:"MediaTek Dimensity 7300 Pro",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП (OIS) + 8 МП + 2 МП",video:"4K 30 к/с",selfie:"16 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.5",memory:"8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP54",weight:"199 г",thick:"8,3 мм",extra:"Прозрачный дизайн со световым индикатором Glyph, NFC, 3 обновления Android.",description:"Самый доступный Nothing с фирменным дизайном и чистой системой."},
{id:74,brand:"OPPO",name:"OPPO A6 Pro",category:"android",segment:"budget",img:74,tag:"IP69",price:22000,year:2025,chip:"MediaTek Helio G100",screen:"6.57″ AMOLED, 1080×2372",hz:"120 Гц",camera:"50 МП + вспомогательная",video:"Full HD 60 к/с",selfie:"16 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android 15 / ColorOS 15",memory:"8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP68/IP69",weight:"188 г",thick:"8 мм",extra:"Компактный корпус, зарядка 80 Вт, стереодинамики, NFC.",description:"Компактный и защищённый OPPO с батареей 7000 мА·ч и быстрой зарядкой."},
{id:75,brand:"Samsung",name:"Galaxy A07 4G",category:"android",segment:"budget",img:75,tag:"Начальный уровень",price:12000,year:2025,chip:"MediaTek Helio G99",screen:"6.7″ PLS LCD, 720×1600",hz:"90 Гц",camera:"50 МП + 2 МП",video:"Full HD 60 к/с",selfie:"8 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"Нет",os:"Android 15 / One UI",memory:"4/6/8 ГБ RAM; 64/128/256 ГБ + microSD",ip:"IP54",weight:"184 г",thick:"7,6 мм",extra:"6 лет обновлений Android, разъём 3,5 мм, без NFC.",description:"Самый доступный Samsung с долгой поддержкой обновлений."},
{id:76,brand:"Honor",name:"Honor X7d",category:"android",segment:"budget",img:76,tag:"Бюджет",price:14000,year:2025,chip:"Snapdragon 685",screen:"6.77″ TFT LCD, 720×1610",hz:"120 Гц",camera:"108 МП + вспомогательная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 35 Вт",wireless:"Нет",os:"Android 15 / MagicOS 9",memory:"6/8 ГБ RAM; 128/256/512 ГБ",ip:"IP65",weight:"208 г",thick:"8,2 мм",extra:"Камера 108 МП, защита IP65, NFC, сканер отпечатков сбоку.",description:"Недорогой Honor с камерой 108 МП и батареей 6500 мА·ч."},
{id:77,brand:"Infinix",name:"Infinix Smart 10",category:"android",segment:"budget",img:77,tag:"Начальный уровень",price:8000,year:2025,chip:"Unisoc T7250",screen:"6.67″ IPS LCD, 720×1600",hz:"120 Гц",camera:"8 МП основная",video:"1440p 30 к/с",selfie:"8 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 15 Вт",wireless:"Нет",os:"Android 15 (Go) / XOS 15.1",memory:"3/4/6/8 ГБ RAM; 64/128/256 ГБ + microSD",ip:"IP64",weight:"187 г",thick:"8,3 мм",extra:"Стереодинамики, разъём 3,5 мм, ИК-порт, FM-радио.",description:"Простой и недорогой смартфон для звонков, мессенджеров и видео."},
{id:78,brand:"Redmi",name:"Redmi A5",category:"android",segment:"budget",img:78,tag:"Самый доступный",price:8000,year:2025,chip:"Unisoc T7250",screen:"6.88″ IPS LCD, 720×1640",hz:"120 Гц",camera:"32 МП основная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"5200 мА·ч",charge:"USB-C, проводная 15 Вт",wireless:"Нет",os:"Android 15 (Go)",memory:"3/4/6 ГБ RAM; 64/128 ГБ + microSD",ip:"Защита от пыли и брызг (без IP)",weight:"193 г",thick:"8,3 мм",extra:"Большой экран 120 Гц, разъём 3,5 мм, FM-радио.",description:"Один из самых дешёвых смартфонов с большим экраном 120 Гц."},
{id:79,brand:"POCO",name:"POCO C85",category:"android",segment:"budget",img:79,tag:"Бюджет",price:19000,year:2025,chip:"MediaTek Helio G81 Ultra",screen:"6.9″ IPS LCD, 720×1600",hz:"120 Гц",camera:"50 МП + вспомогательная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"6/8 ГБ RAM; 128/256 ГБ + microSD",ip:"IP64",weight:"205 г",thick:"8 мм",extra:"Быстрая зарядка 33 Вт и реверсивная 10 Вт, разъём 3,5 мм, NFC.",description:"Недорогой POCO с большим экраном и батареей 6000 мА·ч."},
{id:80,brand:"Samsung",name:"Galaxy A57",category:"android",segment:"mid",img:80,tag:"6,9 мм",price:41000,year:2026,chip:"Exynos 1680",screen:"6.7″ Super AMOLED+, 1080×2340",hz:"120 Гц",camera:"50 МП (OIS) + 12 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 16 / One UI 8.5",memory:"8/12 ГБ RAM; 256 ГБ",ip:"IP68",weight:"179 г",thick:"6,9 мм",extra:"Самый тонкий Galaxy A, стереодинамики, Gorilla Glass Victus+, 6 лет обновлений.",description:"Тонкий и лёгкий Samsung среднего класса с защитой IP68 и долгой поддержкой."},
{id:81,brand:"Samsung",name:"Galaxy A37",category:"android",segment:"mid",img:81,tag:"IP68",price:32000,year:2026,chip:"Exynos 1480",screen:"6.7″ Super AMOLED, 1080×2340",hz:"120 Гц",camera:"50 МП (OIS) + 8 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 16 / One UI 8.5",memory:"6/8/12 ГБ RAM; 128/256 ГБ",ip:"IP68",weight:"196 г",thick:"7,4 мм",extra:"Стереодинамики, Gorilla Glass Victus+ с двух сторон, функции Galaxy AI.",description:"Сбалансированный Samsung с защитой IP68 и быстрой зарядкой 45 Вт."},
{id:82,brand:"Samsung",name:"Galaxy S25 FE",category:"android",segment:"mid",img:82,tag:"Телевик 3x",price:50000,year:2025,chip:"Exynos 2400",screen:"6.7″ Dynamic AMOLED 2X, 1080×2340",hz:"120 Гц",camera:"50 МП (OIS) + 8 МП телевик 3x + 12 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4900 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"15 Вт, Qi2, реверсивная",os:"Android 16 / One UI 8",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"190 г",thick:"7,4 мм",extra:"7 лет обновлений, Samsung DeX, стереодинамики, Galaxy AI.",description:"Почти флагманский Samsung с телевиком 3x и беспроводной зарядкой."},
{id:83,brand:"Redmi",name:"Redmi Note 15 Pro 5G",category:"android",segment:"mid",img:83,tag:"200 МП",price:34000,year:2026,chip:"MediaTek Dimensity 7400 Ultra",screen:"6.83″ AMOLED, 1280×2772",hz:"120 Гц",camera:"200 МП (OIS) + 8 МП ультраширокая",video:"4K 30 к/с",selfie:"20 МП",battery:"6580 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / HyperOS 2",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69K",weight:"210 г",thick:"8 мм",extra:"Gorilla Glass Victus 2, стереодинамики с Dolby Atmos, ИК-порт, NFC.",description:"Защищённый Redmi с камерой 200 МП и большой батареей."},
{id:84,brand:"POCO",name:"POCO X8 Pro",category:"android",segment:"mid",img:84,tag:"Производительность",price:45000,year:2026,chip:"MediaTek Dimensity 8500 Ultra",screen:"6.59″ AMOLED, 1268×2756",hz:"120 Гц",camera:"50 МП Sony IMX882 (OIS) + 8 МП",video:"4K 60 к/с",selfie:"20 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"Android 16 / HyperOS 3",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"201 г",thick:"8,4 мм",extra:"Компактный экран 1.5K с яркостью 3500 нит, стереодинамики, ИК-порт, NFC.",description:"Мощный компактный POCO с быстрой зарядкой 100 Вт."},
{id:85,brand:"realme",name:"realme 16 Pro+",category:"android",segment:"mid",img:85,tag:"Перископ 3,5x",price:38000,year:2026,chip:"Snapdragon 7 Gen 4",screen:"6.8″ AMOLED, 1280×2800",hz:"144 Гц",camera:"200 МП (OIS) + 50 МП перископ 3,5x + 8 МП",video:"4K 60 к/с",selfie:"50 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android 16 / realme UI 7",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP68/IP69K",weight:"198 г",thick:"8,1 мм",extra:"Перископный телевик 3,5x, стереодинамики, ИК-порт, NFC.",description:"Камерофон среднего класса с перископом и батареей 7000 мА·ч."},
{id:86,brand:"Honor",name:"Honor X9c",category:"android",segment:"mid",img:86,tag:"Прочный",price:27000,year:2024,chip:"Snapdragon 6 Gen 1",screen:"6.78″ AMOLED, 1224×2700",hz:"120 Гц",camera:"108 МП (OIS) + 5 МП ультраширокая",video:"4K 30 к/с",selfie:"16 МП",battery:"6600 мА·ч",charge:"USB-C, проводная 66 Вт",wireless:"Нет",os:"Android 14 / MagicOS 8",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP65M",weight:"189 г",thick:"8 мм",extra:"Ударопрочный корпус и экран, стереодинамики, ИК-порт, NFC.",description:"Прочный Honor с изогнутым экраном, батареей 6600 мА·ч и зарядкой 66 Вт."},
{id:87,brand:"Infinix",name:"Infinix GT 30 Pro",category:"android",segment:"mid",img:87,tag:"Игровой",price:30000,year:2025,chip:"MediaTek Dimensity 8350 Ultimate",screen:"6.78″ AMOLED, 1224×2720",hz:"144 Гц",camera:"108 МП + 8 МП ультраширокая",video:"4K 60 к/с",selfie:"13 МП",battery:"5500 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"30 Вт",os:"Android 15 / XOS 15",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP64",weight:"189 г",thick:"8 мм",extra:"Сенсорные игровые триггеры, RGB-подсветка, стереодинамики JBL, ИК-порт.",description:"Недорогой игровой смартфон с триггерами и мощным чипом."},
{id:88,brand:"Nothing",name:"Nothing Phone (3a)",category:"android",segment:"mid",img:88,tag:"Телевик 2x",price:28000,year:2025,chip:"Snapdragon 7s Gen 3",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП (OIS) + 50 МП телевик 2x + 8 МП",video:"4K 30 к/с",selfie:"32 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 50 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.1",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"201 г",thick:"8,4 мм",extra:"Подсветка Glyph, кнопка Essential Key, стереодинамики, NFC.",description:"Стильный Nothing с телевиком 2x и фирменной подсветкой Glyph."},
{id:89,brand:"Vivo",name:"Vivo V60",category:"android",segment:"mid",img:89,tag:"ZEISS",price:42000,year:2025,chip:"Snapdragon 7 Gen 4",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП (OIS) + 50 МП перископ 3x + 8 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"Нет",os:"Android 15 / Funtouch OS 15",memory:"8/12/16 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69",weight:"192 г",thick:"7,5 мм",extra:"Оптика ZEISS, кольцевая вспышка Aura Light, стереодинамики, ИК-порт.",description:"Тонкий портретный vivo с перископом 3x и зарядкой 90 Вт."},
{id:90,brand:"Huawei",name:"Huawei nova 14 Pro",category:"android",segment:"mid",img:90,tag:"Селфи-камера",price:50000,year:2025,chip:"Kirin 8020",screen:"6.78″ LTPO OLED, 1224×2776",hz:"120 Гц",camera:"50 МП (f/1.4–4.0, OIS) + 12 МП телевик 3x + 8 МП",video:"4K",selfie:"50 МП + 8 МП телевик 2x",battery:"5500 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"EMUI 15 (без сервисов Google)",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"207 г",thick:"7,8 мм",extra:"Переменная диафрагма, двойная фронтальная камера, зарядка 100 Вт, ИК-порт.",description:"Huawei для селфи и портретов с телевиком 3x и быстрой зарядкой."},
{id:91,brand:"OPPO",name:"OPPO Reno14 F",category:"android",segment:"mid",img:91,tag:"IP69",price:33000,year:2025,chip:"Snapdragon 6 Gen 1",screen:"6.57″ AMOLED, 1080×2372",hz:"120 Гц",camera:"50 МП (OIS) + 8 МП + 2 МП",video:"4K 30 к/с",selfie:"32 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / ColorOS 15",memory:"8/12 ГБ RAM; 256/512 ГБ + microSD",ip:"IP68/IP69",weight:"180 г",thick:"7,7 мм",extra:"Компактный корпус, стереодинамики, вариант с eSIM, NFC.",description:"Компактный и защищённый Reno с батареей 6000 мА·ч."},
{id:92,brand:"Google",name:"Google Pixel 10a",category:"android",segment:"mid",img:92,tag:"7 лет обновлений",price:39000,year:2026,chip:"Google Tensor G4",screen:"6.3″ pOLED, 1080×2424",hz:"60–120 Гц",camera:"48 МП + 13 МП ультраширокая",video:"4K 60 к/с",selfie:"13 МП",battery:"5100 мА·ч",charge:"USB-C, проводная 30 Вт",wireless:"10 Вт",os:"Android 16",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP68",weight:"183 г",thick:"9 мм",extra:"7 лет обновлений, Gorilla Glass 7i, яркость до 3000 нит, Gemini и Circle to Search.",description:"Самый доступный Pixel 10 с фирменной камерой Google и долгой поддержкой."},
{id:93,brand:"Motorola",name:"Moto Edge 60 Fusion",category:"android",segment:"mid",img:93,tag:"Изогнутый экран",price:27000,year:2025,chip:"MediaTek Dimensity 7300",screen:"6.67″ pOLED, 1220×2712",hz:"120 Гц",camera:"50 МП (OIS) + 13 МП ультраширокая",video:"4K 30 к/с",selfie:"32 МП",battery:"5200 мА·ч",charge:"USB-C, проводная 68 Вт",wireless:"Нет",os:"Android 15",memory:"8/12 ГБ RAM; 128/256/512 ГБ + microSD",ip:"IP68/IP69",weight:"180 г",thick:"8 мм",extra:"Стандарт MIL-STD-810H, Gorilla Glass 7i, стереодинамики с Dolby Atmos.",description:"Лёгкий Motorola с изогнутым экраном и защитой IP69."},
{id:94,brand:"Infinix",name:"Infinix Note 60 Pro",category:"android",segment:"mid",img:94,tag:"Беспроводная зарядка",price:43000,year:2026,chip:"Snapdragon 7s Gen 4",screen:"6.78″ AMOLED, 1208×2644",hz:"144 Гц",camera:"50 МП (OIS) + 8 МП ультраширокая",video:"4K 30 к/с",selfie:"13 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"30 Вт",os:"Android 16 / XOS 16",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"202 г",thick:"7,4 мм",extra:"Звук JBL, датчики пульса и SpO2, RGB-индикатор, Gorilla Glass 7i, ИК-порт.",description:"Тонкий Infinix с зарядкой 90 Вт и беспроводной зарядкой 30 Вт."},
{id:95,brand:"Tecno",name:"Tecno Camon 50 Ultra",category:"android",segment:"mid",img:95,tag:"Телевик 3x",price:33000,year:2026,chip:"MediaTek Dimensity 7400 Ultimate",screen:"6.78″ AMOLED, 1208×2644",hz:"144 Гц",camera:"50 МП + 50 МП телевик 3x + 8 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 16 / HiOS 16",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69K",weight:"178 г",thick:"7,8 мм",extra:"Стереодинамики с Dolby Atmos, MIL-STD-810H, ИК-порт, NFC.",description:"Лёгкий камерофон Tecno с телевиком 3x и защитой IP69K."},
{id:96,brand:"Samsung",name:"Galaxy Z Fold8",category:"android",segment:"flagship",img:96,tag:"Складной",price:112000,year:2026,chip:"Snapdragon 8 Elite Gen 5 for Galaxy",screen:"7.6″ Dynamic AMOLED 2X, 1848×2448 + внешний 5,45″",hz:"120 Гц",camera:"50 МП + 50 МП ультраширокая",video:"8K 30 к/с",selfie:"10 МП",battery:"4800 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"До 20 Вт, реверсивная",os:"Android 17 / One UI 9",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP48",weight:"201 г",thick:"4,5 мм (раскрыт) / 9,7 мм (сложен)",extra:"Широкий формат 4:3 во внутреннем экране, удобный внешний экран 5,45″, Galaxy AI.",description:"Широкая книжка Samsung, удобная и в сложенном, и в раскрытом виде."},
{id:97,brand:"Samsung",name:"Galaxy Z Flip8",category:"android",segment:"flagship",img:97,tag:"Раскладушка",price:90000,year:2026,chip:"Exynos 2600",screen:"6.9″ Dynamic AMOLED 2X, 1080×2520 + внешний 4,1″",hz:"120 Гц",camera:"50 МП + 12 МП ультраширокая",video:"4K 60 к/с",selfie:"10 МП",battery:"4300 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 17 / One UI 9",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP48",weight:"180 г",thick:"6,1 мм (раскрыт) / 13,1 мм (сложен)",extra:"Самая тонкая и лёгкая раскладушка Samsung, внешний экран 4,1″, 7 лет обновлений.",description:"Лёгкая раскладушка Samsung с большим внешним экраном."},
{id:98,brand:"OnePlus",name:"OnePlus 15",category:"android",segment:"flagship",img:98,tag:"165 Гц",price:71000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.78″ LTPO AMOLED, 1272×2772",hz:"165 Гц",camera:"50 МП + 50 МП перископ 3,5x + 50 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"32 МП",battery:"7300 мА·ч",charge:"USB-C, проводная 120 Вт",wireless:"50 Вт, реверсивная 10 Вт",os:"Android 16 / OxygenOS 16",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69K",weight:"211 г",thick:"8,1 мм",extra:"Экран 165 Гц, ультразвуковой сканер отпечатков, ИК-порт, стереодинамики.",description:"Быстрый флагман OnePlus с огромной батареей и зарядкой 120 Вт."},
{id:99,brand:"Huawei",name:"Huawei Pura 80 Pro",category:"android",segment:"flagship",img:99,tag:"Камера 1″",price:75000,year:2025,chip:"Kirin 9020",screen:"6.8″ LTPO OLED, 1276×2848",hz:"120 Гц",camera:"50 МП 1″ (OIS) + 48 МП телевик 4x + 40 МП",video:"4K",selfie:"13 МП",battery:"5170 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"80 Вт, реверсивная",os:"EMUI 15 (без сервисов Google)",memory:"12 ГБ RAM; 256/512 ГБ, 1 ТБ",ip:"IP68/IP69",weight:"219 г",thick:"8,3 мм",extra:"Дюймовый сенсор, стекло Kunlun Glass 2, лазерный автофокус, ИК-порт.",description:"Камерофон Huawei с дюймовым сенсором и телевиком 4x."},
{id:100,brand:"Vivo",name:"Vivo X300",category:"android",segment:"flagship",img:100,tag:"Компактный",price:75000,year:2025,chip:"MediaTek Dimensity 9500",screen:"6.31″ LTPO AMOLED, 1216×2640",hz:"120 Гц",camera:"200 МП (OIS) + 50 МП перископ 3x + 50 МП",video:"4K 120 к/с",selfie:"50 МП",battery:"6040 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"40 Вт",os:"Android 16 / OriginOS 6",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"190 г",thick:"8 мм",extra:"Оптика ZEISS, ультразвуковой сканер отпечатков, ИК-порт, 5 обновлений Android.",description:"Компактный камерофлагман vivo с камерой 200 МП."},
{id:101,brand:"Google",name:"Google Pixel 11",category:"android",segment:"flagship",img:101,tag:"Tensor G6",price:59000,year:2026,chip:"Google Tensor G6",screen:"6.3″ Actua OLED, 1080×2424",hz:"60–120 Гц",camera:"48 МП + 13 МП + 10,8 МП телевик 5x",video:"4K 60 к/с",selfie:"10,5 МП",battery:"4985 мА·ч",charge:"USB-C, проводная 30 Вт",wireless:"Pixelsnap Qi2.2 до 25 Вт",os:"Android 17",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"197 г",thick:"8,6 мм",extra:"7 лет обновлений, Gorilla Glass Victus 2, магнитная зарядка Pixelsnap, спутниковый SOS.",description:"Базовый Pixel 2026 года с телевиком 5x и магнитной зарядкой."},
{id:102,brand:"Google",name:"Google Pixel 11 Pro XL",category:"android",segment:"flagship",img:102,tag:"Pro XL",price:104000,year:2026,chip:"Google Tensor G6",screen:"6.8″ LTPO Super Actua OLED, 1344×2992",hz:"1–120 Гц",camera:"50 МП + 48 МП + 48 МП телевик 5x",video:"8K 30 к/с",selfie:"42 МП",battery:"5115 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Pixelsnap Qi2.2 до 25 Вт",os:"Android 17",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"226 г",thick:"8,5 мм",extra:"Pro Zoom до 120x, 7 лет обновлений, Video Boost, спутниковый SOS.",description:"Большой Pixel с лучшей камерой Google и экраном 6,8″."},
{id:103,brand:"Xiaomi",name:"Xiaomi 18 Pro",category:"android",segment:"flagship",img:103,tag:"Два экрана",price:120000,year:2026,chip:"Snapdragon 8 Elite Gen 6",screen:"6.4″ LTPO OLED, 1120×2436 + задний 2,7″",hz:"1–120 Гц",camera:"200 МП (OIS) + 200 МП телевик + 50 МП",video:"8K 30 к/с",selfie:"50 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android / HyperOS 4",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"198 г",thick:"8,5 мм",extra:"Второй экран на задней панели, оптика Leica, экран с режимом приватности.",description:"Компактный флагман Xiaomi с двумя камерами по 200 МП и задним дисплеем."},
{id:104,brand:"Huawei",name:"Huawei Mate 80 Pro",category:"android",segment:"flagship",img:104,tag:"Kirin 9030",price:67000,year:2025,chip:"Kirin 9030",screen:"6.75″ LTPO OLED, 1280×2832",hz:"120 Гц",camera:"50 МП (f/1.4–4.0, OIS) + 48 МП перископ 4x + 40 МП",video:"4K",selfie:"13 МП + 3D ToF",battery:"5750 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"80 Вт, реверсивная 20 Вт",os:"EMUI 15 (без сервисов Google)",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"219 г",thick:"8 мм",extra:"3D-распознавание лица, стекло Kunlun Glass 2, переменная диафрагма, ИК-порт.",description:"Флагман Huawei с перископом 4x и быстрой зарядкой 100 Вт."},
{id:105,brand:"OPPO",name:"OPPO Find X9 Pro",category:"android",segment:"flagship",img:105,tag:"Hasselblad",price:95000,year:2025,chip:"MediaTek Dimensity 9500",screen:"6.78″ LTPO AMOLED, 1272×2772",hz:"120 Гц",camera:"50 МП + 200 МП перископ 3x + 50 МП",video:"4K 120 к/с, Dolby Vision",selfie:"50 МП",battery:"7500 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"50 Вт, реверсивная 10 Вт",os:"Android 16 / ColorOS 16",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"224 г",thick:"8,3 мм",extra:"Цветокоррекция Hasselblad, перископ 200 МП, ультразвуковой сканер, ИК-порт.",description:"Камерофлагман OPPO с перископом 200 МП и батареей 7500 мА·ч."},
{id:106,brand:"Apple",name:"iPhone 17e",category:"apple",segment:"mid",img:106,tag:"MagSafe",price:65000,year:2026,chip:"Apple A19",screen:"6.1″ OLED Super Retina XDR, 2532×1170",hz:"60 Гц",camera:"48 МП Fusion (одна основная камера)",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП TrueDepth",battery:"4005 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe и Qi2 до 15 Вт",os:"iOS 26",memory:"8 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"170 г",thick:"7,8 мм",extra:"Чип A19, MagSafe, кнопка действия, Face ID, Apple Intelligence.",description:"Доступный iPhone с чипом A19 и магнитной зарядкой MagSafe."},
{id:107,brand:"iQOO",name:"iQOO 15",category:"android",segment:"flagship",img:107,tag:"Performance Beast",price:70000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.85″ LTPO AMOLED, 1440×3168",hz:"144 Гц",camera:"50 МП (OIS) + 50 МП перископ 3x + 50 МП",video:"8K 30 к/с",selfie:"32 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"40 Вт",os:"Android 16 / OriginOS 6",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"215 г",thick:"8,1 мм",extra:"Экран 2K 144 Гц, обходная зарядка для игр, стереодинамики, ИК-порт.",description:"Игровой флагман iQOO с экраном 2K и батареей 7000 мА·ч."},
{id:108,brand:"Motorola",name:"Motorola Razr 60 Ultra",category:"android",segment:"flagship",img:108,tag:"Раскладушка",price:85000,year:2025,chip:"Snapdragon 8 Elite",screen:"7.0″ LTPO AMOLED, 1224×2912 + внешний 4″",hz:"165 Гц",camera:"50 МП (OIS) + 50 МП ультраширокая",video:"8K 30 к/с",selfie:"50 МП",battery:"4700 мА·ч",charge:"USB-C, проводная 68 Вт",wireless:"30 Вт",os:"Android 15",memory:"16 ГБ RAM; 512 ГБ/1 ТБ",ip:"IP48",weight:"199 г",thick:"7,2 мм (раскрыт) / 15,7 мм (сложен)",extra:"Оба экрана 165 Гц, стереодинамики с Dolby Atmos, отделка из эко-кожи или дерева.",description:"Флагманская раскладушка Motorola с большим внешним экраном."},
{id:109,brand:"Honor",name:"Honor Magic V5",category:"android",segment:"flagship",img:109,tag:"Складной",price:130000,year:2025,chip:"Snapdragon 8 Elite",screen:"7.95″ LTPO AMOLED, 2172×2352 + внешний 6,43″",hz:"120 Гц",camera:"50 МП (OIS) + 64 МП перископ 3x + 50 МП",video:"4K 60 к/с",selfie:"20 МП + 20 МП",battery:"5820 мА·ч",charge:"USB-C, проводная 66 Вт",wireless:"50 Вт",os:"Android 15 / MagicOS 10",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP58/IP59",weight:"217 г",thick:"4,1 мм (раскрыт) / 8,8 мм (сложен)",extra:"Одна из самых тонких книжек, поддержка стилуса, 7 обновлений Android, ИК-порт.",description:"Тонкая складная книжка Honor с перископом и большой батареей."},
{id:110,brand:"POCO",name:"POCO F8 Ultra",category:"android",segment:"flagship",img:110,tag:"Звук Bose",price:63000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.9″ AMOLED, 1200×2608",hz:"120 Гц",camera:"50 МП (OIS) + 50 МП перископ 5x + 50 МП",video:"8K 30 к/с",selfie:"32 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"50 Вт",os:"Android 16 / HyperOS 3",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"218 г",thick:"7,9 мм",extra:"Стереодинамики с отдельным сабвуфером, настройка Sound by Bose, Dolby Atmos.",description:"Самый мощный POCO с перископом и беспроводной зарядкой 50 Вт."},
{id:111,brand:"Xiaomi",name:"Xiaomi 17T Pro",category:"android",segment:"flagship",img:111,tag:"Leica",price:62000,year:2026,chip:"MediaTek Dimensity 9500",screen:"6.83″ AMOLED, 1280×2772",hz:"144 Гц",camera:"50 МП (OIS) + 50 МП перископ 5x + 12 МП",video:"8K 30 к/с",selfie:"32 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"50 Вт",os:"Android 16 / HyperOS 3",memory:"12 ГБ RAM; 256/512 ГБ, 1 ТБ",ip:"IP68",weight:"219 г",thick:"8,25 мм",extra:"Оптика Leica, перископ 5x, кремний-углеродная батарея 7000 мА·ч.",description:"Флагман Xiaomi по разумной цене с перископом Leica и батареей 7000 мА·ч."},
{id:112,brand:"Google",name:"Google Pixel 10",category:"android",segment:"flagship",img:112,tag:"Tensor G5",price:63000,year:2025,chip:"Google Tensor G5",screen:"6.3″ OLED, 1080×2424",hz:"60–120 Гц",camera:"48 МП + 13 МП + 10,8 МП телевик 5x",video:"4K 60 к/с",selfie:"10,5 МП",battery:"4970 мА·ч",charge:"USB-C, проводная 30 Вт",wireless:"Qi2 до 15 Вт",os:"Android 16",memory:"12 ГБ RAM; 128/256 ГБ",ip:"IP68",weight:"204 г",thick:"8,6 мм",extra:"Первый базовый Pixel с телевиком 5x, 7 лет обновлений, магнитная зарядка Qi2.",description:"Компактный Pixel с телевиком 5x и долгой поддержкой обновлений."},
{id:113,brand:"OnePlus",name:"OnePlus 15R",category:"android",segment:"flagship",img:113,tag:"Цена/качество",price:57000,year:2025,chip:"Snapdragon 8 Gen 5",screen:"6.83″ AMOLED, 1272×2800",hz:"165 Гц",camera:"50 МП (OIS) + 8 МП ультраширокая",video:"4K 120 к/с",selfie:"32 МП",battery:"7400 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android 16 / OxygenOS 16",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69K",weight:"213 г",thick:"8,1 мм",extra:"Батарея 7400 мА·ч, экран 165 Гц, ультразвуковой сканер, ИК-порт.",description:"Доступный флагман OnePlus с огромной батареей и экраном 165 Гц."},
{id:114,brand:"Samsung",name:"Galaxy S25 Edge",category:"android",segment:"flagship",img:114,tag:"Самый тонкий",price:54000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"6.7″ Dynamic AMOLED 2X, 1440×3120",hz:"1–120 Гц",camera:"200 МП (OIS) + 12 МП ультраширокая",video:"8K 30 к/с",selfie:"12 МП",battery:"3900 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 15 / One UI 7",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"163 г",thick:"5,8 мм",extra:"Титановая рамка, Gorilla Glass Ceramic 2, 7 лет обновлений, Galaxy AI.",description:"Сверхтонкий флагман Samsung толщиной 5,8 мм с камерой 200 МП."},
{id:115,brand:"Honor",name:"Honor 400 Pro",category:"android",segment:"flagship",img:115,tag:"200 МП",price:51000,year:2025,chip:"Snapdragon 8 Gen 3",screen:"6.7″ AMOLED, 1280×2800",hz:"120 Гц",camera:"200 МП (OIS) + 50 МП телевик 3x + 12 МП",video:"4K 30 к/с",selfie:"50 МП + 2 МП",battery:"5300 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"50 Вт",os:"Android 15 / MagicOS 9",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69",weight:"205 г",thick:"8,1 мм",extra:"Камера 200 МП с телевиком 3x, ИИ-функции для фото, ИК-порт, стереодинамики.",description:"Флагманский Honor с камерой 200 МП и беспроводной зарядкой 50 Вт."},
{id:116,brand:"Apple",name:"iPhone 16 Pro",category:"apple",segment:"flagship",img:116,tag:"Титан и 5x зум",price:91000,year:2024,chip:"Apple A18 Pro",screen:"6.3″ LTPO OLED Super Retina XDR, 2622×1206",hz:"1–120 Гц ProMotion",camera:"48 + 48 + 12 МП, перископ 5x",video:"4K 120 к/с, Dolby Vision, ProRes",selfie:"12 МП",battery:"3582 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe до 25 Вт, Qi2 15 Вт",os:"iOS",memory:"8 ГБ RAM; 128 ГБ–1 ТБ",ip:"IP68",weight:"199 г",thick:"8,25 мм",extra:"Титановая рамка, кнопка «Камера», LiDAR, Always-On дисплей.",description:"Компактный Pro-iPhone прошлого поколения с перископом 5x — заметно дешевле 17 Pro."},
{id:117,brand:"Apple",name:"iPhone 16 Pro Max",category:"apple",segment:"flagship",img:117,tag:"Большой Pro",price:97000,year:2024,chip:"Apple A18 Pro",screen:"6.9″ LTPO OLED Super Retina XDR, 2868×1320",hz:"1–120 Гц ProMotion",camera:"48 + 48 + 12 МП, перископ 5x",video:"4K 120 к/с, Dolby Vision, ProRes",selfie:"12 МП",battery:"4685 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe до 25 Вт, Qi2 15 Вт",os:"iOS",memory:"8 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"227 г",thick:"8,25 мм",extra:"Титановая рамка, кнопка «Камера», LiDAR, спутниковый SOS.",description:"Самый большой iPhone 2024 года с отличной автономностью и перископом."},
{id:118,brand:"Apple",name:"iPhone 15",category:"apple",segment:"mid",img:118,tag:"Доступный iPhone",price:56000,year:2023,chip:"Apple A16 Bionic",screen:"6.1″ OLED Super Retina XDR, 2556×1179",hz:"60 Гц",camera:"48 МП основная + 12 МП ультраширокая",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП",battery:"3349 мА·ч",charge:"USB-C, 50% за 30 мин (адаптер 20 Вт)",wireless:"MagSafe и Qi2 до 15 Вт",os:"iOS",memory:"6 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"171 г",thick:"7,8 мм",extra:"Dynamic Island, USB-C, Face ID, спутниковый SOS.",description:"Один из самых доступных iPhone с Dynamic Island и камерой 48 МП."},
{id:119,brand:"Samsung",name:"Galaxy S25+",category:"android",segment:"flagship",img:119,tag:"Большой S",price:77000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"6.7″ Dynamic AMOLED 2X, 3120×1440",hz:"1–120 Гц",camera:"50 + 12 + 10 МП, телевик 3x",video:"8K 30 к/с, 4K 60 к/с",selfie:"12 МП",battery:"4900 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"15 Вт, реверсивная",os:"Android / One UI",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"190 г",thick:"7,3 мм",extra:"Galaxy AI, 7 лет обновлений, UWB, DeX.",description:"Флагман Samsung с QHD+ экраном и быстрой зарядкой 45 Вт без размеров Ultra."},
{id:120,brand:"Samsung",name:"Galaxy S24 FE",category:"android",segment:"mid",img:120,tag:"Fan Edition",price:37000,year:2024,chip:"Exynos 2400e",screen:"6.7″ Dynamic AMOLED 2X, 2340×1080",hz:"120 Гц",camera:"50 + 12 + 8 МП, телевик 3x",video:"8K 30 к/с, 4K 60 к/с",selfie:"10 МП",battery:"4700 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт, реверсивная",os:"Android / One UI",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"213 г",thick:"8 мм",extra:"Galaxy AI, 7 лет обновлений, стекло Gorilla Glass Victus+.",description:"Доступный «почти флагман» Samsung с телевиком 3x и защитой IP68."},
{id:121,brand:"Xiaomi",name:"Xiaomi 15T Pro",category:"android",segment:"flagship",img:121,tag:"Leica 5x",price:60000,year:2025,chip:"MediaTek Dimensity 9400+",screen:"6.83″ AMOLED, 2772×1280",hz:"144 Гц",camera:"50 + 50 + 12 МП, перископ 5x",video:"8K 30 к/с, 4K 120 к/с",selfie:"32 МП",battery:"5500 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android / HyperOS",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"210 г",thick:"8 мм",extra:"Оптика Leica, стереодинамики Dolby Atmos, Gorilla Glass 7i.",description:"Флагманский Xiaomi с перископом 5x и беспроводной зарядкой 50 Вт по цене ниже Ultra."},
{id:122,brand:"POCO",name:"POCO F7",category:"android",segment:"mid",img:122,tag:"Батарея 6500",price:36000,year:2025,chip:"Snapdragon 8s Gen 4",screen:"6.83″ AMOLED, 2772×1280",hz:"120 Гц",camera:"50 МП основная + 8 МП ультраширокая",video:"4K 60 к/с",selfie:"20 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"215,7 г",thick:"8,2 мм",extra:"Реверсивная проводная зарядка 22,5 Вт, ИК-порт, стереодинамики.",description:"Производительный POCO для игр с флагманским уровнем чипа и большой батареей."},
{id:123,brand:"Redmi",name:"Redmi Note 14",category:"android",segment:"budget",img:123,tag:"108 МП",price:16000,year:2025,chip:"MediaTek Helio G99 Ultra",screen:"6.67″ AMOLED, 2400×1080",hz:"120 Гц",camera:"108 + 2 + 2 МП",video:"Full HD 60 к/с",selfie:"20 МП",battery:"5500 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"6/8 ГБ RAM; 128/256 ГБ",ip:"IP54",weight:"196,5 г",thick:"8,2 мм",extra:"Слот microSD, разъём 3,5 мм, NFC (в зависимости от рынка).",description:"Популярный недорогой Redmi с AMOLED-экраном и камерой 108 МП."},
{id:124,brand:"Honor",name:"Honor X9d",category:"android",segment:"mid",img:124,tag:"8300 мА·ч",price:30000,year:2025,chip:"Snapdragon 6 Gen 4",screen:"6.79″ AMOLED, 2640×1200",hz:"120 Гц",camera:"108 МП основная + 5 МП ультраширокая",video:"4K 30 к/с",selfie:"16 МП",battery:"8300 мА·ч",charge:"USB-C, проводная 66 Вт",wireless:"Нет",os:"Android / MagicOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69K",weight:"193 г",thick:"7,8 мм",extra:"Защита от падений до 2,5 м, яркость до 6000 нит, NFC.",description:"Тонкий и прочный Honor с рекордной для своего класса батареей."},
{id:125,brand:"realme",name:"realme GT 8 Pro",category:"android",segment:"flagship",img:125,tag:"Ricoh GR",price:65000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.79″ AMOLED, 3136×1440",hz:"144 Гц",camera:"50 + 200 + 50 МП, перископ 3x",video:"8K 30 к/с, 4K 120 к/с",selfie:"32 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 120 Вт",wireless:"50 Вт",os:"Android / realme UI",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"214 г",thick:"8,2 мм",extra:"Оптика Ricoh GR, ультразвуковой сканер отпечатков, яркость до 7000 нит.",description:"Флагман realme с перископом 200 МП, батареей 7000 мА·ч и официальной гарантией в России."},
{id:126,brand:"realme",name:"realme 15 Pro",category:"android",segment:"mid",img:126,tag:"7000 мА·ч",price:30000,year:2025,chip:"Snapdragon 7 Gen 4",screen:"6.8″ OLED, 2800×1280",hz:"144 Гц",camera:"50 МП основная + 50 МП ультраширокая",video:"4K 60 к/с",selfie:"50 МП",battery:"7000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android / realme UI",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"187 г",thick:"7,7 мм",extra:"Яркость до 6500 нит, стереодинамики, ИК-порт.",description:"Тонкий средний класс с батареей 7000 мА·ч и защитой IP69."},
{id:127,brand:"Tecno",name:"Tecno Pova 7 Pro",category:"android",segment:"budget",img:127,tag:"Магнитная зарядка",price:22000,year:2025,chip:"MediaTek Dimensity 7300 Ultimate",screen:"6.78″ AMOLED, 2720×1224",hz:"144 Гц",camera:"64 МП основная + 8 МП ультраширокая",video:"4K 30 к/с",selfie:"13 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Магнитная до 30 Вт",os:"Android / HiOS",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"195 г",thick:"8,2 мм",extra:"Световая панель Delta на корпусе, ИК-порт, NFC, разъём 3,5 мм.",description:"Недорогой Tecno с AMOLED 144 Гц и редкой для бюджетника беспроводной зарядкой."},
{id:128,brand:"Huawei",name:"Huawei Pura 80 Ultra",category:"android",segment:"flagship",img:128,tag:"Два телевика",price:83000,year:2025,chip:"Kirin 9020",screen:"6.8″ LTPO OLED, 2848×1276",hz:"1–120 Гц",camera:"50 МП (1″) + 50 МП (3,7x) + 12,5 МП (9,4x) + 40 МП",video:"4K 60 к/с",selfie:"13 МП",battery:"5170 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"80 Вт, реверсивная 20 Вт",os:"EMUI 15 (без сервисов Google)",memory:"16 ГБ RAM; 512 ГБ / 1 ТБ",ip:"IP68/IP69",weight:"233,5 г",thick:"8,3 мм",extra:"Сенсор 1″, переключаемый телеобъектив 3,7x/9,4x, стекло Kunlun Glass 2.",description:"Камерофон Huawei с двумя телеобъективами и сенсором дюймового формата."},
{id:129,brand:"OnePlus",name:"OnePlus 13R",category:"android",segment:"mid",img:129,tag:"Флагманский чип",price:41000,year:2025,chip:"Snapdragon 8 Gen 3",screen:"6.78″ LTPO AMOLED, 2780×1264",hz:"1–120 Гц",camera:"50 + 50 + 8 МП, телевик 2x",video:"4K 60 к/с",selfie:"16 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android / OxygenOS",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"206 г",thick:"8 мм",extra:"Gorilla Glass 7i с двух сторон, ИК-порт, 4 года обновлений Android.",description:"Доступный OnePlus с флагманским чипом прошлого года и телевиком 2x."},
{id:130,brand:"Google",name:"Google Pixel 9a",category:"android",segment:"mid",img:130,tag:"Чистый Android",price:39000,year:2025,chip:"Google Tensor G4",screen:"6.3″ pOLED, 2424×1080",hz:"120 Гц",camera:"48 МП основная + 13 МП ультраширокая",video:"4K 60 к/с",selfie:"13 МП",battery:"5100 мА·ч",charge:"USB-C, проводная 23 Вт",wireless:"7,5 Вт",os:"Android",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP68",weight:"186 г",thick:"8,9 мм",extra:"7 лет обновлений Android, eSIM, функции Gemini, стереодинамики.",description:"Компактный и недорогой Pixel с фирменной обработкой фото и долгой поддержкой."},
{id:131,brand:"Google",name:"Google Pixel 10 Pro XL",category:"android",segment:"flagship",img:131,tag:"Tensor G5",price:85000,year:2025,chip:"Google Tensor G5",screen:"6.8″ LTPO OLED, 2992×1344",hz:"1–120 Гц",camera:"50 + 48 + 48 МП, перископ 5x",video:"8K 30 к/с (Video Boost), 4K 60 к/с",selfie:"42 МП",battery:"5200 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Pixelsnap, Qi2.2 до 25 Вт",os:"Android",memory:"16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"232 г",thick:"8,5 мм",extra:"Магниты Pixelsnap, спутниковый SOS, термометр, 7 лет обновлений.",description:"Большой флагман Google с перископом 5x и магнитной беспроводной зарядкой."},
{id:132,brand:"Motorola",name:"Moto G56",category:"android",segment:"budget",img:132,tag:"IP69",price:18000,year:2025,chip:"MediaTek Dimensity 7060",screen:"6.72″ IPS LCD, 2400×1080",hz:"120 Гц",camera:"50 МП основная + 8 МП ультраширокая",video:"Full HD 60 к/с",selfie:"32 МП",battery:"5200 мА·ч",charge:"USB-C, проводная 30 Вт",wireless:"Нет",os:"Android",memory:"4/8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"200 г",thick:"8,4 мм",extra:"Стереодинамики Dolby Atmos, разъём 3,5 мм, слот microSD, Gorilla Glass 7i.",description:"Защищённый бюджетный Motorola с 5G и почти чистым Android."},
{id:133,brand:"Infinix",name:"Infinix Hot 60 Pro+",category:"android",segment:"budget",img:133,tag:"Толщина 6 мм",price:17000,year:2025,chip:"MediaTek Helio G200",screen:"6.78″ AMOLED, 2720×1224",hz:"144 Гц",camera:"50 МП основная",video:"2K 30 к/с",selfie:"13 МП",battery:"5160 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android / XOS",memory:"6/8 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"155 г",thick:"6 мм",extra:"RGB-подсветка на корпусе, стереодинамики JBL, ИК-порт, FM-радио.",description:"Один из самых тонких смартфонов на рынке по цене бюджетника."},
{id:134,brand:"Redmi",name:"Redmi Note 17",category:"android",segment:"budget",img:134,tag:"7700 мА·ч",price:22000,year:2026,chip:"Snapdragon 6s 4G Gen 2",screen:"6.99″ AMOLED, 2396×1080",hz:"120 Гц",camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"16 МП",battery:"7700 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android / HyperOS 3",memory:"4/6/8 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"224 г",thick:"8,45 мм",extra:"Слот microSD, NFC, огромный экран почти 7″. Версия 4G.",description:"Свежий бюджетный Redmi 2026 года с огромной батареей и AMOLED-экраном."},
{id:135,brand:"Redmi",name:"Redmi 17",category:"android",segment:"budget",img:135,tag:"7500 мА·ч",price:17000,year:2026,chip:"MediaTek Helio G91 Ultra",screen:"6.9″ IPS LCD, 1600×720",hz:"120 Гц",camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"8 МП",battery:"7500 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android / HyperOS 3",memory:"4/6 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"232 г",thick:"8,8 мм",extra:"NFC, разъём 3,5 мм, слот microSD.",description:"Самый доступный Redmi 2026 года с батареей на 7500 мА·ч."},
{id:136,brand:"POCO",name:"POCO X8",category:"android",segment:"mid",img:136,tag:"8340 мА·ч",price:22000,year:2026,chip:"Snapdragon 6s Gen 4",screen:"6.83″ AMOLED, 2772×1280",hz:"120 Гц",camera:"50 МП основная + 2 МП",video:"Full HD 30 к/с",selfie:"16 МП",battery:"8340 мА·ч",charge:"USB-C, проводная 67 Вт",wireless:"Нет",os:"Android / HyperOS 3",memory:"6/8/12 ГБ RAM; 128/256 ГБ",ip:"IP68/IP69K",weight:"223 г",thick:"8,6 мм",extra:"Кремний-углеродная батарея, реверсивная зарядка 22,5 Вт, ИК-порт, NFC, Gorilla Glass Victus 2.",description:"Недорогой POCO 2026 года с рекордной батареей и полной защитой от воды."},
{id:137,brand:"Xiaomi",name:"Xiaomi 17T",category:"android",segment:"mid",img:137,tag:"Leica 5x",price:46000,year:2026,chip:"MediaTek Dimensity 8500-Ultra",screen:"6.59″ AMOLED, 2756×1268",hz:"120 Гц",camera:"50 + 50 + 12 МП, перископ 5x",video:"4K 60 к/с, HDR10+",selfie:"32 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 67 Вт",wireless:"Нет",os:"Android / HyperOS 3",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"200 г",thick:"8,17 мм",extra:"Оптика Leica, поддержка двух eSIM, Wi-Fi 6E, реверсивная зарядка 22,5 Вт.",description:"Компактный Xiaomi 2026 года с перископом 5x по цене среднего класса."},
{id:138,brand:"Samsung",name:"Galaxy A27 5G",category:"android",segment:"budget",img:138,tag:"6 лет обновлений",price:27000,year:2026,chip:"Snapdragon 6 Gen 3",screen:"6.7″ Super AMOLED, 2340×1080",hz:"120 Гц",camera:"50 + 5 + 2 МП",video:"4K 30 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"Нет",os:"Android / One UI 8.5",memory:"6/8 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"200 г",thick:"7,8 мм",extra:"Оптическая стабилизация, Gorilla Glass Victus+, слот microSD, 6 лет обновлений.",description:"Новый недорогой Samsung 2026 года с 5G, AMOLED и долгой поддержкой."},
];

const segmentNames={budget:"Бюджетный",mid:"Средний класс",flagship:"Флагман"};

const changelog=[
 ["💰","<b>Честные цены.</b> У каждой цены видно, когда и по какому источнику она проверена. Если свежей цены не нашли, так и написано: «Примерная оценка»."],
 ["🇷🇺","<b>Точный тег «официально».</b> Теперь он стоит только у моделей с подтверждённым стартом продаж в России, со ссылкой на источник. Раньше его получали все телефоны бренда."],
 ["🛒","<b>Где купить.</b> В окне модели и в сравнении появились кнопки поиска на Ozon, Wildberries и Яндекс Маркете."],
 ["⚖️","<b>Сравнение до четырёх моделей.</b> Лучшее значение в каждой строке подсвечено, теперь и для веса, толщины и беспроводной зарядки. Ссылкой на сравнение можно поделиться."]
];

const $=id=>document.getElementById(id);
const grid=$("phoneGrid"),search=$("search"),brandSelect=$("brandSelect"),
 priceSelect=$("priceSelect"),sortSelect=$("sortSelect"),modal=$("modal"),
 modalContent=$("modalContent"),compareBar=$("compareBar");

let segmentFilter="all",categoryFilter="all",favoritesOnly=false;
let favorites=[],selectedCompare=[],lastFocus=null;

const shortChip=c=>String(c).split(" (")[0];
const fmtPrice=n=>"≈ "+n.toLocaleString("ru-RU").replace(/,/g," ")+" ₽";
const num=s=>{const m=String(s).replace(/\s/g,"").match(/\d+/);return m?Number(m[0]):0};
const batteryCapacity=p=>{const values=[...String(p.battery).matchAll(/\d+/g)].map(m=>Number(m[0]));return values.length?Math.max(...values):0};
const maxNum=s=>Math.max(0,...(String(s).replace(/(\d)\s(\d)/g,"$1$2").match(/\d+(?:[.,]\d+)?/g)||[]).map(x=>parseFloat(x.replace(",","."))));
const screenSize=p=>parseFloat(String(p.screen).replace(",","."))||0;
const maxHz=p=>Math.max(0,...(String(p.hz).match(/\d+/g)||[]).map(Number));
const chargeW=p=>{const m=String(p.charge).match(/(\d+)\s*Вт/g);return m?Math.max(...m.map(x=>parseInt(x,10))):0};
const hasWireless=p=>!/^(нет|не поддерживается)/i.test(String(p.wireless).trim());
const isFoldable=p=>/Fold|Flip|Razr|Magic V\d|Mate X/i.test(p.name);

/* ===== Проверка цен =====
   PRICE_CHECK: id → [источник, когда проверена, версия памяти, к которой относится цена].
   Цена нового телефона, округлена до тысячи; глобальная версия, если в записи не сказано иначе.
   У iBrat берём цену «наличными», если она указана: при оплате картой дороже примерно на 10%. Модели нет в списке — свежая цена
   не найдена, и сайт честно пишет «Примерная оценка». Меняешь price — обнови и эту запись. */
const PRICE_SOURCES={
 palert:["Palert, медиана маркетплейсов","https://palert.ru/blog/sravnenie-cen-smartfonov/"],
 ibrat:["магазин iBrat","https://ibrat.ru/catalog/smartfony/"],
 biggeek:["магазин BigGeek","https://e-katalog.com.ru/cellphones/HUAWEI-PURA-80-ULTRA-512GB/"],
 droida:["магазин 2droida","https://2droida.ru/catalog/smartfony/smartfony-oneplus/oneplus-16/"],
 priceru:["минимум по магазинам, price.ru","https://price.ru/mobilnye-telefony/"],
 regard:["магазин Регард","https://www.regard.ru/"],
 xiaomi18:["цена на старте продаж, rg.ru","https://rg.ru/2026/11/18/xiaomi-predstavila-v-rossii-smartfony-18-pro-i-18-pro-max.html"],
 findx10:["цена на старте продаж, kod.ru","https://kod.ru/oppo-find-x10-rossiya-ceny"]
};
const PRICE_CHECK={
 1:["palert","ноябрь 2026","128 ГБ"],
 2:["palert","ноябрь 2026","256 ГБ"],
 3:["palert","ноябрь 2026","256 ГБ"],
 4:["ibrat","24.12.2026","4/128 ГБ"],
 5:["ibrat","24.12.2026","8/256 ГБ"],
 6:["ibrat","24.12.2026","12/256 ГБ"],
 14:["ibrat","24.12.2026","8/256 ГБ"],
 15:["ibrat","24.12.2026","12/256 ГБ"],
 24:["ibrat","24.12.2026","12/256 ГБ"],
 25:["ibrat","24.12.2026","16/512 ГБ"],
 26:["palert","ноябрь 2026","256 ГБ"],
 27:["palert","ноябрь 2026","256 ГБ"],
 28:["regard","декабрь 2026","16/512 ГБ"],
 30:["palert","ноябрь 2026","12/256 ГБ"],
 31:["findx10","ноябрь 2026","12/256 ГБ"],
 32:["ibrat","24.12.2026","16/512 ГБ"],
 34:["droida","24.12.2026","16/512 ГБ, китайская версия"],
 35:["ibrat","24.12.2026","16/512 ГБ"],
 36:["palert","ноябрь 2026","12/256 ГБ"],
 37:["palert","ноябрь 2026","12/512 ГБ"],
 38:["ibrat","24.12.2026","256 ГБ"],
 39:["ibrat","24.12.2026","12/256 ГБ"],
 42:["ibrat","24.12.2026","12/512 ГБ"],
 43:["ibrat","24.12.2026","12/256 ГБ"],
 45:["ibrat","24.12.2026","12/256 ГБ"],
 46:["ibrat","24.12.2026","12/256 ГБ"],
 47:["ibrat","24.12.2026","12/256 ГБ"],
 48:["ibrat","24.12.2026","12/512 ГБ"],
 49:["palert","ноябрь 2026","256 ГБ"],
 50:["palert","ноябрь 2026","12/256 ГБ"],
 51:["ibrat","24.12.2026","12/256 ГБ"],
 53:["ibrat","24.12.2026","16/256 ГБ"],
 54:["priceru","24.12.2026","базовую версию"],
 55:["ibrat","24.12.2026","12/256 ГБ"],
 56:["ibrat","24.12.2026","12/256 ГБ"],
 57:["ibrat","24.12.2026","8/256 ГБ"],
 58:["ibrat","24.12.2026","8/256 ГБ"],
 59:["ibrat","24.12.2026","128 ГБ, только eSIM"],
 60:["ibrat","24.12.2026","12/256 ГБ"],
 61:["ibrat","24.12.2026","6/128 ГБ"],
 63:["ibrat","24.12.2026","4/256 ГБ"],
 70:["ibrat","24.12.2026","8/256 ГБ"],
 71:["ibrat","24.12.2026","6/128 ГБ"],
 75:["ibrat","24.12.2026","4/64 ГБ"],
 79:["regard","декабрь 2026","8/256 ГБ"],
 80:["palert","ноябрь 2026","8/256 ГБ"],
 81:["ibrat","24.12.2026","8/256 ГБ"],
 83:["ibrat","24.12.2026","8/256 ГБ"],
 84:["palert","ноябрь 2026","12/512 ГБ"],
 85:["ibrat","24.12.2026","8/256 ГБ"],
 88:["ibrat","24.12.2026","8/128 ГБ"],
 92:["ibrat","24.12.2026","8/128 ГБ"],
 94:["regard","декабрь 2026","12/256 ГБ"],
 96:["ibrat","24.12.2026","12/256 ГБ"],
 97:["ibrat","24.12.2026","12/256 ГБ"],
 98:["ibrat","24.12.2026","12/256 ГБ"],
 101:["ibrat","24.12.2026","12/256 ГБ"],
 102:["ibrat","24.12.2026","16/512 ГБ"],
 103:["xiaomi18","ноябрь 2026","12/256 ГБ"],
 104:["regard","декабрь 2026","16/512 ГБ"],
 106:["ibrat","24.12.2026","256 ГБ, только eSIM"],
 110:["ibrat","24.12.2026","16/512 ГБ"],
 111:["ibrat","24.12.2026","12/512 ГБ"],
 112:["ibrat","24.12.2026","12/256 ГБ"],
 113:["ibrat","24.12.2026","12/256 ГБ"],
 114:["ibrat","24.12.2026","12/256 ГБ"],
 115:["ibrat","24.12.2026","12/512 ГБ"],
 116:["ibrat","24.12.2026","128 ГБ, две SIM"],
 117:["ibrat","24.12.2026","256 ГБ"],
 118:["ibrat","24.12.2026","128 ГБ"],
 119:["ibrat","24.12.2026","12/256 ГБ"],
 120:["ibrat","24.12.2026","8/128 ГБ"],
 121:["ibrat","24.12.2026","12/512 ГБ"],
 122:["ibrat","24.12.2026","12/256 ГБ"],
 123:["ibrat","24.12.2026","6/128 ГБ"],
 124:["priceru","24.12.2026","базовую версию"],
 125:["ibrat","24.12.2026","12/256 ГБ"],
 126:["priceru","24.12.2026","базовую версию"],
 128:["biggeek","21.12.2026","16/512 ГБ"],
 129:["ibrat","24.12.2026","12/256 ГБ"],
 130:["ibrat","24.12.2026","8/128 ГБ"],
 131:["ibrat","24.12.2026","16/256 ГБ"],
 134:["ibrat","24.12.2026","8/256 ГБ"],
 135:["regard","декабрь 2026","4/128 ГБ"],
 136:["ibrat","24.12.2026","6/128 ГБ"],
 137:["ibrat","24.12.2026","12/256 ГБ"],
 138:["regard","октябрь 2026","6/128 ГБ"]
};

/* ===== Работа в РФ и СНГ =====
   RU_LAUNCH — модели, у которых был официальный старт продаж в России. Ключ — id модели,
   значение — ссылка на подтверждение (новость о старте продаж или российский сайт бренда).
   Нет ссылки — нет тега: модель считается параллельным импортом.
   Samsung здесь нет намеренно: бренд официально не поставляет смартфоны в Россию
   и остаётся в перечне параллельного импорта (РИА Новости, 04.05.2026).
   chinaOnly — модели, которые продаются только в китайской версии: нет сервисов Google,
   может не быть диапазона LTE B20. Остальные модели продаются в глобальной версии
   и поддерживают LTE-диапазоны операторов России и СНГ (B1/B3/B7/B8/B20). */
const RU_LAUNCH={
 7:"https://hi-tech.mail.ru/review/132783-vivo-v50-review/",
 12:"https://www.oppo.com/ru/smartphones/",
 16:"https://ichip.ru/novosti/poco-m7-pro-5g-poyavilsya-v-prodazhe-v-rossii-910312",
 17:"https://mobile-review.com/all/news/startovali-prodazhi-smartfonov-serii-poco-x7/",
 18:"https://mobile-review.com/all/news/na-rossijskom-rynke-nachalis-prodazhi-smartfona-realme-c75/",
 19:"https://mobile-review.com/all/news/smartfony-realme-14-pro-postupili-v-prodazhu/",
 20:"https://mobile-review.com/all/news/m-video-eldorado-nachala-prodavat-smartfon-redmi-14c/",
 21:"https://3dnews.ru/1118164/v-rossii-nachalis-prodazhi-smartfonov-serii-xiaomi-redmi-note-14-ot-18-999-rublej",
 22:"https://megaobzor.com/Smartfon-iQOO-Z10-pojavilsja-v-rossiiskoi-prodazhe.html",
 24:"https://ichip.ru/novosti/oficialno-xiaomi-15t-i-15t-pro-vyshli-v-rossii-931142",
 25:"https://mobile-review.com/all/news/na-rossijskom-rynke-startovali-prodazhi-smartfonov-serii-xiaomi-15/",
 28:"https://rozetked.me/news/44744-v-rossii-startovali-prodazhi-xiaomi-17-i-17-ultra-po-cene-ot-84-990-rubley",
 29:"https://rozetked.me/news/46167-vivo-ob-yavila-o-starte-prodazh-fotoflagmana-x300-ultra-v-rossii",
 31:"https://4pda.to/2026/11/25/463717/kamerofony_oppo_find_x10_i_find_x10_pro_max_postupili_v_prodazhu_v_rossii",
 32:"https://4pda.to/2026/11/25/463717/kamerofony_oppo_find_x10_i_find_x10_pro_max_postupili_v_prodazhu_v_rossii",
 37:"https://3dnews.ru/1136958/v-rossii-startovali-prodagi-smartfona-honor-magic-8-pro-so-snapdragon-8-elite-gen-5-po-tsene119-990-rubley",
 42:"https://mobile-review.com/all/news/na-rossijskom-rynke-startovali-prodazhi-smartfonov-serii-xiaomi-15/",
 45:"https://3dnews.ru/1118164/v-rossii-nachalis-prodazhi-smartfonov-serii-xiaomi-redmi-note-14-ot-18-999-rublej",
 47:"https://rozetked.me/news/44744-v-rossii-startovali-prodazhi-xiaomi-17-i-17-ultra-po-cene-ot-84-990-rubley",
 48:"https://3dnews.ru/1135751/v-rossii-nachalis-prodagi-smartfonov-redmi-note-15",
 52:"https://mobile-review.com/all/news/v-rossii-nachalis-prodazhi-pervogo-pro-smartfona-ot-cmf-subbrenda-nothing/",
 54:"https://rozetked.me/news/42590-vivo-predstavila-flagmanskie-x300-i-x300-pro-dlya-rossiyskogo-rynka",
 55:"https://ichip.ru/novosti/smartfony-poco-f7-pro-i-poco-f7-ultra-uzhe-mozhno-kupit-v-rossii-908472",
 56:"https://rozetked.me/news/40258-v-rossii-startovali-prodazhi-honor-400-i-400-pro-ot-40-990-rubley",
 61:"https://3dnews.ru/1135751/v-rossii-nachalis-prodagi-smartfonov-redmi-note-15",
 62:"https://mobile-review.com/all/news/startovali-prodazhi-redmi-15-s-samym-yomkim-akkumulyatorom-sredi-smartfonov-xiaomi/",
 63:"https://mobile-review.com/all/news/v-rossii-startovali-prodazhi-byudzhetnogo-smartfona-redmi-15c/",
 64:"https://hi-tech.mail.ru/news/140945-byudzhetnye-poco-m8-i-poco-m8-pro-priehali-v-rossiyu/",
 65:"https://mobile-review.com/all/news/ultratonkie-tecno-spark-slim-i-megabook-s14-postupili-v-prodazhu-v-rossii/",
 66:"https://t-j.ru/news/tecno-pova7-in-russia/",
 67:"https://3dnews.ru/1137068/infinix-predstavila-v-rossii-smartfoni-note-edge-note-60-i-note-60-pro",
 68:"https://3dnews.ru/1129758/v-rossii-postupili-v-prodagu-smartfoni-infinix-hot-60-pro-i-hot-60-pro-po-tsene-ot-12-990-rubley",
 69:"https://mobile-review.com/all/news/startovali-prodazhi-ultratonkogo-honor-x8d-s-gigantskoj-batareej/",
 72:"https://hi-tech.mail.ru/news/142791-v-rossii-startovali-prodazhi-avtonomnyh-realme-c85-5g-i-c85-pro/",
 74:"https://mobile-review.com/all/news/v-rossii-startovali-prodazhi-smartfona-oppo-a6-pro-s-akkumulyatorom-7000-mach/",
 76:"https://t-j.ru/news/honor-x7d-in-russia/",
 77:"https://3dnews.ru/1128383/v-rossii-startovali-prodagi-krayne-dostupnogo-smartfona-infinix-smart-10",
 78:"https://mobile-review.com/all/news/na-rossijskom-rynke-startovali-prodazhi-smartfona-nachalnogo-urovnya-redmi-a5/",
 79:"https://mobile-review.com/all/news/v-rossii-nachalis-prodazhi-byudzhetnogo-smartfona-ot-poco/",
 83:"https://3dnews.ru/1135751/v-rossii-nachalis-prodagi-smartfonov-redmi-note-15",
 84:"https://rozetked.me/news/44992-v-rossii-startovali-prodazhi-poco-x8-pro-i-x8-pro-max-po-cene-ot-34-990-rubley",
 85:"https://3dnews.ru/1138756/smartfoni-realme-16-pro-i-realme-16-pro-postupili-v-prodagu-v-rossii",
 86:"https://3dnews.ru/1117712/v-rossii-nachalis-prodagi-neubivaemogo-smartfona-honor-x9c-s-elegantnim-dizaynom",
 87:"https://hi-tech.mail.ru/news/132560-infinix-gt-30-pro-preview/",
 89:"https://www.ixbt.com/live/mobile/v-rossii-nachalis-prodazhi-vivo-v60-i-vivo-v60-lite-smartfonov-s-batareyami-na-6500-mach.html",
 90:"https://3dnews.ru/1130581/v-rossii-postupili-v-prodagu-smartfoni-huawei-nova-14-pro-i-nova-14-s-poddergkoy-ii-po-tsene-ot-39-999-rubley",
 91:"https://www.oppo.com/ru/smartphones/",
 94:"https://3dnews.ru/1137068/infinix-predstavila-v-rossii-smartfoni-note-edge-note-60-i-note-60-pro",
 95:"https://rozetked.me/news/45806-tecno-predstavila-v-rossii-seriyu-camon-50-po-cene-ot-19-999-rubley",
 98:"https://rozetked.me/news/42729-v-rossii-startovali-prodazhi-oneplus-15-flagman-oneplus-v-novom-dizayne",
 99:"https://mobile-review.com/all/news/v-rossii-startovali-prodazhi-smartfonov-huawei-pura-80-pro-i-pura-80-ultra/",
 100:"https://rozetked.me/news/42590-vivo-predstavila-flagmanskie-x300-i-x300-pro-dlya-rossiyskogo-rynka",
 103:"https://rg.ru/2026/11/18/xiaomi-predstavila-v-rossii-smartfony-18-pro-i-18-pro-max.html",
 104:"https://mobile-review.com/all/?p=233481",
 105:"https://www.oppo.com/ru/smartphones/",
 107:"https://trashbox.ru/link/2025-12-10-startovali-prodazhi-iqoo-15",
 109:"https://mobile-review.com/all/news/prodazhi-honor-magic-v5-nachalis-v-rossii/",
 111:"https://rozetked.me/news/46356-v-rossii-startovali-prodazhi-xiaomi-17t-i-17t-pro-po-cene-ot-44-990-rubley",
 115:"https://rozetked.me/news/40258-v-rossii-startovali-prodazhi-honor-400-i-400-pro-ot-40-990-rubley",
 121:"https://ichip.ru/novosti/oficialno-xiaomi-15t-i-15t-pro-vyshli-v-rossii-931142",
 122:"https://3dnews.ru/1126088/v-rossii-nachalis-prodagi-smartfona-poco-f7-s-chipom-snapdragon-8s-gen-4-i-tsenoy-ot-39-990-rubley/amp",
 123:"https://3dnews.ru/1118164/v-rossii-nachalis-prodazhi-smartfonov-serii-xiaomi-redmi-note-14-ot-18-999-rublej",
 124:"https://mobile-review.com/all/news/smartfon-honor-x9d-postupil-v-prodazhu-v-rossii/",
 125:"https://mobile-review.com/all/news/v-rossii-nachalis-prodazhi-smartfona-realme-gt-8-pro/",
 126:"https://rozetked.me/news/42302-v-rossii-startovali-prodazhi-realme-15-pro-15-5g-i-15t-po-cene-ot-21-999-rubley",
 127:"https://t-j.ru/news/tecno-pova7-in-russia/",
 128:"https://mobile-review.com/all/news/v-rossii-startovali-prodazhi-smartfonov-huawei-pura-80-pro-i-pura-80-ultra/",
 133:"https://3dnews.ru/1129758/v-rossii-postupili-v-prodagu-smartfoni-infinix-hot-60-pro-i-hot-60-pro-po-tsene-ot-12-990-rubley",
 134:"https://hi-tech.mail.ru/news/156176-seria-redmi-note-17-vyshla-v-rossii/",
 135:"https://mobile-review.com/all/news/xiaomi-nachala-prodavat-v-rossii-smartfon-redmi-17/",
 136:"https://mobile-review.com/all/news/v-rossii-nachalis-prodazhi-smartfona-poco-x8/",
 137:"https://rozetked.me/news/46356-v-rossii-startovali-prodazhi-xiaomi-17t-i-17t-pro-po-cene-ot-44-990-rubley"
};
const chinaOnly={23:true};
const noGoogle=p=>p.brand==="Huawei";
const CIS=[
 {code:"by",flag:"🇧🇾",name:"Беларусь",note:"Обязательной регистрации IMEI нет."},
 {code:"kz",flag:"🇰🇿",name:"Казахстан",note:"Ввезённый телефон нужно зарегистрировать по IMEI (верификация с марта 2025). Бесплатно — до 2 устройств в год из стран ЕАЭС."},
 {code:"uz",flag:"🇺🇿",name:"Узбекистан",note:"Нужна регистрация IMEI в UzIMEI. С иностранной SIM-картой в роуминге — не нужна."},
 {code:"kg",flag:"🇰🇬",name:"Кыргызстан",note:"Регистрация IMEI обязательна с 25 июня 2024, бесплатно — до 2 устройств в год."},
 {code:"tj",flag:"🇹🇯",name:"Таджикистан",note:"Действует своя система регистрации IMEI (с 2023 года)."},
 {code:"am",flag:"🇦🇲",name:"Армения",note:"Пока без регистрации IMEI; обязательную регистрацию планируют с 1 января 2027."},
 {code:"az",flag:"🇦🇿",name:"Азербайджан",note:"Ввезённый для себя телефон регистрируют по IMEI через mygov.az."}
];
function regionInfo(p){
 const cn=!!chinaOnly[p.id];
 const ru=cn?"limited":RU_LAUNCH[p.id]?"official":"import";
 return {cn,ru,cis:cn?"limited":"ok"};
}

/* Дополнительные фильтры каталога */
const FEATURES={
 compact:{label:"Компактные до 6,3″",test:p=>screenSize(p)>0&&screenSize(p)<=6.3&&!isFoldable(p)},
 big:{label:"Экран от 6,7″",test:p=>screenSize(p)>=6.7},
 battery:{label:"🔋 От 6000 мА·ч",test:p=>batteryCapacity(p)>=6000},
 fast:{label:"⚡ Зарядка от 65 Вт",test:p=>chargeW(p)>=65},
 wireless:{label:"Беспроводная зарядка",test:hasWireless},
 hz:{label:"Экран от 120 Гц",test:p=>maxHz(p)>=120},
 ip68:{label:"Защита IP68",test:p=>/IP68/.test(p.ip)},
 fold:{label:"Складные",test:isFoldable},
 fresh:{label:"Новинки 2026",test:p=>p.year>=2026},
 ru:{label:"🇷🇺 Официально в РФ",test:p=>regionInfo(p).ru==="official"},
 global:{label:"Глобальная версия",test:p=>!regionInfo(p).cn}
};
let featureFilters=new Set();

/* Оценка производительности по процессору: 10 — топ текущего поколения */
function perfScore(p){
 const c=p.chip;
 if(/A(19|20) Pro|8 Elite|Dimensity 9[45]\d\d|Dimensity 96\d\d|Tensor G[5-9]|Exynos 2[56]\d\d|Kirin 90[3-9]\d/i.test(c))return 10;
 if(/A1[89]\b|A18 Pro|A19\b|A20\b|8 Gen [2-5]|Dimensity 9[0-3]\d\d|Dimensity 8[4-9]\d\d|8s Gen [34]|Exynos 2400|Tensor G4|Kirin 90[12]\d/i.test(c))return 8;
 if(/Dimensity 8[0-3]\d\d|7\+ Gen|7s? Gen 4|Exynos 15[5-9]\d|Tensor/i.test(c))return 6.5;
 if(/7s? Gen [1-3]|Dimensity 7[2-9]\d\d|Exynos 1[45]\d\d|Helio G99|Kirin 8/i.test(c))return 5;
 if(/Dimensity [67]\d\d\d|Snapdragon [46]|Exynos 13|Helio G9|Kirin/i.test(c))return 3.5;
 return {flagship:8,mid:5,budget:2.5}[p.segment]||3;
}

/* Иллюстрация телефона — для моделей без реального фото и как запасной вариант */
function phoneArt(p){
 const palette={Apple:["#c9c3b8","#8f887c"],Samsung:["#b9c3d6","#6f7c94"],Vivo:["#9fb3cf","#536a8c"],
  Motorola:["#b7a27f","#7c6a4b"],OPPO:["#e8d7c3","#a48f75"],OnePlus:["#e5a37c","#a5603d"],
  POCO:["#b9a8de","#7562a5"],realme:["#e5d48a","#a69445"],Redmi:["#8fa9d6","#4d68a0"],
  iQOO:["#a6b0c0","#5d6879"],Xiaomi:["#d3d3d3","#8a8a8a"],
  Google:["#cfe0d4","#6f8f7a"],Honor:["#c9d8ee","#5f7fb0"],Nothing:["#e9e9e9","#9a9a9a"],
  Sony:["#c7c7cf","#4f4f5a"],ASUS:["#c9c1d9","#5b4d7c"],RedMagic:["#e6b3b3","#a33b3b"],CMF:["#f0d9b5","#c98a2b"]};
 const [c1,c2]=palette[p.brand]||["#c3cad6","#7c879a"];
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 212">
 <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>
 <rect x="30" y="8" width="100" height="196" rx="20" fill="#2b2f36"/>
 <rect x="33" y="11" width="94" height="190" rx="17" fill="url(#g)"/>
 <rect x="33" y="11" width="94" height="62" rx="17" fill="#ffffff22"/>
 <rect x="40" y="18" width="80" height="48" rx="13" fill="#00000026"/>
 <circle cx="58" cy="32" r="10" fill="#1d2026" stroke="#555b66" stroke-width="2"/>
 <circle cx="58" cy="54" r="10" fill="#1d2026" stroke="#555b66" stroke-width="2"/>
 <circle cx="80" cy="43" r="10" fill="#1d2026" stroke="#555b66" stroke-width="2"/>
 <circle cx="104" cy="32" r="4" fill="#f2e7c8"/>
 <circle cx="104" cy="54" r="3" fill="#20242b"/>
 <text x="80" y="150" text-anchor="middle" font-family="Arial" font-size="11" font-weight="700" fill="#ffffffb0">${p.brand}</text>
 </svg>`;
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}

/* Реальные фото, которые скачаны в папку img/phones.
   Ключ — id модели, значение — имя файла (с правильным расширением). */
const realPhotos={1:"assets/phone-1-fccf425b653f.webp",2:"assets/phone-2-091c12472711.webp",3:"assets/phone-3-4062eb09154c.webp",4:"assets/phone-4-96d72ad11622.webp",5:"assets/phone-5-9e7389b35d08.webp",6:"assets/phone-6-8438bfe7cde8.webp",7:"assets/phone-7-eb365dbbb660.webp",8:"assets/phone-8-0a8d02665182.webp",9:"assets/phone-9-56416dcbc20b.webp",10:"assets/phone-10-670606a1355f.webp",11:"assets/phone-11-1b49936230a6.webp",12:"assets/phone-12-956169b81ffa.webp",13:"assets/phone-13-0fa79332e8c3.webp",14:"assets/phone-14-480daff664e6.webp",15:"assets/phone-15-4e342e9cbed8.webp",16:"assets/phone-16-56babf6a4217.webp",17:"assets/phone-17-22cd088e7e9a.webp",18:"assets/phone-18-b6b5eb665e53.webp",19:"assets/phone-19-5c5a4f9b92df.webp",20:"assets/phone-20-2ea8ef25fbfe.webp",21:"assets/phone-21-b66266fa72d9.webp",22:"assets/phone-22-d353bd17719c.webp",23:"assets/phone-23-31b1666157a2.webp",24:"assets/phone-24-4ca1db4085e3.webp",25:"assets/phone-25-f4162947f6ac.webp",26:"assets/phone-26-64cd91e3eaa0.webp",27:"assets/phone-27-fd1f6109dbf4.webp",28:"assets/phone-28-46b22d0571ce.webp",29:"assets/phone-29-3dfc99bb556f.webp",30:"assets/phone-30-60f94663ec36.webp",31:"assets/phone-31-dc808ab96339.webp",32:"assets/phone-32-490c01cfc10f.webp",33:"assets/phone-33-d7483647a104.webp",34:"assets/phone-34-618ac4944869.webp",35:"assets/phone-35-7d37ac7affc4.webp",36:"assets/phone-36-8d20e5582d91.webp",37:"assets/phone-37-4cc22d171ff3.webp",38:"assets/phone-38-b339c4455594.webp",39:"assets/phone-39-65f5c536f7e3.webp",40:"assets/phone-40-5c4f9dfce262.webp",41:"assets/phone-41-1fc2b4b29dd9.webp",42:"assets/phone-42-61a3b90a7004.webp",43:"assets/phone-43-a5f118c287ea.webp",44:"assets/phone-44-2ba5afdedde9.webp",45:"assets/phone-45-30c0f36f3421.webp",46:"assets/phone-46-6df5206ceca1.webp",47:"assets/phone-47-bb432af928da.webp",48:"assets/phone-48-97bc169bf330.webp",49:"assets/phone-49-1fdeab4044af.webp",50:"assets/phone-50-f0edf044efa2.webp",51:"assets/phone-51-ea88ecc9c4b4.webp",52:"assets/phone-52-45c3158e4946.webp",53:"assets/phone-53-a20d03aead20.webp",54:"assets/phone-54-a86d36ee2d00.webp",55:"assets/phone-55-44204030d42e.webp",56:"assets/phone-56-c174874b7614.webp",57:"assets/phone-57-8f1619eec0ae.webp",58:"assets/phone-58-370ec42f3548.webp",59:"assets/phone-59-6c068756c194.webp",60:"assets/phone-60-f320fbe69170.webp",61:"assets/phone-61-8345d3d24e4d.webp",62:"assets/phone-62-45912d80f00f.webp",63:"assets/phone-63-2669fe0cbe19.webp",64:"assets/phone-64-af5647279d54.webp",65:"assets/phone-65-42a49235ad0f.webp",66:"assets/phone-66-907fcf691f91.webp",67:"assets/phone-67-761da209de4b.webp",68:"assets/phone-68-58749f3d3701.webp",69:"assets/phone-69-d4b6ec1ef3d9.webp",70:"assets/phone-70-89da09eb12c1.webp",71:"assets/phone-71-e33cb837b6a8.webp",72:"assets/phone-72-a66e999ba0aa.webp",73:"assets/phone-73-102212e07c1d.webp",74:"assets/phone-74-cbab69970b8d.webp",75:"assets/phone-75-360522a2613f.webp",76:"assets/phone-76-d4a65234614b.webp",77:"assets/phone-77-f7a95bcecc97.webp",78:"assets/phone-78-80fc2e57918d.webp",79:"assets/phone-79-7452ec635263.webp",80:"assets/phone-80-b4ef74326379.webp",81:"assets/phone-81-66ef4b8843db.webp",82:"assets/phone-82-a2cd388ead7a.webp",83:"assets/phone-83-44a0dd2df058.webp",84:"assets/phone-84-c72f227b5203.webp",85:"assets/phone-85-745f089d1c3e.webp",86:"assets/phone-86-077af9d1630c.webp",87:"assets/phone-87-7429954376cd.webp",88:"assets/phone-88-92f81a0e8a2e.webp",89:"assets/phone-89-4f7eb54d20c0.webp",90:"assets/phone-90-64c847677a9a.webp",91:"assets/phone-91-4aff97c596a3.webp",92:"assets/phone-92-9887208bec99.webp",93:"assets/phone-93-2afcaf016239.webp",94:"assets/phone-94-2fcdcdd37238.webp",95:"assets/phone-95-35396e3f2392.webp",96:"assets/phone-96-bf16730f176c.webp",97:"assets/phone-97-f8f970941c1c.webp",98:"assets/phone-98-ba72a563801d.webp",99:"assets/phone-99-17d8f8a2931d.webp",100:"assets/phone-100-35e2baeb72ec.webp",101:"assets/phone-101-c05f2f78c4cd.webp",102:"assets/phone-102-f7a47f614edb.webp",103:"assets/phone-103-69bf88ffa55c.webp",104:"assets/phone-104-983af4d5f7d8.webp",105:"assets/phone-105-8877c088b6a5.webp",106:"assets/phone-106-72d472dffef9.webp",107:"assets/phone-107-17a64b929e5b.webp",108:"assets/phone-108-63d5c5bc23e8.webp",109:"assets/phone-109-f5c380d44e49.webp",110:"assets/phone-110-008ea3b65221.webp",111:"assets/phone-111-28a0ec188f62.webp",112:"assets/phone-112-0b5d9d316390.webp",113:"assets/phone-113-bb1638eaa0df.webp",114:"assets/phone-114-7c4716fb880f.webp",115:"assets/phone-115-a6c18647e0af.webp",116:"assets/phone-116-b830d88b6645.webp",117:"assets/phone-117-6b509f40c02c.webp",118:"assets/phone-118-20faa0682b89.webp",119:"assets/phone-119-b13f8edb86a1.webp",120:"assets/phone-120-7497cea640dc.webp",121:"assets/phone-121-0dae4bf38b49.webp",122:"assets/phone-122-1df64816e8ed.webp",123:"assets/phone-123-23c9fc1eb5a4.webp",124:"assets/phone-124-9605a99c7d16.webp",125:"assets/phone-125-24694c9e35d9.webp",126:"assets/phone-126-295ff0a7cf20.webp",127:"assets/phone-127-67b93507d915.webp",128:"assets/phone-128-c65ff57e4379.webp",129:"assets/phone-129-eafa7c003e58.webp",130:"assets/phone-130-2f2f2a3203f4.webp",131:"assets/phone-131-22d2360fe2c7.webp",132:"assets/phone-132-ff855d2a1fdb.webp",133:"assets/phone-133-2ad173af161d.webp",134:"assets/phone-134-35a6723daef3.webp",135:"assets/phone-135-6b3d773ccb06.webp",136:"assets/phone-136-89a53e3e42e2.webp",137:"assets/phone-137-06532c6afb51.webp",138:"assets/phone-138-c04945a26042.webp"};
const imgSrc=p=>realPhotos[p.id]?realPhotos[p.id]:phoneArt(p);
function imgTag(p,cls){
 return `<img class="${cls}" src="${imgSrc(p)}" alt="${p.name}" loading="lazy" decoding="async"
  data-fallback="${p.id}">`;
}
document.addEventListener("error",e=>{
 const el=e.target;
 if(el.tagName==="IMG"&&el.dataset.fallback){
  const p=phones.find(x=>x.id===Number(el.dataset.fallback));
  el.removeAttribute("data-fallback");
  if(p)el.src=phoneArt(p);
 }
},true);

try{
 const stored=JSON.parse(localStorage.getItem("basedtech-favorites")||"[]");
 if(Array.isArray(stored))favorites=stored.filter(id=>phones.some(p=>p.id===id));
}catch(e){favorites=[]}

function toast(message){
 const el=$("toast");
 el.textContent=message;
 el.classList.add("show");
 clearTimeout(toast.timer);
 toast.timer=setTimeout(()=>el.classList.remove("show"),2100);
}

function saveFavorites(){
 try{localStorage.setItem("basedtech-favorites",JSON.stringify(favorites))}
 catch(e){toast("Не удалось сохранить избранное")}
}

/* Статистика и список брендов строятся из данных — больше не расходятся с каталогом */
function initStats(){
 const brands=[...new Set(phones.map(p=>p.brand))].sort((a,b)=>a.localeCompare(b));
 brandSelect.insertAdjacentHTML("beforeend",brands.map(b=>`<option value="${b}">${b}</option>`).join(""));
 $("statPhones").textContent=phones.length;
 $("statBrands").textContent=brands.length;
 const prices=phones.map(p=>p.price);
 $("statPrice").textContent=`${Math.round(Math.min(...prices)/1000)}–${Math.round(Math.max(...prices)/1000)} тыс ₽`;
}

function getList(){
 const norm=t=>String(t).toLowerCase().replace(/ё/g,"е").replace(/[-_()+]/g," ");
 const tokens=norm(search.value).split(/\s+/).filter(Boolean);
 const brand=brandSelect.value;
 const [pMin,pMax]=priceSelect.value==="all"?[0,Infinity]:priceSelect.value.split("-").map(Number);
 let list=phones.filter(p=>{
  const text=norm([p.name,p.brand,p.chip,p.screen,p.camera,p.description,p.tag,segmentNames[p.segment],p.os,p.year].join(" "));
  return (brand==="all"||p.brand===brand)
   &&(segmentFilter==="all"||p.segment===segmentFilter)
   &&(categoryFilter==="all"||p.category===categoryFilter)
   &&(!favoritesOnly||favorites.includes(p.id))
   &&p.price>=pMin&&p.price<pMax
   &&[...featureFilters].every(f=>FEATURES[f].test(p))
   &&tokens.every(t=>text.includes(t));
 });
 const sorters={
  "default":(a,b)=>a.brand.localeCompare(b.brand,"ru",{sensitivity:"base"})||a.name.localeCompare(b.name,"ru",{sensitivity:"base"}),
  "price-asc":(a,b)=>a.price-b.price,
  "price-desc":(a,b)=>b.price-a.price,
  "new":(a,b)=>b.year-a.year||b.price-a.price,
  "battery":(a,b)=>batteryCapacity(b)-batteryCapacity(a),
  "name":(a,b)=>a.name.localeCompare(b.name),
  "brand":(a,b)=>a.brand.localeCompare(b.brand)||a.price-b.price
 };
 if(sorters[sortSelect.value])list.sort(sorters[sortSelect.value]);
 return list;
}

let lastGridKey="";
function render(){
 const list=getList();
 const gridKey=list.map(p=>p.id).join(",");
 const animateCards=gridKey!==lastGridKey;lastGridKey=gridKey;
 grid.innerHTML=list.map(p=>{
  const saved=favorites.includes(p.id);
  return `
  <article class="card">
   <div class="visual ${p.segment}" data-details="${p.id}">
    <span class="tag">${p.tag}</span>
    ${imgTag(p,"device-photo")}
    <span class="year">${p.year}</span>
    <button class="heart ${saved?"saved":""}" data-fav="${p.id}"
     aria-label="${saved?"Убрать из избранного":"В избранное"}" aria-pressed="${saved}">${saved?"♥":"♡"}</button>
    <label class="compare-check">
     <input type="checkbox" data-compare="${p.id}" ${selectedCompare.includes(p.id)?"checked":""}>
     Сравнить
    </label>
   </div>
   <div class="info">
    <div class="brand">${p.brand} · ${segmentNames[p.segment]}</div>
    <h3>${p.name}</h3>
    <div class="desc">${p.description}</div>
    <div class="chips">
     <span class="chip">⚙ ${shortChip(p.chip)}</span>
     <span class="chip">▣ ${p.screen.split(",")[0]} · ${p.hz}</span>
     <span class="chip">🔋 ${p.battery}</span>
     <span class="chip">⚡ ${p.charge}</span>
    </div>
    ${regionBadges(p)}
    <div class="card-bottom">
     <div class="price"><small>${priceLabel(p)}</small>${fmtPrice(p.price)}</div>
     <button class="details" data-details="${p.id}">Подробнее →</button>
    </div>
   </div>
  </article>`;
 }).join("");

 if(animateCards)grid.querySelectorAll(".card").forEach((c,i)=>{c.style.setProperty("--i",Math.min(i,14));c.classList.add("card-enter")});
 $("empty").style.display=list.length?"none":"block";
 const noFavorites=favoritesOnly&&!favorites.length;
 $("emptyIcon").textContent=noFavorites?"♡":"⌕";
 $("emptyTitle").textContent=noFavorites?"В избранном пока пусто":"Ничего не найдено";
 $("emptyText").textContent=noFavorites?"Нажми ♡ на карточке, чтобы сохранить модель.":"Попробуй изменить запрос или фильтры.";
 $("resultLine").textContent=`Показано ${list.length} из ${phones.length} моделей`;
 $("featureCount").textContent=featureFilters.size||"";
 $("favCount").textContent=favorites.length;
 $("favButton").firstChild.textContent=favorites.length?"♥ ":"♡ ";
 updateCompareBar();
}

function restoreFocus(selector){const el=selector&&grid.querySelector(selector);if(el)el.focus({preventScroll:true})}
function toggleFavorite(id){
 if(favorites.includes(id)){
  favorites=favorites.filter(x=>x!==id);
  toast("Удалено из избранного");
 }else{
  favorites.push(id);
  toast("Добавлено в избранное ♥");
 }
 saveFavorites();
 render();
 const heartEl=grid.querySelector(`[data-fav="${id}"]`);if(heartEl){heartEl.classList.add("pop");if(document.activeElement===document.body)heartEl.focus({preventScroll:true})}
 if(currentUser)saveFavoriteToCloud(id,favorites.includes(id));
}

let scrollLockY=0;
function lockScroll(){
 /* уже заблокировано (окно перерисовывается) — не перезаписываем позицию, иначе при закрытии страница прыгнет наверх */
 if(document.body.classList.contains("locked"))return;
 scrollLockY=window.scrollY||window.pageYOffset||0;
 document.body.style.top=(-scrollLockY)+"px";
 document.body.classList.add("locked");
}
function unlockScroll(){
 if(!document.body.classList.contains("locked"))return;
 document.body.classList.remove("locked");
 document.body.style.top="";
 const de=document.documentElement;
 const prev=de.style.scrollBehavior;
 de.style.scrollBehavior="auto";
 window.scrollTo(0,scrollLockY);
 de.style.scrollBehavior=prev;
}
function openModal(html){
 /* фокус запоминаем только при первом открытии: элементы внутри окна при перерисовке удаляются */
 if(!modal.classList.contains("open"))lastFocus=document.activeElement;
 modalContent.innerHTML=html;
 modal.querySelector(".modal-box").classList.remove("wide");
 lockScroll();
 modal.classList.add("open");
 modal.querySelector(".modal-box").scrollTop=0;
 $("closeModal").focus();
}
function closeModal(){
 if(!modal.classList.contains("open"))return;
 modal.classList.remove("open");
 unlockScroll();
 setHash("");
 /* preventScroll: иначе из-за scroll-margin-top страница сдвигается при каждом закрытии окна */
 if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
}

function openDetails(id){
 const p=phones.find(x=>x.id===id);
 if(!p)return;
 setHash("phone="+p.id);
 const groups=[
  ["Основное",[["Год выхода",p.year],["Операционная система",p.os],["Процессор",p.chip],["Память",p.memory]]],
  ["Экран",[["Дисплей",p.screen],["Частота обновления",p.hz]]],
  ["Камеры",[["Основные камеры",p.camera],["Запись видео",p.video],["Фронтальная камера",p.selfie]]],
  ["Питание",[["Аккумулятор",p.battery],["Проводная зарядка",p.charge],["Беспроводная зарядка",p.wireless]]],
  ["Корпус",[["Защита",p.ip],["Вес",p.weight],["Толщина",p.thick]]],
  ["Дополнительно",[["Особенности",p.extra]]]
 ];
 const inCompare=selectedCompare.includes(p.id);
 const hasReal=!!realPhotos[p.id];
 openModal(`
  <div class="modal-head">
   <div class="modal-photo">${imgTag(p,"")}</div>
   <div>
    <div class="brand">${p.brand} • ${segmentNames[p.segment]}</div>
    <h2 id="modalTitle">${p.name}</h2>
    <p>${p.description}</p>
    <div class="modal-price">${fmtPrice(p.price)}</div>
    ${priceNote(p)}
    <div class="compare-actions" style="margin-top:12px">
     <button class="compare-action ghost" data-modal-fav="${p.id}">${favorites.includes(p.id)?"♥ В избранном":"♡ В избранное"}</button>
     <button class="compare-action" data-modal-compare="${p.id}">${inCompare?"✓ В сравнении":"+ К сравнению"}</button>
     <button class="compare-action" data-open-compare ${selectedCompare.length<2?"hidden":""}>${compareLabel()}</button>
    </div>
   </div>
  </div>
  ${buyBox(p)}
  ${groups.map(([title,rows])=>`
   <div class="spec-group">${title}</div>
   <table class="spec-table">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
  `).join("")}
  <div class="spec-group">Работа в России и СНГ</div>
  ${regionBadges(p)}
  ${shareBox("phone="+p.id,"Ссылка на эту модель")}
  <p class="note">${hasReal?"":"Изображение — иллюстрация. "}Характеристики могут отличаться в зависимости от региона и конфигурации.</p>
 `);
}

const COMPARE_MAX=4;
const compareLabel=()=>`Сравнить ${selectedCompare.length} →`;
function updateCompareBar(){
 const n=selectedCompare.length;
 compareBar.classList.toggle("visible",n>0);
 const names=selectedCompare.map(id=>phones.find(p=>p.id===id).name).join(" · ");
 $("compareText").textContent=`Выбрано ${n} из ${COMPARE_MAX}: ${names}${n===1?" — добавь ещё одну":""}`;
 $("compareButton").disabled=n<2;
}

function toggleCompare(id,checked){
 if(checked){
  if(selectedCompare.includes(id))return true;
  if(selectedCompare.length>=COMPARE_MAX){
   toast(`Можно сравнить до ${COMPARE_MAX} моделей`);
   render();
   return false;
  }
  selectedCompare.push(id);
 }else{
  selectedCompare=selectedCompare.filter(x=>x!==id);
 }
 updateCompareBar();
 return true;
}

/* Что подсвечивать в сравнении: числовое значение и какое из них лучше.
   Ноль значит «нет данных» — такая ячейка в споре не участвует. */
const COMPARE_BEST={
 price:{best:"low",value:p=>p.price},
 year:{best:"high",value:p=>p.year},
 hz:{best:"high",value:maxHz},
 battery:{best:"high",value:batteryCapacity},
 charge:{best:"high",value:chargeW},
 wireless:{best:"high",value:p=>hasWireless(p)?maxNum(p.wireless):0},
 weight:{best:"low",value:p=>maxNum(p.weight)},
 /* у складных сравниваем толщину в сложенном виде — так телефон лежит в кармане */
 thick:{best:"low",value:p=>maxNum(p.thick)}
};
/* id моделей с лучшим значением; если у всех одинаково — не подсвечиваем никого */
function compareWinners(list,key){
 const rule=COMPARE_BEST[key];
 if(!rule)return new Set();
 const values=list.map(p=>({id:p.id,v:rule.value(p)})).filter(x=>x.v>0);
 /* беспроводная зарядка — единственный случай, когда «нет» уже проигрывает, даже если она есть только у одной модели */
 if(values.length<(key==="wireless"?1:2))return new Set();
 const top=rule.best==="low"?Math.min(...values.map(x=>x.v)):Math.max(...values.map(x=>x.v));
 const winners=values.filter(x=>x.v===top);
 return winners.length===list.length?new Set():new Set(winners.map(x=>x.id));
}

function comparePhones(){
 const list=selectedCompare.map(id=>phones.find(p=>p.id===id));
 if(list.length<2)return;
 const hash="compare="+selectedCompare.join(",");
 setHash(hash);
 const rows=[
  ["Цена","price"],["Год выхода","year"],["Процессор","chip"],["Дисплей","screen"],["Частота","hz"],
  ["Камеры","camera"],["Видео","video"],["Селфи-камера","selfie"],["Батарея","battery"],
  ["Зарядка","charge"],["Беспроводная","wireless"],["Защита","ip"],["Вес","weight"],
  ["Толщина","thick"],["Система","os"],["Память","memory"],["В России","ru"],["В СНГ","cis"]
 ];
 const text=(p,key)=>key==="price"?`${fmtPrice(p.price)}<small class="cell-note">${priceLabel(p)}</small>`
  :key==="ru"?RU_LABEL[regionInfo(p).ru]
  :key==="cis"?(regionInfo(p).cn?"С ограничениями (китайская версия)":"Работает во всех странах СНГ"):p[key];
 openModal(`
  <div class="eyebrow">Сравнение</div>
  <h2 id="modalTitle">Сравнение смартфонов</h2>
  <div class="compare-wrap" tabindex="0" role="region" aria-labelledby="modalTitle">
   <table class="compare-table n${list.length}">
    <thead><tr><th scope="col">Характеристика</th>
     ${list.map(p=>`<th scope="col">${imgTag(p,"")}${p.name}
      <button class="compare-remove" data-compare-remove="${p.id}" aria-label="Убрать ${p.name} из сравнения">✕ Убрать</button></th>`).join("")}</tr></thead>
    <tbody>
     ${rows.map(([label,key])=>{
      const win=compareWinners(list,key);
      return `<tr><th scope="row">${label}</th>${list.map(p=>`<td class="${win.has(p.id)?"win":""}">${text(p,key)}</td>`).join("")}</tr>`;
     }).join("")}
     <tr><th scope="row">Где купить</th>${list.map(p=>`<td class="compare-buy">${buyLinks(p)}</td>`).join("")}</tr>
    </tbody>
   </table>
  </div>
  ${list.length<COMPARE_MAX?`<p class="note">Можно добавить ещё ${COMPARE_MAX-list.length}: закрой окно и отметь «Сравнить» на карточках.</p>`:""}
  ${shareBox(hash,"Ссылка на это сравнение")}
  <p class="note">Зелёным отмечено лучшее значение в строке. Сравнение характеристик не является рейтингом или рекомендацией к покупке.</p>
 `);
 modal.querySelector(".modal-box").classList.toggle("wide",list.length>2);
}

/* Номер версии в плашке и подвале берётся из APP_VERSION */
$("versionPillNum").textContent=APP_VERSION;
$("footerVersion").textContent=APP_VERSION;
$("pushTitle").textContent="Вышло обновление "+APP_VERSION;

function showChangelog(){
 markUpdateSeen();
 openModal(`
  <div class="eyebrow">Что нового</div>
  <h2 id="modalTitle">BasedTech ${APP_VERSION}</h2>
  <p>Проверенные цены, точный тег «официально в РФ», кнопки «Где купить» и сравнение до четырёх моделей.</p>
  <ul class="changelog">${changelog.map(([i,t])=>`<li><i>${i}</i><span>${t}</span></li>`).join("")}</ul>
  <button class="primary" id="changelogOk" style="margin-top:8px">Отлично, к каталогу →</button>
 `);
 $("changelogOk").addEventListener("click",()=>{
  closeModal();
  $("catalog").scrollIntoView({behavior:"smooth"});
 });
}

/* Пуш об обновлении */
const push=$("push");
function seenVersion(){try{return localStorage.getItem("basedtech-push-seen")}catch(e){return null}}
function markUpdateSeen(){
 try{localStorage.setItem("basedtech-push-seen",APP_VERSION)}catch(e){}
 $("updatesDot").classList.remove("on");
 hidePush();
}
function hidePush(){
 push.classList.remove("show");
 document.body.classList.remove("push-visible");
}
function showPush(){
 push.classList.add("show");
 document.body.classList.add("push-visible");
 // системное уведомление, если пользователь уже разрешил их для сайта
 try{
  if("Notification" in window&&Notification.permission==="granted"){
   const n=new Notification("Вышло обновление BasedTech "+APP_VERSION,{
    body:$("pushText").textContent,
    tag:"basedtech-"+APP_VERSION});
   n.onclick=()=>{window.focus();showChangelog();n.close()};
  }
 }catch(e){}
}
if(seenVersion()!==APP_VERSION){
 $("updatesDot").classList.add("on");
 setTimeout(showPush,1200);
}
$("pushOpen").addEventListener("click",showChangelog);
$("pushClose").addEventListener("click",markUpdateSeen);
$("pushLater").addEventListener("click",hidePush);
$("updatesButton").addEventListener("click",showChangelog);
$("versionPill").addEventListener("click",showChangelog);

/* Аккаунт BasedTech — Supabase Auth + синхронизация избранного */
const SUPABASE_URL="https://tbhkruooavdroorsfsdn.supabase.co";
const SUPABASE_ANON_KEY="sb_publishable_MVgAS2wozwpxJafJjSGdTg_FNdhLSBd";
const supabaseClient=window.supabase?.createClient?window.supabase.createClient(SUPABASE_URL,SUPABASE_ANON_KEY):null;
let currentUser=null,authMode="login";
/* Таймаут: если Supabase не отвечает (пауза проекта, сеть), запрос не должен висеть вечно */
const AUTH_TIMEOUT_MS=12000;
function withTimeout(promise,ms=AUTH_TIMEOUT_MS){
 return Promise.race([promise,new Promise((_,reject)=>setTimeout(()=>reject(new Error("TIMEOUT")),ms))]);
}
const usernameEmail=name=>`${name.trim().toLowerCase()}@accounts.basedtech.invalid`;
function updateAccountButton(){
 const label=$("accountLabel");
 if(label)label.textContent=currentUser?(currentUser.user_metadata?.username||"Аккаунт"):"Войти";
 const btn=$("accountButton");if(btn)btn.title=currentUser?"Открыть аккаунт":"Войти в аккаунт";
}
function accountModal(){
 if(!supabaseClient){toast("Не удалось загрузить Supabase. Проверь интернет-соединение.");return;}
 if(currentUser){
   const accountName=currentUser.user_metadata?.username||currentUser.email?.split("@")[0]||"пользователь";
   openModal(`<div class="eyebrow">BasedTech account</div><h2 id="modalTitle">Твой аккаунт</h2><p>Вход выполнен как <b id="accountUsername"></b>.</p><p class="account-note">Избранное синхронизируется с этим аккаунтом.</p><button class="primary" id="logoutButton">Выйти из аккаунта</button>`);
   $("accountUsername").textContent=accountName;
  $("logoutButton").addEventListener("click",async()=>{const {error}=await supabaseClient.auth.signOut();if(error){toast("Не удалось выйти: "+error.message);return;}closeModal();toast("Вы вышли из аккаунта");});
  return;
 }
 authMode="login";renderAuthForm();
}
function renderAuthForm(message=""){
 const signup=authMode==="signup";
 openModal(`<div class="eyebrow">BasedTech account</div><h2 id="modalTitle">${signup?"Создать аккаунт":"Войти в аккаунт"}</h2><p>${signup?"Придумай имя пользователя и пароль.":"Введи имя пользователя и пароль."}</p>${message?`<p class="account-note">${message}</p>`:""}<form class="account-form" id="authForm"><label>Имя пользователя<input id="authUsername" autocomplete="username" minlength="3" maxlength="20" pattern="[A-Za-z0-9_]{3,20}" required placeholder="Например, basedtech_user"></label><label>Пароль<input id="authPassword" type="password" autocomplete="${signup?"new-password":"current-password"}" minlength="6" required placeholder="Минимум 6 символов"></label><button class="primary" type="submit">${signup?"Зарегистрироваться":"Войти"}</button></form><button class="account-switch" id="authSwitch">${signup?"Уже есть аккаунт? Войти":"Нет аккаунта? Зарегистрироваться"}</button><p class="account-note">Имя: 3–20 символов, латинские буквы, цифры и _. Минимум 6 символов в пароле.</p>`);
 $("authSwitch").addEventListener("click",()=>{authMode=signup?"login":"signup";renderAuthForm();});
 $("authForm").addEventListener("submit",async e=>{
  e.preventDefault();const username=$("authUsername").value.trim(),password=$("authPassword").value;
  if(!/^[A-Za-z0-9_]{3,20}$/.test(username)){toast("Проверь имя пользователя");return;}
  const submit=e.currentTarget.querySelector("button[type=submit]");submit.disabled=true;submit.textContent="Подожди…";
  try{
   const result=await withTimeout(signup?supabaseClient.auth.signUp({email:usernameEmail(username),password,options:{data:{username}}}):supabaseClient.auth.signInWithPassword({email:usernameEmail(username),password}));
   if(result.error){
    const status=result.error.status||0,msg=(result.error.message||"").toLowerCase();
    if(status>=500||msg.includes("fetch")||msg.includes("network")){renderAuthForm("Сервер аккаунтов сейчас недоступен. Попробуй позже.");return;}
    renderAuthForm(signup?"Не удалось создать аккаунт. Возможно, имя уже занято или пароль не подходит.":"Не удалось войти. Проверь имя пользователя и пароль.");return;
   }
   currentUser=result.data.user||result.data.session?.user||null;
   if(!currentUser){authMode="login";renderAuthForm("Регистрация прошла. Теперь войди с теми же данными.");return;}
   updateAccountButton();closeModal();toast(signup?"Аккаунт создан":"Вход выполнен");
   syncFavoritesFromCloud(); /* без await: вход не должен ждать синхронизацию */
  }catch(err){
   console.warn("Auth:",err);
   renderAuthForm(err&&err.message==="TIMEOUT"?"Сервер аккаунтов не отвечает. Попробуй позже.":"Ошибка соединения. Проверь интернет и попробуй ещё раз.");
  }
 });
}
async function syncFavoritesFromCloud(){
 if(!supabaseClient||!currentUser)return;
 try{
  const {data,error}=await withTimeout(supabaseClient.from("favorites").select("phone_id").eq("user_id",currentUser.id));if(error)throw error;
  const cloud=(data||[]).map(x=>Number(x.phone_id)).filter(id=>phones.some(p=>p.id===id));
  favorites=[...new Set([...favorites,...cloud])];saveFavorites();
  const rows=favorites.map(id=>({user_id:currentUser.id,phone_id:String(id)}));
  if(rows.length){const up=await supabaseClient.from("favorites").upsert(rows,{onConflict:"user_id,phone_id",ignoreDuplicates:true});if(up.error)throw up.error;}
  render();
 }catch(err){console.warn("Favorites sync:",err);toast("Вход выполнен, но синхронизация избранного не удалась");}
}
async function saveFavoriteToCloud(id,isSaved){
 if(!supabaseClient||!currentUser)return;
 try{
  if(isSaved){const {error}=await supabaseClient.from("favorites").upsert({user_id:currentUser.id,phone_id:String(id)},{onConflict:"user_id,phone_id"});if(error)throw error;}
  else{const {error}=await supabaseClient.from("favorites").delete().eq("user_id",currentUser.id).eq("phone_id",String(id));if(error)throw error;}
 }catch(err){console.warn("Favorite cloud update:",err);toast("Не удалось обновить избранное в аккаунте");}
}
if(supabaseClient){
 withTimeout(supabaseClient.auth.getSession(),8000).then(({data})=>{currentUser=data.session?.user||null;updateAccountButton();if(currentUser)syncFavoritesFromCloud();}).catch(err=>{console.warn("getSession:",err);updateAccountButton();});
 supabaseClient.auth.onAuthStateChange((_event,session)=>{currentUser=session?.user||null;updateAccountButton();});
}
$("accountButton").addEventListener("click",accountModal);

/* События */
grid.addEventListener("click",e=>{
 if(e.target.closest(".compare-check"))return;
 const fav=e.target.closest("[data-fav]");
 if(fav){toggleFavorite(Number(fav.dataset.fav));return}
 const details=e.target.closest("[data-details]");
 if(details)openDetails(Number(details.dataset.details));
});
grid.addEventListener("change",e=>{
 const checkbox=e.target.closest("[data-compare]");
 if(checkbox)toggleCompare(Number(checkbox.dataset.compare),checkbox.checked);
});

modalContent.addEventListener("click",e=>{
 const f=e.target.closest("[data-modal-fav]");
 const c=e.target.closest("[data-modal-compare]");
 if(f){
  const id=Number(f.dataset.modalFav);
  toggleFavorite(id);
  f.textContent=favorites.includes(id)?"♥ В избранном":"♡ В избранное";
 }
 if(c){
  const id=Number(c.dataset.modalCompare);
  const want=!selectedCompare.includes(id);
  if(toggleCompare(id,want))render();
  c.textContent=selectedCompare.includes(id)?"✓ В сравнении":"+ К сравнению";
  const open=modalContent.querySelector("[data-open-compare]");
  if(open){open.hidden=selectedCompare.length<2;open.textContent=compareLabel()}
 }
 if(e.target.closest("[data-open-compare]")){comparePhones();return}
 const rm=e.target.closest("[data-compare-remove]");
 if(rm){
  toggleCompare(Number(rm.dataset.compareRemove),false);render();
  if(selectedCompare.length>1)comparePhones();else closeModal();
 }
});

search.addEventListener("input",render);
[brandSelect,priceSelect,sortSelect].forEach(s=>s.addEventListener("change",render));

function setCategory(value){
 favoritesOnly=value==="favorites";
 categoryFilter=(value==="apple"||value==="android")?value:"all";
 document.querySelectorAll("[data-category]").forEach(x=>
  x.classList.toggle("active",x.dataset.category===value));
}
function setSegment(value){
 segmentFilter=value;
 document.querySelectorAll("[data-segment]").forEach(x=>
  x.classList.toggle("active",x.dataset.segment===value));
}
document.querySelectorAll("[data-segment]").forEach(btn=>
 btn.addEventListener("click",()=>{setSegment(btn.dataset.segment);render()}));
document.querySelectorAll("[data-category]").forEach(btn=>
 btn.addEventListener("click",()=>{setCategory(btn.dataset.category);render()}));

$("resetFilters").addEventListener("click",()=>{
 search.value="";brandSelect.value="all";priceSelect.value="all";sortSelect.value="default";
 featureFilters.clear();document.querySelectorAll("[data-feature]").forEach(x=>x.classList.remove("active"));
 setSegment("all");setCategory("all");render();
});

$("favButton").addEventListener("click",()=>{
 setCategory(favoritesOnly?"all":"favorites");
 render();
 if(favoritesOnly&&!favorites.length)toast("В избранном пока пусто — нажми ♡ на карточке");
 $("catalog").scrollIntoView({behavior:"smooth"});
});
$("goCatalog").addEventListener("click",()=>$("catalog").scrollIntoView({behavior:"smooth"}));

$("closeModal").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"){closeModal();hidePush();return}
 if(e.key!=="Tab"||!modal.classList.contains("open"))return;
 const items=[...modal.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length);
 if(!items.length)return;
 const index=items.indexOf(document.activeElement);
 if(index===-1){e.preventDefault();(e.shiftKey?items[items.length-1]:items[0]).focus()}
 else if(e.shiftKey&&index===0){e.preventDefault();items[items.length-1].focus()}
 else if(!e.shiftKey&&index===items.length-1){e.preventDefault();items[0].focus()}
});
$("compareButton").addEventListener("click",comparePhones);
$("compareClear").addEventListener("click",()=>{selectedCompare=[];render()});

/* ================= 4.2: РФ/СНГ, ссылки, подбор, фильтры ================= */
const RU_LABEL={official:"Продаётся официально",import:"Работает (параллельный импорт)",limited:"С ограничениями (китайская версия)"};
const siteName=url=>new URL(url).hostname.replace(/^www\./,"");

/* Подпись к цене: проверенная — с месяцем, остальные честно помечены как примерные */
function priceLabel(p){
 const c=PRICE_CHECK[p.id];
 return c?`Цена на ${c[1]}`:"Примерная оценка";
}
function priceNote(p){
 const c=PRICE_CHECK[p.id];
 if(!c)return `<p class="price-note warn">⚠ Примерная оценка: свежей цены в магазинах не нашли. Проверь её по ссылкам ниже.</p>`;
 const [name,url]=PRICE_SOURCES[c[0]];
 return `<p class="price-note">✓ Цена на ${c[1]} за ${c[2]}. Источник: <a class="src-link" href="${url}" target="_blank" rel="noopener noreferrer">${name} ↗</a></p>`;
}

/* Кнопки «Где купить»: поиск модели на маркетплейсах, без партнёрских меток */
const SHOPS=[
 ["Ozon",q=>"https://www.ozon.ru/search/?text="+q],
 ["Wildberries",q=>"https://www.wildberries.ru/catalog/0/search.aspx?search="+q],
 ["Яндекс Маркет",q=>"https://market.yandex.ru/search?text="+q]
];
/* Бренд добавляем, если его нет в названии: «Galaxy S26» → «Samsung Galaxy S26» */
const shopQuery=p=>encodeURIComponent("смартфон "+(p.name.toLowerCase().includes(p.brand.toLowerCase())?p.name:p.brand+" "+p.name));
const buyLinks=p=>SHOPS.map(([name,url])=>`<a class="buy-link" href="${url(shopQuery(p))}" target="_blank" rel="noopener noreferrer" aria-label="Искать ${p.name} на ${name}">${name}</a>`).join("");
const buyBox=p=>`<div class="spec-group">Где купить</div>
  <div class="buy-row">${buyLinks(p)}</div>
  <p class="note">Откроется поиск на маркетплейсе. Сверь память, версию и рейтинг продавца.</p>`;

function regionBadges(p){
 const r=regionInfo(p);
 const ru=r.ru==="limited"?`<button class="region-badge warn" data-region="ru" data-rid="${p.id}" title="Подробнее о работе в России">⚠ РФ: китайская версия</button>`
  :`<button class="region-badge ok" data-region="ru" data-rid="${p.id}" title="Подробнее о работе в России">✓ Работает в РФ${r.ru==="official"?" · официально":""}</button>`;
 const cis=r.cn?`<button class="region-badge warn" data-region="cis" data-rid="${p.id}" title="Страны СНГ">⚠ СНГ: с ограничениями</button>`
  :`<button class="region-badge ok" data-region="cis" data-rid="${p.id}" title="В каких странах СНГ работает">✓ Работает в СНГ · ${CIS.length}</button>`;
 return `<div class="region-row">${ru}${cis}</div>`;
}
function regionModal(id,kind){
 const p=phones.find(x=>x.id===id);if(!p)return;
 const r=regionInfo(p);
 const caveats=[];
 if(r.cn)caveats.push("Модель продаётся только в китайской версии: нет сервисов Google и магазина Google Play (ставятся вручную или используются RuStore/APK), русский язык может быть неполным, а LTE-диапазона B20 может не быть — на окраинах и за городом связь будет хуже.");
 if(noGoogle(p))caveats.push("У Huawei нет сервисов Google: приложения ставятся из AppGallery, RuStore или APK.");
 if(p.brand==="Samsung")caveats.push("Samsung официально не поставляет смартфоны в Россию. Крупные сети и операторы продают ввезённые телефоны со своей гарантией — уточни её условия перед покупкой.");
 const pay=p.brand==="Apple"?"Apple Pay в России не работает: платить телефоном можно через QR-коды и стикеры банков.":"Оплата телефоном в России — через Mir Pay или SberPay, если в модели есть NFC.";
 const backBtn=`<button class="compare-action ghost" data-back-details="${p.id}" style="margin-top:14px">← К модели</button>`;
 if(kind==="ru"){
  openModal(`
   <div class="eyebrow">Работает в РФ</div>
   <h2 id="modalTitle">${p.name} в России</h2>
   <table class="spec-table">
    <tr><td>Статус</td><td>${RU_LABEL[r.ru]}</td></tr>
    <tr><td>Связь</td><td>${r.cn?"2G/3G/4G работают, но LTE B20 может отсутствовать":"Поддерживаются LTE-диапазоны российских операторов (B3, B7, B20) и 5G там, где он есть"}</td></tr>
    <tr><td>Гарантия</td><td>${r.ru==="official"?"Официальная — у версии для России. Маркетплейсы продают и ввезённые телефоны, поэтому проверь маркировку EAC и гарантию у продавца":"Гарантия продавца; сервис — через независимые мастерские"}</td></tr>
    ${r.ru==="official"?`<tr><td>Подтверждение</td><td><a class="src-link" href="${RU_LAUNCH[p.id]}" target="_blank" rel="noopener noreferrer">Источник: ${siteName(RU_LAUNCH[p.id])} ↗</a></td></tr>`:""}
    <tr><td>Оплата</td><td>${pay}</td></tr>
    <tr><td>Регистрация IMEI</td><td>Пока не требуется. Обязательную регистрацию обсуждают с 1 апреля 2027.</td></tr>
   </table>
   ${caveats.map(c=>`<p class="region-caveat">⚠ ${c}</p>`).join("")}
   ${backBtn}`);
  return;
 }
 openModal(`
  <div class="eyebrow">Работает в СНГ</div>
  <h2 id="modalTitle">${p.name} в странах СНГ</h2>
  <p>${r.cn?"Китайская версия работает в сетях стран СНГ с ограничениями: нет сервисов Google, может не быть LTE B20.":"Глобальная версия поддерживает LTE-диапазоны операторов всех стран СНГ."} Ниже — что нужно знать в каждой стране.</p>
  <ul class="cis-list">${CIS.map(c=>`
   <li><span class="cis-flag">${c.flag}</span><div><b>${c.name}</b> <span class="cis-status ${r.cn?"warn":"ok"}">${r.cn?"с ограничениями":"работает"}</span><small>${c.note}</small></div></li>`).join("")}
  </ul>
  ${caveats.map(c=>`<p class="region-caveat">⚠ ${c}</p>`).join("")}
  <p class="note">Правила регистрации IMEI — по данным на декабрь 2026, перед поездкой уточняйте у оператора.</p>
  ${backBtn}`);
}

/* Ссылки на модель и сравнение: #phone=ID и #compare=ID,ID (от двух до четырёх моделей) */
function setHash(h){
 const want=h?"#"+h:"";
 if(location.hash===want)return;
 try{history.replaceState(null,"",location.pathname+location.search+want)}catch(e){}
}
function shareBox(h,label){
 const url=location.href.split("#")[0]+"#"+h;
 return `<div class="share-box"><span>${label}</span><div class="share-row">
  <input readonly value="${url}" aria-label="${label}" onclick="this.select()">
  <button class="compare-action" data-copy="${url}">Скопировать</button></div></div>`;
}
async function copyLink(url,btn){
 let ok=false;
 try{await navigator.clipboard.writeText(url);ok=true}catch(e){
  const inp=btn.parentElement.querySelector("input");
  if(inp){inp.select();try{ok=document.execCommand("copy")}catch(_){}}
 }
 toast(ok?"Ссылка скопирована":"Выдели ссылку и скопируй вручную");
 if(ok){btn.textContent="✓ Готово";setTimeout(()=>btn.textContent="Скопировать",1600)}
}
function openFromHash(){
 const h=decodeURIComponent(location.hash.slice(1));
 let m;
 if((m=h.match(/^compare=(\d+(?:,\d+)+)$/))){
  const ids=[...new Set(m[1].split(",").map(Number))].filter(id=>phones.some(p=>p.id===id)).slice(0,COMPARE_MAX);
  if(ids.length>1){selectedCompare=ids;render();comparePhones()}
 }else if((m=h.match(/^phone=(\d+)$/)))openDetails(+m[1]);
 else if(h==="pick")openPicker();
}

/* Дополнительные фильтры */
(function(){
 const box=$("featureFilters");
 box.innerHTML=Object.entries(FEATURES).map(([k,f])=>`<button class="filter" data-feature="${k}" aria-pressed="false">${f.label}</button>`).join("");
 box.addEventListener("click",e=>{
  const b=e.target.closest("[data-feature]");if(!b)return;
  const k=b.dataset.feature;
  featureFilters.has(k)?featureFilters.delete(k):featureFilters.add(k);
  b.classList.toggle("active",featureFilters.has(k));
  b.setAttribute("aria-pressed",featureFilters.has(k));
  render();
 });
})();

/* Подбор телефона */
const PRIORITIES={
 camera:{label:"📷 Камера",score:p=>Math.min(10,{flagship:6.5,mid:4.5,budget:2.5}[p.segment]+(/телевик|перископ|телеобъектив|\d[,.]?\d?x\b|\dx /i.test(p.camera+" "+p.extra)?2:0)+(/8K/.test(p.video)?.7:0)+(/Leica|Hasselblad|ZEISS|Pro/i.test(p.extra+p.name)?.5:0)+(p.year>=2026?.3:0)),why:"сильная камера"},
 battery:{label:"🔋 Автономность",score:p=>Math.max(0,Math.min(10,(batteryCapacity(p)-3500)/400)),why:p=>"батарея "+p.battery},
 perf:{label:"🎮 Игры и скорость",score:p=>perfScore(p)*.85+(maxHz(p)>=144?1.5:maxHz(p)>=120?.8:0),why:p=>shortChip(p.chip)},
 compact:{label:"🤏 Компактность",score:p=>{const s=screenSize(p);return isFoldable(p)?5:s<=6.1?10:s<=6.3?8.5:s<=6.5?5:s<=6.7?3:1.5},why:p=>"экран "+String(p.screen).split(" ")[0]},
 charge:{label:"⚡ Быстрая зарядка",score:p=>Math.min(10,chargeW(p)/10)+(hasWireless(p)?1:0),why:p=>"зарядка "+chargeW(p)+" Вт"},
 tough:{label:"🛡 Защита",score:p=>(/IP69/.test(p.ip)?9:/IP68/.test(p.ip)?8:/IP6[4-7]/.test(p.ip)?5:/IP5/.test(p.ip)?3:1)+(/MIL/.test(p.ip+p.extra)?1:0),why:p=>"защита "+p.ip}
};
const BUDGETS=[[15000,"до 15 000 ₽"],[25000,"до 25 000 ₽"],[40000,"до 40 000 ₽"],[60000,"до 60 000 ₽"],[90000,"до 90 000 ₽"],[130000,"до 130 000 ₽"],[Infinity,"Не важно"]];
let pickState={budget:40000,os:"any",prio:["camera","battery"],official:false};
function openPicker(){
 setHash("pick");
 const st=pickState;
 openModal(`
  <div class="eyebrow">Подбор телефона</div>
  <h2 id="modalTitle">Подберём смартфон</h2>
  <p>Ответь на три вопроса — покажем лучшие модели из каталога.</p>
  <div class="pick-q">1. Бюджет</div>
  <div class="filters">${BUDGETS.map(([v,l])=>`<button class="filter ${st.budget===v?"active":""}" data-pick-budget="${v}">${l}</button>`).join("")}</div>
  <div class="pick-q">2. Система</div>
  <div class="filters">${[["any","Любая"],["android","Android"],["apple","iOS (iPhone)"]].map(([v,l])=>`<button class="filter ${st.os===v?"active":""}" data-pick-os="${v}">${l}</button>`).join("")}</div>
  <div class="pick-q">3. Что важнее всего? <small>(до трёх)</small></div>
  <div class="filters">${Object.entries(PRIORITIES).map(([k,v])=>`<button class="filter ${st.prio.includes(k)?"active":""}" data-pick-prio="${k}">${v.label}</button>`).join("")}</div>
  <label class="switch-row"><span>Только официально продающиеся в РФ<small>Без параллельного импорта и китайских версий</small></span>
   <input type="checkbox" id="pickOfficial" ${st.official?"checked":""}></label>
  <div id="pickResults">${pickResultsHtml()}</div>
 `);
}
function pickResults(){
 const st=pickState;
 const prio=st.prio.length?st.prio:["perf"];
 return phones.filter(p=>p.price<=st.budget&&(st.os==="any"||p.category===st.os)&&(!st.official||regionInfo(p).ru==="official"))
  .map(p=>{
   const parts=prio.map((k,i)=>({k,v:PRIORITIES[k].score(p)*(i===0?1.3:1)}));
   let total=parts.reduce((a,x)=>a+x.v,0)/prio.reduce((a,k,i)=>a+(i===0?1.3:1),0);
   total+=(p.year-2024)*.25;                       // свежие модели чуть выше
   if(st.budget!==Infinity)total+=Math.min(p.price/st.budget,1)*.6; // бюджет используется полностью
   return {p,total,best:parts.sort((a,b)=>b.v-a.v)};
  }).sort((a,b)=>b.total-a.total).slice(0,6);
}
function pickResultsHtml(){
 const res=pickResults();
 if(!res.length)return `<p class="pick-empty">В этом бюджете ничего не нашлось — попробуй увеличить бюджет или снять ограничения.</p>`;
 const max=res[0].total;
 return `<div class="pick-q">Лучше всего подходят</div><ol class="pick-list">${res.map(({p,total,best})=>{
  const why=best.slice(0,2).map(x=>{const w=PRIORITIES[x.k].why;return typeof w==="function"?w(p):w}).join(" · ");
  return `<li><button class="pick-item" data-pick-open="${p.id}">
   ${imgTag(p,"pick-img")}
   <span class="pick-info"><b>${p.name}</b><small>${why}</small>
    <span class="pick-bar"><i style="width:${Math.round(total/max*100)}%"></i></span></span>
   <span class="pick-price">${fmtPrice(p.price)}</span></button></li>`}).join("")}</ol>
  ${res.length>1?`<button class="compare-action" id="pickCompare" data-ids="${res.slice(0,3).map(r=>r.p.id).join(",")}">Сравнить первые ${res.length>2?"три":"два"} →</button>`:""}
  ${shareBox("pick","Ссылка на подбор")}`;
}
modalContent.addEventListener("click",e=>{
 const t=e.target;
 const copy=t.closest("[data-copy]");if(copy){copyLink(copy.dataset.copy,copy);return}
 const reg=t.closest("[data-region]");if(reg){regionModal(Number(reg.dataset.rid),reg.dataset.region);return}
 const back=t.closest("[data-back-details]");if(back){openDetails(Number(back.dataset.backDetails));return}
 const b=t.closest("[data-pick-budget]"),o=t.closest("[data-pick-os]"),pr=t.closest("[data-pick-prio]");
 if(b||o||pr){
  if(b)pickState.budget=Number(b.dataset.pickBudget)||Infinity;
  if(o)pickState.os=o.dataset.pickOs;
  if(pr){const k=pr.dataset.pickPrio,l=pickState.prio;
   if(l.includes(k))pickState.prio=l.filter(x=>x!==k);
   else{if(l.length>=3){toast("Можно выбрать до трёх пунктов");return}l.push(k)}}
  const group=(b||o||pr).parentElement;
  group.querySelectorAll(".filter").forEach(x=>x.classList.toggle("active",
   b?Number(x.dataset.pickBudget)===pickState.budget
   :o?x.dataset.pickOs===pickState.os:pickState.prio.includes(x.dataset.pickPrio)));
  $("pickResults").innerHTML=pickResultsHtml();
  return;
 }
 const op=t.closest("[data-pick-open]");if(op){openDetails(Number(op.dataset.pickOpen));return}
 if(t.id==="pickCompare"){selectedCompare=t.dataset.ids.split(",").map(Number);render();comparePhones()}
});
modalContent.addEventListener("change",e=>{
 if(e.target.id!=="pickOfficial")return;
 pickState.official=e.target.checked;
 $("pickResults").innerHTML=pickResultsHtml();
});
grid.addEventListener("click",e=>{
 const reg=e.target.closest("[data-region]");
 if(reg){e.stopPropagation();regionModal(Number(reg.dataset.rid),reg.dataset.region)}
},true);
$("pickButton").addEventListener("click",openPicker);
$("pickHero").addEventListener("click",openPicker);
window.addEventListener("hashchange",openFromHash);

initStats();
render();
openFromHash();


/* ================= 4.0: темы, стекло, анимации ================= */
const THEMES=[
 {id:"auto",name:"Как в системе",sw:"linear-gradient(90deg,#0b1018 50%,#e9eff9 50%)"},
 {id:"dark",name:"Тёмная",sw:"linear-gradient(135deg,#0b1018,#1b2a44)"},
 {id:"light",name:"Светлая",sw:"linear-gradient(135deg,#f4f7fc,#bcd0f5)"},
 {id:"amoled",name:"AMOLED",sw:"#000"},
 {id:"aurora",name:"Аврора",sw:"linear-gradient(135deg,#150f26,#7a3bd8 60%,#ff6fb5)"}
];
const THEME_COLORS={dark:"#080b12",light:"#e9eff9",amoled:"#000000",aurora:"#0b0716"};
function storedTheme(){try{return localStorage.getItem("basedtech-theme")||"auto"}catch(e){return"auto"}}
function resolveTheme(t){return t==="auto"?(matchMedia("(prefers-color-scheme: light)").matches?"light":"dark"):t}
function applyTheme(t,animate=true){
 const root=document.documentElement,real=resolveTheme(t);
 if(animate){root.classList.add("theme-anim");setTimeout(()=>root.classList.remove("theme-anim"),520)}
 root.setAttribute("data-theme",real);
 const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",THEME_COLORS[real]||"#080b12");
}
function openThemePicker(){
 const cur=storedTheme(),glassOn=!document.documentElement.classList.contains("no-glass");
 openModal(`
  <h2 id="modalTitle">Оформление</h2>
  <p>Выбери тему. Она сохранится на этом устройстве.</p>
  <div class="theme-grid">${THEMES.map(t=>`
   <button class="theme-opt ${t.id===cur?"active":""}" data-theme-pick="${t.id}">
    <span class="theme-sw" style="background:${t.sw}"></span>${t.name}
   </button>`).join("")}</div>
  <label class="switch-row"><span>Эффект Liquid Glass<small>Размытие и преломление. Если сайт тормозит на телефоне — выключи.</small></span>
   <input type="checkbox" id="glassToggle" ${glassOn?"checked":""}></label>`);
}
modalContent.addEventListener("click",e=>{
 const btn=e.target.closest("[data-theme-pick]");
 if(!btn)return;
 const id=btn.dataset.themePick;
 try{localStorage.setItem("basedtech-theme",id)}catch(err){}
 applyTheme(id);
 modalContent.querySelectorAll(".theme-opt").forEach(b=>b.classList.toggle("active",b===btn));
});
modalContent.addEventListener("change",e=>{
 if(e.target.id!=="glassToggle")return;
 document.documentElement.classList.toggle("no-glass",!e.target.checked);
 try{localStorage.setItem("basedtech-glass",e.target.checked?"on":"off")}catch(err){}
});
$("themeButton").addEventListener("click",openThemePicker);
matchMedia("(prefers-color-scheme: light)").addEventListener?.("change",()=>{if(storedTheme()==="auto")applyTheme("auto")});

/* появление блоков при прокрутке */
(function(){
 const items=document.querySelectorAll(".reveal");
 if(!("IntersectionObserver" in window)){items.forEach(el=>el.classList.add("in"));return}
 const io=new IntersectionObserver(entries=>entries.forEach(en=>{if(en.isIntersecting){en.target.classList.add("in");io.unobserve(en.target)}}),{threshold:.12});
 items.forEach(el=>io.observe(el));
})();

/* шапка: тень при прокрутке */
(function(){
 const h=document.querySelector("header");
 const upd=()=>h.classList.toggle("scrolled",window.scrollY>8);
 window.addEventListener("scroll",upd,{passive:true});upd();
})();

/* счётчики в статистике */
(function(){
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 ["statPhones","statBrands"].forEach(id=>{
  const el=$(id),target=parseInt(el.textContent,10);
  if(!target)return;
  el.textContent="0";
  const run=()=>{const t0=performance.now(),dur=1100;
   const step=now=>{const k=Math.min((now-t0)/dur,1);el.textContent=Math.round(target*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};
   requestAnimationFrame(step)};
  if(!("IntersectionObserver" in window)){el.textContent=target;return}
  const io=new IntersectionObserver(en=>{if(en[0].isIntersecting){io.disconnect();run()}},{threshold:.6});
  io.observe(el);
 });
})();

