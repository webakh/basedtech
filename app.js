"use strict";

const APP_VERSION="4.1";

/*
  BASEDTECH DATABASE
  price — ориентировочная цена базовой версии в рублях.
  Сегменты — ориентировочная классификация.
*/
const phones=[
{id:1,brand:"Apple",name:"iPhone 16",category:"apple",segment:"flagship",img:1,tag:"Apple",price:65000,year:2024,
 chip:"Apple A18",screen:"6.1″ OLED Super Retina XDR, 2556×1179",hz:"60 Гц",
 camera:"48 МП основная + 12 МП ультраширокая",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП",
 battery:"≈3561 мА·ч",charge:"USB-C, проводная до ≈25 Вт",wireless:"MagSafe до 25 Вт, Qi2",
 os:"iOS",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"170 г",thick:"7,8 мм",
 extra:"Dynamic Island, Face ID, кнопка «Камера», Ceramic Shield.",
 description:"Компактный смартфон Apple с мощным чипом и качественной камерой."},
{id:2,brand:"Apple",name:"iPhone 17",category:"apple",segment:"flagship",img:2,tag:"Новое поколение",price:80000,year:2025,
 chip:"Apple A19",screen:"6.3″ OLED Super Retina XDR",hz:"120 Гц ProMotion",
 camera:"48 МП основная + 48 МП ультраширокая",video:"4K 60 к/с, Dolby Vision",selfie:"18 МП Center Stage",
 battery:"3692 мА·ч",charge:"USB-C, проводная до ≈40 Вт",wireless:"MagSafe до 25 Вт, Qi2.2",
 os:"iOS",memory:"8 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"177 г",thick:"7,95 мм",
 extra:"Dynamic Island, Ceramic Shield 2, Always-On дисплей.",
 description:"Новое поколение базового iPhone с плавным 120 Гц экраном."},
{id:3,brand:"Apple",name:"iPhone 17 Pro",category:"apple",segment:"flagship",img:3,tag:"Pro",price:115000,year:2025,
 chip:"Apple A19 Pro",screen:"6.3″ OLED Super Retina XDR",hz:"120 Гц ProMotion",
 camera:"Три модуля по 48 МП, телевик 4x",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП Center Stage",
 battery:"до 4252 мА·ч (версия с eSIM)",charge:"USB-C, проводная до ≈40 Вт",wireless:"MagSafe до 25 Вт, Qi2.2",
 os:"iOS",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"204 г",thick:"8,75 мм",
 extra:"Алюминиевый unibody, испарительная камера охлаждения, LiDAR.",
 description:"Флагман Apple для фотографии, видео и высокой производительности."},
{id:4,brand:"Samsung",name:"Galaxy A16 5G",category:"android",segment:"budget",img:4,tag:"Доступный",price:15000,year:2024,
 chip:"Exynos 1330 или Dimensity 6300",screen:"6.7″ Super AMOLED, FHD+",hz:"90 Гц",
 camera:"50 МП + 5 МП + 2 МП",video:"Full HD 30 к/с",selfie:"13 МП",
 battery:"5000 мА·ч",charge:"25 Вт",wireless:"Нет",
 os:"Android / One UI",memory:"4–8 ГБ RAM; 128/256 ГБ",ip:"IP54",weight:"200 г",thick:"7,9 мм",
 extra:"Слот microSD, до 6 лет обновлений Android.",
 description:"Доступный Samsung с AMOLED-дисплеем и большой батареей."},
{id:5,brand:"Samsung",name:"Galaxy A56 5G",category:"android",segment:"mid",img:5,tag:"Средний класс",price:35000,year:2025,
 chip:"Exynos 1580",screen:"6.7″ Super AMOLED, FHD+",hz:"120 Гц",
 camera:"50 МП + 12 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / One UI",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP67",weight:"198 г",thick:"7,4 мм",
 extra:"Оптическая стабилизация, функции Awesome Intelligence.",
 description:"Сбалансированный смартфон с ярким экраном и долгой поддержкой."},
{id:6,brand:"Samsung",name:"Galaxy S25 Ultra",category:"android",segment:"flagship",img:6,tag:"Флагман",price:95000,year:2025,
 chip:"Snapdragon 8 Elite for Galaxy",screen:"6.9″ Dynamic AMOLED 2X, QHD+",hz:"1–120 Гц",
 camera:"200 + 50 + 50 + 10 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"45 Вт",wireless:"15 Вт",
 os:"Android / One UI",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"218 г",thick:"8,2 мм",
 extra:"S Pen, Galaxy AI, титановая рамка, 7 лет обновлений.",
 description:"Флагман Samsung с большим экраном, стилусом и продвинутыми камерами."},
{id:7,brand:"Vivo",name:"Vivo V50",category:"android",segment:"mid",img:7,tag:"Портреты",price:38000,year:2025,
 chip:"Snapdragon 7 Gen 3",screen:"6.77″ AMOLED, изогнутый",hz:"120 Гц",
 camera:"50 МП основная + 50 МП ультраширокая",video:"4K 30 к/с",selfie:"50 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / Funtouch OS",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP68/IP69",weight:"≈189 г",thick:"7,4 мм",
 extra:"Оптическая стабилизация, ZEISS-портретные эффекты, Aura Light.",
 description:"Тонкий смартфон с акцентом на портретную съёмку и автономность."},
{id:8,brand:"Vivo",name:"Vivo X200 Pro",category:"android",segment:"flagship",img:8,tag:"Флагман",price:85000,year:2024,
 chip:"MediaTek Dimensity 9400",screen:"6.78″ LTPO AMOLED",hz:"1–120 Гц",
 camera:"50 + 50 + 200 МП, перископ 3,7x",video:"4K 120 к/с, Dolby Vision",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"30 Вт",
 os:"Android / Funtouch OS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"≈223 г",thick:"8,5 мм",
 extra:"Оптика ZEISS, чип обработки изображений V3+.",
 description:"Флагман Vivo с мощной камерной системой и перископом."},
{id:9,brand:"Motorola",name:"Moto G86",category:"android",segment:"budget",img:9,tag:"Бюджетный",price:25000,year:2025,
 chip:"MediaTek Dimensity 7300",screen:"6.67″ pOLED, 1.5K",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 30 к/с",selfie:"32 МП",
 battery:"5200 мА·ч",charge:"30 Вт",wireless:"Нет",
 os:"Android / Hello UX",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"≈185 г",thick:"≈7,8 мм",
 extra:"Корпус с эко-кожей, стереодинамики Dolby Atmos.",
 description:"Недорогой смартфон с качественным OLED-экраном и защитой."},
{id:10,brand:"Motorola",name:"Edge 60 Pro",category:"android",segment:"mid",img:10,tag:"Средний класс",price:40000,year:2025,
 chip:"MediaTek Dimensity 8350",screen:"6.7″ pOLED, изогнутый 1.5K",hz:"120 Гц",
 camera:"50 + 50 + 10 МП, телевик 3x",video:"4K 30 к/с",selfie:"50 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"15 Вт",
 os:"Android / Hello UX",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69, MIL-STD-810H",weight:"186 г",thick:"8,2 мм",
 extra:"Pantone-цвета, функции moto ai.",
 description:"Стильный Motorola с хорошим экраном и телеобъективом."},
{id:11,brand:"OPPO",name:"OPPO A5 Pro 5G",category:"android",segment:"budget",img:11,tag:"Прочный",price:20000,year:2025,
 chip:"MediaTek Dimensity 6300",screen:"6.67″ LCD, HD+",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"Full HD 30 к/с",selfie:"8 МП",
 battery:"5800 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / ColorOS",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP66/IP68/IP69",weight:"≈195 г",thick:"≈7,8 мм",
 extra:"Ударопрочный корпус, режим работы в перчатках.",
 description:"Доступный смартфон с упором на прочность и автономность."},
{id:12,brand:"OPPO",name:"OPPO Reno13 Pro",category:"android",segment:"mid",img:12,tag:"Портреты",price:45000,year:2024,
 chip:"MediaTek Dimensity 8350",screen:"6.83″ AMOLED, 1.5K",hz:"120 Гц",
 camera:"50 + 50 + 8 МП, телевик 3,5x",video:"4K 60 к/с",selfie:"50 МП",
 battery:"5800 мА·ч",charge:"80 Вт",wireless:"Зависит от версии",
 os:"Android / ColorOS",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68/IP69",weight:"≈197 г",thick:"7,6 мм",
 extra:"Съёмка под водой, ИИ-редактор фото.",
 description:"Среднебюджетный камерофон с портретными возможностями."},
{id:13,brand:"OPPO",name:"OPPO Find X8 Pro",category:"android",segment:"flagship",img:13,tag:"Флагман",price:95000,year:2024,
 chip:"MediaTek Dimensity 9400",screen:"6.78″ LTPO AMOLED, 2K",hz:"1–120 Гц",
 camera:"Четыре камеры по 50 МП, 2 перископа",video:"4K 60 к/с, Dolby Vision",selfie:"32 МП",
 battery:"5910 мА·ч",charge:"80 Вт",wireless:"50 Вт",
 os:"Android / ColorOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"215 г",thick:"8,2 мм",
 extra:"Оптика Hasselblad, кнопка Quick Button.",
 description:"Премиальный смартфон с универсальной камерной системой."},
{id:14,brand:"OnePlus",name:"OnePlus Nord CE5",category:"android",segment:"mid",img:14,tag:"Баланс",price:30000,year:2025,
 chip:"MediaTek Dimensity 8350 Apex",screen:"6.77″ AMOLED, FHD+",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"16 МП",
 battery:"≈5200–7100 мА·ч (зависит от рынка)",charge:"80 Вт",wireless:"Нет",
 os:"Android / OxygenOS",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"≈199 г",thick:"≈8,2 мм",
 extra:"Обходная зарядка в играх, конфигурации батареи отличаются по рынкам.",
 description:"Доступный OnePlus с быстрой зарядкой и производительным чипом."},
{id:15,brand:"OnePlus",name:"OnePlus 13",category:"android",segment:"flagship",img:15,tag:"Флагман",price:70000,year:2024,
 chip:"Snapdragon 8 Elite",screen:"6.82″ LTPO AMOLED, QHD+",hz:"1–120 Гц",
 camera:"50 + 50 + 50 МП, телевик 3x",video:"8K 30 к/с, 4K 60 к/с Dolby Vision",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"100 Вт",wireless:"50 Вт",
 os:"Android / OxygenOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68/IP69",weight:"≈213 г",thick:"8,9 мм",
 extra:"Оптика Hasselblad, ультразвуковой сканер отпечатков.",
 description:"Мощный флагман с универсальными камерами и быстрой зарядкой."},
{id:16,brand:"POCO",name:"POCO M7 Pro 5G",category:"android",segment:"budget",img:16,tag:"Бюджет",price:20000,year:2024,
 chip:"MediaTek Dimensity 7025 Ultra",screen:"6.67″ AMOLED, FHD+",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"Full HD 30 к/с",selfie:"20 МП",
 battery:"5110 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"6/8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"≈190 г",thick:"8 мм",
 extra:"Оптическая стабилизация основной камеры, стереодинамики.",
 description:"Недорогой POCO с AMOLED-экраном и 5G."},
{id:17,brand:"POCO",name:"POCO X7 Pro",category:"android",segment:"mid",img:17,tag:"Производительность",price:32000,year:2025,
 chip:"MediaTek Dimensity 8400-Ultra",screen:"6.67″ AMOLED, 1.5K",hz:"120 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"20 МП",
 battery:"6000 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"≈195 г",thick:"8,3 мм",
 extra:"Производительный графический ускоритель, система охлаждения.",
 description:"Мощный смартфон среднего класса для игр и повседневных задач."},
{id:18,brand:"realme",name:"realme C75",category:"android",segment:"budget",img:18,tag:"Бюджет",price:14000,year:2024,
 chip:"MediaTek Helio G92 Max",screen:"6.72″ IPS LCD, FHD+",hz:"90 Гц",
 camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"8 МП",
 battery:"6000 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / realme UI",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP69",weight:"≈196 г",thick:"8 мм",
 extra:"Прочный корпус, обратная проводная зарядка.",
 description:"Практичный смартфон с большой батареей и доступной ценой."},
{id:19,brand:"realme",name:"realme 14 Pro+",category:"android",segment:"mid",img:19,tag:"Камера",price:38000,year:2025,
 chip:"Snapdragon 7s Gen 3",screen:"6.83″ OLED, 1.5K",hz:"120 Гц",
 camera:"50 + 50 + 8 МП, перископ 3x",video:"4K 30 к/с",selfie:"32 МП",
 battery:"6000 мА·ч",charge:"80 Вт",wireless:"Нет",
 os:"Android / realme UI",memory:"8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP66/IP68/IP69",weight:"≈194 г",thick:"≈8 мм",
 extra:"Корпус, меняющий цвет от холода.",
 description:"Смартфон среднего класса с перископической камерой."},
{id:20,brand:"Redmi",name:"Redmi 14C",category:"android",segment:"budget",img:20,tag:"Начальный уровень",price:10000,year:2024,
 chip:"MediaTek Helio G81 Ultra",screen:"6.88″ IPS LCD, HD+",hz:"120 Гц",
 camera:"50 МП основная",video:"Full HD 30 к/с",selfie:"13 МП",
 battery:"5160 мА·ч",charge:"18 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"4/6/8 ГБ RAM; 128/256 ГБ",ip:"Нет данных",weight:"≈204 г",thick:"8,2 мм",
 extra:"Слот microSD, большой экран, разъём 3,5 мм.",
 description:"Простой смартфон для общения, видео и повседневных задач."},
{id:21,brand:"Redmi",name:"Redmi Note 14 Pro 5G",category:"android",segment:"mid",img:21,tag:"Средний класс",price:28000,year:2024,
 chip:"MediaTek Dimensity 7300-Ultra",screen:"6.67″ AMOLED, 1.5K",hz:"120 Гц",
 camera:"200 + 8 + 2 МП",video:"4K 30 к/с",selfie:"20 МП",
 battery:"5110 мА·ч",charge:"45 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"≈190 г",thick:"8,4 мм",
 extra:"OIS, стекло Gorilla Glass Victus 2, ИК-порт.",
 description:"Популярный средний класс с камерой высокого разрешения."},
{id:22,brand:"iQOO",name:"iQOO Z10",category:"android",segment:"mid",img:22,tag:"Автономность",price:25000,year:2025,
 chip:"Snapdragon 7s Gen 3",screen:"6.77″ AMOLED, изогнутый",hz:"120 Гц",
 camera:"50 МП + 2 МП",video:"4K 30 к/с",selfie:"32 МП",
 battery:"7300 мА·ч",charge:"90 Вт",wireless:"Нет",
 os:"Android / Funtouch OS",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP65",weight:"≈199 г",thick:"≈7,9 мм",
 extra:"Огромная батарея в тонком корпусе, версия для индийского рынка.",
 description:"Смартфон с упором на длительную работу без подзарядки."},
{id:23,brand:"iQOO",name:"iQOO Neo10",category:"android",segment:"flagship",img:23,tag:"Игровой",price:35000,year:2024,
 chip:"Snapdragon 8 Gen 3",screen:"6.78″ AMOLED, 1.5K",hz:"144 Гц",
 camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"16 МП",
 battery:"6100 мА·ч",charge:"120 Вт",wireless:"Нет",
 os:"Android / OriginOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP65",weight:"≈199 г",thick:"≈8,1 мм",
 extra:"Игровой чип Q2, ориентир на китайскую версию устройства.",
 description:"Производительный смартфон для игр с быстрой зарядкой."},
{id:24,brand:"Xiaomi",name:"Xiaomi 15T",category:"android",segment:"mid",img:24,tag:"Универсальный",price:50000,year:2025,
 chip:"MediaTek Dimensity 8400-Ultra",screen:"6.83″ AMOLED, 1.5K",hz:"120 Гц",
 camera:"50 + 50 + 12 МП, телевик 2x",video:"4K 60 к/с",selfie:"32 МП",
 battery:"5500 мА·ч",charge:"67 Вт",wireless:"Нет",
 os:"Android / HyperOS",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"≈194 г",thick:"≈7,5 мм",
 extra:"Оптика Leica, спутниковая связь (зависит от рынка).",
 description:"Сбалансированный Xiaomi с большим экраном и универсальной камерой."},
{id:25,brand:"Xiaomi",name:"Xiaomi 15 Ultra",category:"android",segment:"flagship",img:25,tag:"Leica Ultra",price:105000,year:2025,
 chip:"Snapdragon 8 Elite",screen:"6.73″ LTPO AMOLED, WQHD+",hz:"1–120 Гц",
 camera:"50 + 50 + 50 + 200 МП, 1″ сенсор",video:"8K 30 к/с, 4K 120 к/с",selfie:"32 МП",
 battery:"5410 мА·ч",charge:"90 Вт",wireless:"80 Вт",
 os:"Android / HyperOS",memory:"12/16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"≈226 г",thick:"9,35 мм",
 extra:"Leica, перископический телеобъектив 4,3x, фото-кит.",
 description:"Флагманский камерофон с большим модулем камер Leica."},
{id:26,brand:"Apple",name:"iPhone 18 Pro",category:"apple",segment:"flagship",img:null,tag:"Флагман 2026",price:130000,year:2026,
 chip:"Apple A20 Pro",screen:"6.3″ OLED Super Retina XDR",hz:"120 Гц ProMotion",
 camera:"48 + 48 + 48 МП",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП",
 battery:"4056–4288 мА·ч (зависит от версии SIM)",charge:"USB-C, проводная до 60 Вт",wireless:"MagSafe и Qi2 до 25 Вт",
 os:"iOS 27",memory:"256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ",ip:"IP68",weight:"211 г",thick:"≈8,75 мм",
 extra:"Dynamic Island, ProMotion, Ceramic Shield 2.",
 description:"Компактный профессиональный флагман Apple 2026 года."},
{id:27,brand:"Apple",name:"iPhone 18 Pro Max",category:"apple",segment:"flagship",img:null,tag:"Большой флагман",price:150000,year:2026,
 chip:"Apple A20 Pro",screen:"6.9″ OLED Super Retina XDR",hz:"120 Гц ProMotion",
 camera:"48 + 48 + 48 МП",video:"4K 120 к/с, ProRes RAW",selfie:"18 МП",
 battery:"5391–5567 мА·ч (зависит от версии SIM)",charge:"USB-C, проводная до 60 Вт",wireless:"MagSafe и Qi2 до 25 Вт",
 os:"iOS 27",memory:"256 ГБ / 512 ГБ / 1 ТБ / 2 ТБ",ip:"IP68",weight:"249 г",thick:"≈8,75 мм",
 extra:"ProMotion, Ceramic Shield 2, Apple Intelligence.",
 description:"Максимальная версия профессионального iPhone."},
{id:28,brand:"Xiaomi",name:"Xiaomi 17 Ultra",category:"android",segment:"flagship",img:28,tag:"Leica Ultra",price:115000,year:2025,
 chip:"Snapdragon 8 Elite Gen 5",screen:"6.9″ HyperRGB LTPO OLED, 1200×2608",hz:"1–120 Гц",
 camera:"50 + 200 + 50 МП",video:"8K 30 к/с, 4K 120 к/с, Dolby Vision",selfie:"50 МП (автофокус)",
 battery:"6000 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",
 os:"Android / HyperOS",memory:"16 ГБ RAM; 512 ГБ / 1 ТБ",ip:"IP68",weight:"218,4 г",thick:"8,29 мм",
 extra:"Leica, перископический телеобъектив.",
 description:"Флагманский камерофон Xiaomi с оптикой Leica."},
{id:29,brand:"Vivo",name:"Vivo X300 Ultra",category:"android",segment:"flagship",img:29,tag:"ZEISS Camera",price:120000,year:2026,
 chip:"Snapdragon 8 Elite Gen 5",screen:"6.82″ AMOLED",hz:"144 Гц",
 camera:"200 + 50 + 200 + 5 МП",video:"4K 120 к/с, Dolby Vision",selfie:"50 МП",
 battery:"6600 мА·ч",charge:"100 Вт",wireless:"40 Вт",
 os:"Android 16 / OriginOS 6",memory:"16 ГБ RAM; 512 ГБ / 1 ТБ",ip:"IP68/IP69",weight:"232 г",thick:"8,19 мм",
 extra:"Оптика ZEISS, перископический телеобъектив 200 МП.",
 description:"Флагман vivo с продвинутой системой камер ZEISS."},
{id:30,brand:"Samsung",name:"Galaxy S26 Ultra",category:"android",segment:"flagship",img:30,tag:"Galaxy AI",price:125000,year:2026,
 chip:"Snapdragon 8 Elite Gen 5 for Galaxy",screen:"6.9″ Dynamic AMOLED 2X, QHD+",hz:"1–120 Гц",
 camera:"200 + 50 + 10 + 50 МП",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",
 battery:"5000 мА·ч",charge:"60 Вт",wireless:"Есть",
 os:"Android 16 / One UI",memory:"12/16 ГБ RAM; 256/512 ГБ / 1 ТБ",ip:"IP68",weight:"≈214 г",thick:"≈7,9 мм",
 extra:"S Pen, Galaxy AI, 5-кратный оптический зум, Privacy Display.",
 description:"Топовый смартфон Samsung с универсальной камерой."},
{id:31,brand:"OPPO",name:"OPPO Find X10",category:"android",segment:"flagship",img:31,tag:"Hasselblad Camera",price:90000,year:2026,
 chip:"MediaTek Dimensity 9600M",screen:"6.59″ LTPO AMOLED, 1272×2772",hz:"1–144 Гц",
 camera:"200 МП + 50 МП + 200 МП (телеобъектив)",video:"8K 30 к/с, 4K 120 к/с, Dolby Vision",selfie:"50 МП",
 battery:"8000 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"50 Вт",
 os:"Android 17 / ColorOS 17",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68 / IP69",weight:"≈210–216 г",thick:"≈8,35 мм",
 extra:"Оптика Hasselblad.",
 description:"Камерофон OPPO с двумя 200-мегапиксельными камерами."},
{id:32,brand:"OPPO",name:"OPPO Find X10 Pro Max",category:"android",segment:"flagship",img:32,tag:"Triple 200 MP",price:120000,year:2026,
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
{id:34,brand:"OnePlus",name:"OnePlus 16",category:"android",segment:"flagship",img:34,tag:"Performance Beast",price:85000,year:2026,
 chip:"Snapdragon 8 Elite Extreme Gen 6",screen:"6.78″ LTPO AMOLED, 1272×2772",hz:"185 Гц",
 camera:"200 + 50 + 50 МП",video:"4K 60 к/с",selfie:"50 МП",
 battery:"9000 мА·ч",charge:"100 Вт",wireless:"50 Вт",
 os:"Android 17 / OxygenOS",memory:"До 16 ГБ RAM; до 1 ТБ",ip:"IP68 / IP69",weight:"217–220 г",thick:"8,45–8,55 мм",
 extra:"Игровой дисплей, огромная батарея.",
 description:"Производительный флагман OnePlus с огромной батареей."},
{id:35,brand:"Google",name:"Google Pixel 11 Pro",category:"android",segment:"flagship",img:35,tag:"Tensor G6",price:110000,year:2026,chip:"Google Tensor G6",screen:"6.3″ LTPO OLED Super Actua, 1280×2856",hz:"1–120 Гц",camera:"50 МП + 48 МП + 48 МП (5x)",video:"4K 60 к/с, 8K 30 к/с (Video Boost)",selfie:"42 МП",battery:"4850 мА·ч",charge:"USB-C, проводная ≈30 Вт",wireless:"Pixelsnap, Qi2.2 до 25 Вт",os:"Android 17",memory:"12 ГБ RAM + 256 ГБ; 16 ГБ RAM + 512 ГБ / 1 ТБ",ip:"IP68",weight:"204 г",thick:"8,4 мм",extra:"7 лет обновлений, Gemini Nano, зум Pro Zoom до 120x, индикатор HiLight, Titan M3.",description:"Компактный флагман Google с лучшей computational-камерой и чистым Android."},
{id:36,brand:"Samsung",name:"Galaxy S26",category:"android",segment:"flagship",img:36,tag:"Galaxy AI",price:95000,year:2026,chip:"Exynos 2600 (в части регионов — Snapdragon 8 Elite Gen 5 for Galaxy)",screen:"6.3″ Dynamic AMOLED 2X, 1080×2340",hz:"120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4300 мА·ч",charge:"USB-C, проводная до 25 Вт",wireless:"До 15 Вт",os:"Android 16 / One UI 8.5",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"167 г",thick:"7,2 мм",extra:"Первый 2-нм мобильный чип Exynos, испарительная камера охлаждения, Galaxy AI.",description:"Компактный флагман Samsung: лёгкий корпус и долгая поддержка обновлений."},
{id:37,brand:"Honor",name:"Honor Magic8 Pro",category:"android",segment:"flagship",img:37,tag:"AiMAGE Camera",price:120000,year:2025,chip:"Snapdragon 8 Elite Gen 5",screen:"6.71″ LTPO OLED, 1256×2808",hz:"120 Гц",camera:"50 МП + 50 МП + 200 МП (3,7x)",video:"4K 60 к/с",selfie:"50 МП + 3D-сканер лица",battery:"7100 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"80 Вт",os:"Android 16 / MagicOS 10",memory:"12 ГБ RAM; 512 ГБ",ip:"IP68 / IP69 / IP69K",weight:"219 г",thick:"8,3 мм",extra:"Пиковая яркость до 6000 нит, ИИ-кнопка с сенсорным слоем, кремний-углеродный аккумулятор.",description:"Фотофлагман Honor с огромной батареей и перископным телеобъективом на 200 МП."},
{id:38,brand:"Apple",name:"iPhone Air",category:"apple",segment:"flagship",img:38,tag:"Самый тонкий",price:100000,year:2025,chip:"Apple A19 Pro",screen:"6.5″ OLED Super Retina XDR, 2736×1260",hz:"120 Гц ProMotion",camera:"48 МП Fusion (одна основная камера)",video:"4K 60 к/с, Dolby Vision",selfie:"18 МП Center Stage",battery:"3149 мА·ч",charge:"USB-C, проводная до ≈30 Вт",wireless:"MagSafe / Qi2.2 до 20 Вт",os:"iOS 26",memory:"12 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"165 г",thick:"5,64 мм",extra:"Титановая рама, только eSIM, чип N1 (Wi-Fi 7, Bluetooth 6) и модем C1X.",description:"Самый тонкий iPhone: лёгкий корпус из титана и мощный чип A19 Pro."},
{id:39,brand:"Nothing",name:"Nothing Phone (3)",category:"android",segment:"flagship",img:39,tag:"Glyph Matrix",price:70000,year:2025,chip:"Snapdragon 8s Gen 4",screen:"6.67″ LTPO AMOLED, 1260×2800",hz:"1–120 Гц",camera:"50 МП + 50 МП (3x) + 50 МП",video:"4K 60 к/с",selfie:"50 МП",battery:"5150 мА·ч",charge:"USB-C, проводная 65 Вт",wireless:"15 Вт",os:"Android 15 / Nothing OS 3.5",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"218 г",thick:"8,99 мм",extra:"Матрица Glyph Matrix на задней панели, кнопка Essential Key, прозрачный дизайн.",description:"Необычный флагман Nothing с матричным индикатором и фирменным дизайном."},
{id:40,brand:"Sony",name:"Sony Xperia 1 VII",category:"android",segment:"flagship",img:40,tag:"Для творцов",price:105000,year:2025,chip:"Snapdragon 8 Elite",screen:"6.5″ OLED 21:9, 1080×2340",hz:"120 Гц",camera:"48 МП + 48 МП + 12 МП (3,5–7,1x)",video:"4K 120 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная ≈30 Вт",wireless:"15 Вт",os:"Android 15",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP65 / IP68",weight:"197 г",thick:"8,2 мм",extra:"Разъём 3,5 мм, слот microSD, телеобъектив с плавным зумом, оптика ZEISS.",description:"Флагман Sony для фото и видео с разъёмом для наушников и картой памяти."},
{id:41,brand:"ASUS",name:"ROG Phone 9 Pro",category:"android",segment:"flagship",img:41,tag:"Игровой",price:100000,year:2024,chip:"Snapdragon 8 Elite",screen:"6.78″ AMOLED, 1080×2400",hz:"165 Гц",camera:"50 МП + 13 МП + 32 МП (3x)",video:"8K 24 к/с, 4K 60 к/с",selfie:"32 МП",battery:"5800 мА·ч",charge:"USB-C, проводная 65 Вт",wireless:"15 Вт",os:"Android 15 / ROG UI",memory:"16 ГБ RAM; 512 ГБ",ip:"IP68",weight:"227 г",thick:"8,9 мм",extra:"Ультразвуковые триггеры AirTrigger, кулер AeroActive Cooler X в комплекте, ROG Vision на задней панели.",description:"Топовый игровой смартфон ASUS с мощным охлаждением и экраном 165 Гц."},
{id:42,brand:"Xiaomi",name:"Xiaomi 15",category:"android",segment:"flagship",img:42,tag:"Leica Summilux",price:58000,year:2025,chip:"Snapdragon 8 Elite",screen:"6.36″ LTPO OLED, 1200×2670",hz:"1–120 Гц",camera:"50 МП + 50 МП (2,6x) + 50 МП",video:"4K 60 к/с, Dolby Vision, 8K 24 к/с",selfie:"32 МП",battery:"5240 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android 15 / HyperOS 2",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"189 г",thick:"8,08 мм",extra:"Объективы Leica Summilux, пиковая яркость до 3200 нит, компактный размер.",description:"Компактный флагман Xiaomi с камерой Leica и быстрой зарядкой."},
{id:43,brand:"Samsung",name:"Galaxy Z Fold7",category:"android",segment:"flagship",img:43,tag:"Складной",price:190000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"8.0″ LTPO Dynamic AMOLED 2X, 1968×2184 + внешний 6,5″",hz:"1–120 Гц",camera:"200 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 60 к/с",selfie:"10 МП (внешний) + 10 МП (внутренний)",battery:"4400 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12/16 ГБ RAM; 256/512 ГБ / 1 ТБ",ip:"IP48",weight:"215 г",thick:"4,2 мм (раскрыт) / 8,9 мм (сложен)",extra:"Самый тонкий складной флагман Samsung, Galaxy AI, внешний экран 6,5″.",description:"Складной флагман Samsung: планшетный экран в корпусе обычного смартфона."},
{id:44,brand:"RedMagic",name:"RedMagic 10 Pro",category:"android",segment:"flagship",img:44,tag:"Игровой",price:65000,year:2024,chip:"Snapdragon 8 Elite",screen:"6.85″ AMOLED без выреза, 1116×2480",hz:"144 Гц",camera:"50 МП + 50 МП + 2 МП",video:"4K 60 к/с",selfie:"16 МП (под экраном)",battery:"7050 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"Android 15 / RedMagic OS 10",memory:"12/16/24 ГБ RAM; 256 ГБ–1 ТБ",ip:"Не заявлена",weight:"229 г",thick:"8,9 мм",extra:"Активное охлаждение с вентилятором, плечевые кнопки, подэкранная камера.",description:"Доступный игровой флагман с активным охлаждением и огромной батареей."},
{id:45,brand:"Redmi",name:"Redmi Note 14 Pro+ 5G",category:"android",segment:"mid",img:45,tag:"200 МП",price:33000,year:2025,chip:"Snapdragon 7s Gen 3",screen:"6.67″ AMOLED, 1220×2712",hz:"120 Гц",camera:"200 МП + 50 МП (2,5x) + 8 МП",video:"4K 30 к/с",selfie:"20 МП",battery:"6200 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"≈210 г",thick:"≈8,7 мм",extra:"Камера 200 МП с OIS, стекло Gorilla Glass Victus 2, пиковая яркость до 3000 нит.",description:"Среднеценовой Redmi с камерой на 200 МП, телеобъективом и большой батареей."},
{id:46,brand:"Nothing",name:"Nothing Phone (3a) Pro",category:"android",segment:"mid",img:46,tag:"Перископ 3x",price:38000,year:2025,chip:"Snapdragon 7s Gen 3",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП + 50 МП (3x) + 8 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 50 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.1",memory:"8/12 ГБ RAM; 128/256 ГБ",ip:"IP64",weight:"211 г",thick:"8,4 мм",extra:"Glyph Interface, кнопка Essential Key, перископная камера с 3x зумом.",description:"Стильный смартфон среднего класса с перископом и необычным дизайном."},
{id:47,brand:"Xiaomi",name:"Xiaomi 17",category:"android",segment:"flagship",img:47,tag:"Leica Light Fusion 950",price:72000,year:2026,chip:"Snapdragon 8 Elite Gen 5",screen:"6.3″ AMOLED, 1220×2656",hz:"1–120 Гц",camera:"50 МП + 50 МП + 50 МП",video:"4K 120 к/с, Dolby Vision",selfie:"50 МП (автофокус)",battery:"6330 мА·ч",charge:"USB-C, проводная 100 Вт (PPS)",wireless:"50 Вт",os:"Android 16 / HyperOS 3",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"191 г",thick:"8,06 мм",extra:"Кремний-углеродный аккумулятор 6330 мА·ч в компактном корпусе, яркость до 3500 нит, камера Leica.",description:"Компактный флагман Xiaomi: мощный чип, большая батарея и камера Leica."},
{id:48,brand:"Redmi",name:"Redmi Note 15 Pro+ 5G",category:"android",segment:"mid",img:48,tag:"200 МП",price:36000,year:2026,chip:"Snapdragon 7s Gen 4",screen:"6.83″ CrystalRes AMOLED, 1280×2772",hz:"120 Гц",camera:"200 МП + 8 МП",video:"4K 30 к/с",selfie:"32 МП",battery:"6500 мА·ч",charge:"USB-C, проводная 100 Вт",wireless:"Нет",os:"Android / HyperOS",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP66 / IP68 / IP69 / IP69K",weight:"207 г",thick:"7,91 мм",extra:"Главная камера 200 МП с OIS, пиковая яркость экрана 3200 нит, защита от погружения до 2 м.",description:"Самый защищённый Redmi: камера 200 МП, батарея 6500 мА·ч и зарядка 100 Вт."},
{id:49,brand:"Apple",name:"iPhone 17 Pro Max",category:"apple",segment:"flagship",img:49,tag:"Pro Max",price:130000,year:2025,chip:"Apple A19 Pro",screen:"6.9″ LTPO OLED Super Retina XDR, 2868×1320",hz:"1–120 Гц ProMotion",camera:"48 МП + 48 МП + 48 МП (4x)",video:"4K 120 к/с, Dolby Vision, ProRes RAW",selfie:"18 МП Center Stage",battery:"4823–5088 мА·ч (зависит от версии SIM)",charge:"USB-C, проводная до ≈40 Вт",wireless:"MagSafe / Qi2.2 до 25 Вт",os:"iOS 26",memory:"12 ГБ RAM; 256 ГБ–2 ТБ",ip:"IP68",weight:"233 г",thick:"8,75 мм",extra:"Испарительная камера охлаждения, корпус unibody из алюминия, USB 3 до 10 Гбит/с, Camera Control.",description:"Самый большой и автономный iPhone с телеобъективом на 48 МП и чипом A19 Pro."},
{id:50,brand:"Samsung",name:"Galaxy S25",category:"android",segment:"flagship",img:50,tag:"Galaxy AI",price:60000,year:2025,chip:"Snapdragon 8 Elite for Galaxy",screen:"6.2″ Dynamic AMOLED 2X, 1080×2340",hz:"1–120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4000 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"162 г",thick:"7,2 мм",extra:"7 лет обновлений, Galaxy AI, рамка Armor Aluminum, защитное стекло Gorilla Glass Victus 2.",description:"Компактный и лёгкий флагман Samsung на топовом Snapdragon."},
{id:51,brand:"Samsung",name:"Galaxy S26+",category:"android",segment:"flagship",img:51,tag:"QHD+",price:110000,year:2026,chip:"Exynos 2600 (в части регионов — Snapdragon 8 Elite Gen 5 for Galaxy)",screen:"6.7″ Dynamic AMOLED 2X, 1440×3120",hz:"1–120 Гц",camera:"50 МП + 12 МП + 10 МП (3x)",video:"8K 30 к/с, 4K 120 к/с",selfie:"12 МП",battery:"4900 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8.5",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"190 г",thick:"7,3 мм",extra:"Экран QHD+, 2-нм чип Exynos 2600, 7 лет обновлений, Galaxy AI.",description:"Большой флагман Samsung с экраном QHD+ и батареей 4900 мА·ч."},
{id:52,brand:"CMF",name:"CMF Phone 2 Pro",category:"android",segment:"mid",img:52,tag:"Сменные панели",price:24000,year:2025,chip:"MediaTek Dimensity 7300 Pro",screen:"6.77″ AMOLED, 1080×2392",hz:"120 Гц",camera:"50 МП + 50 МП (2x) + 8 МП",video:"4K 30 к/с",selfie:"16 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 33 Вт",wireless:"Нет",os:"Android 15 / Nothing OS 3.2",memory:"8 ГБ RAM; 128/256 ГБ",ip:"IP54",weight:"185 г",thick:"7,8 мм",extra:"Сменные задние панели, кнопка Essential Key, видимые винты (ремонтопригодность).",description:"Недорогой смартфон от Nothing с телеобъективом и оригинальным дизайном."},
{id:53,brand:"Google",name:"Google Pixel 10 Pro",category:"android",segment:"flagship",img:53,tag:"Tensor G5",price:85000,year:2025,chip:"Google Tensor G5",screen:"6.3″ LTPO OLED Super Actua, 1280×2856",hz:"1–120 Гц",camera:"50 МП + 48 МП + 48 МП (5x)",video:"4K 60 к/с, 8K 30 к/с (Video Boost)",selfie:"42 МП",battery:"4870 мА·ч",charge:"USB-C, проводная ≈30 Вт",wireless:"Pixelsnap, Qi2 до 15 Вт",os:"Android 16",memory:"16 ГБ RAM; 256 ГБ–1 ТБ",ip:"IP68",weight:"207 г",thick:"8,6 мм",extra:"7 лет обновлений, Gemini Nano, Pro Res Zoom до 100x, магниты Pixelsnap.",description:"Предыдущий флагман Google с лучшим ИИ-режимом камеры и чистым Android."},
{id:54,brand:"Vivo",name:"Vivo X300 Pro",category:"android",segment:"flagship",img:54,tag:"ZEISS",price:105000,year:2025,chip:"MediaTek Dimensity 9500",screen:"6.78″ LTPO AMOLED, 1260×2800",hz:"1–120 Гц",camera:"50 МП + 50 МП + 200 МП (3,7x APO)",video:"4K 120 к/с, Dolby Vision, 8K 30 к/с",selfie:"50 МП",battery:"6510 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"40 Вт",os:"Android 16 / OriginOS 6",memory:"12/16 ГБ RAM; 256/512 ГБ",ip:"IP68 / IP69",weight:"226 г",thick:"7,95 мм",extra:"Оптика ZEISS, перископный телеобъектив 200 МП с APO-линзой.",description:"Камерный флагман Vivo с телеобъективом на 200 МП и батареей 6510 мА·ч."},
{id:55,brand:"POCO",name:"POCO F7 Pro",category:"android",segment:"flagship",img:55,tag:"Цена/качество",price:42000,year:2025,chip:"Snapdragon 8 Gen 3",screen:"6.67″ LTPO AMOLED, 1440×3200",hz:"1–120 Гц",camera:"50 МП + 8 МП",video:"8K 24 к/с, 4K 60 к/с",selfie:"20 МП",battery:"6000 мА·ч",charge:"USB-C, проводная 90 Вт",wireless:"50 Вт",os:"Android 15 / HyperOS 2",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP68",weight:"222 г",thick:"8,12 мм",extra:"Экран 2K с яркостью до 3200 нит, Wi-Fi 7, стереодинамики.",description:"Флагманская производительность по цене среднего класса."},
{id:56,brand:"Honor",name:"Honor 400",category:"android",segment:"mid",img:56,tag:"200 МП",price:38000,year:2025,chip:"Snapdragon 7 Gen 3",screen:"6.55″ AMOLED, 1200×2736",hz:"120 Гц",camera:"200 МП + 12 МП",video:"4K 30 к/с",selfie:"50 МП",battery:"5300 мА·ч",charge:"USB-C, проводная 66 Вт",wireless:"Нет",os:"Android 15 / MagicOS 9",memory:"8/12 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"184 г",thick:"7,3 мм",extra:"Камера 200 МП, пиковая яркость экрана до 5300 нит, тонкий корпус.",description:"Тонкий и лёгкий Honor с камерой на 200 МП и ярким экраном."},
{id:57,brand:"OnePlus",name:"OnePlus Nord 5",category:"android",segment:"mid",img:57,tag:"144 Гц",price:38000,year:2025,chip:"Snapdragon 8s Gen 3",screen:"6.83″ AMOLED, 1272×2800",hz:"144 Гц",camera:"50 МП + 8 МП",video:"4K 60 к/с",selfie:"50 МП",battery:"6800 мА·ч",charge:"USB-C, проводная 80 Вт",wireless:"Нет",os:"Android 15 / OxygenOS 15",memory:"8/12/16 ГБ RAM; 256/512 ГБ",ip:"IP65",weight:"211 г",thick:"8,1 мм",extra:"Экран 144 Гц, ИИ-функции Plus Mind, мощный чип 8s Gen 3.",description:"Производительный Nord с большой батареей и экраном 144 Гц."},
{id:58,brand:"Samsung",name:"Galaxy A36 5G",category:"android",segment:"mid",img:58,tag:"6 лет обновлений",price:27000,year:2025,chip:"Snapdragon 6 Gen 3",screen:"6.7″ Super AMOLED, 1080×2340",hz:"120 Гц",camera:"50 МП + 8 МП + 5 МП",video:"4K 30 к/с",selfie:"12 МП",battery:"5000 мА·ч",charge:"USB-C, проводная 45 Вт",wireless:"Нет",os:"Android 15 / One UI 7",memory:"6/8/12 ГБ RAM; 128/256/512 ГБ",ip:"IP67",weight:"195 г",thick:"7,4 мм",extra:"6 лет обновлений, Gorilla Glass Victus+, функции Galaxy AI.",description:"Надёжный смартфон среднего класса с долгой поддержкой от Samsung."},
{id:59,brand:"Apple",name:"iPhone 16e",category:"apple",segment:"mid",img:59,tag:"Самый доступный",price:52000,year:2025,chip:"Apple A18",screen:"6.1″ OLED Super Retina XDR, 2532×1170",hz:"60 Гц",camera:"48 МП Fusion (одна основная камера)",video:"4K 60 к/с, Dolby Vision",selfie:"12 МП TrueDepth",battery:"4005 мА·ч",charge:"USB-C, проводная до ≈20 Вт",wireless:"Qi до 7,5 Вт (без MagSafe)",os:"iOS 18",memory:"8 ГБ RAM; 128/256/512 ГБ",ip:"IP68",weight:"167 г",thick:"7,8 мм",extra:"Первый собственный модем Apple C1, Apple Intelligence, кнопка действия, Face ID.",description:"Самый доступный iPhone с чипом A18 и Apple Intelligence."},
{id:60,brand:"Samsung",name:"Galaxy Z Flip7",category:"android",segment:"flagship",img:60,tag:"Раскладушка",price:100000,year:2025,chip:"Exynos 2500",screen:"6.9″ Dynamic AMOLED 2X, 1080×2520 + внешний 4,1″",hz:"1–120 Гц",camera:"50 МП + 12 МП",video:"4K 60 к/с",selfie:"10 МП",battery:"4300 мА·ч",charge:"USB-C, проводная 25 Вт",wireless:"15 Вт",os:"Android 16 / One UI 8",memory:"12 ГБ RAM; 256/512 ГБ",ip:"IP48",weight:"188 г",thick:"6,5 мм (раскрыт) / 13,7 мм (сложен)",extra:"Внешний экран 4,1″ на всю переднюю панель, Galaxy AI, Gemini Live.",description:"Компактная раскладушка с большим внешним экраном и камерой 50 МП."}
];

const segmentNames={budget:"Бюджетный",mid:"Средний класс",flagship:"Флагман"};

const changelog=[
 ["🐞","<b>Исправление багов.</b> Страница больше не прыгает наверх после закрытия окон, фокус возвращается на кнопку, которой окно открыли. При сравнении батарей победитель теперь определяется по ёмкости в мА·ч."],
 ["📊","<b>Исправление данных.</b> Указана ёмкость аккумулятора у iPhone 16e, 17, 17 Pro, 17 Pro Max, Air, 18 Pro и 18 Pro Max, у iPhone 18 Pro и 18 Pro Max добавлена мощность зарядки (до 60 Вт)."],
 ["🛠️","<b>Исправление багов.</b> Исправлена сортировка моделей по ёмкости аккумулятора, в том числе с диапазоном значений."],
 ["🔤","<b>Новый формат списка.</b> Все модели сгруппированы по брендам, а внутри брендов список отсортирован по алфавиту."],
 ["📸","<b>Фотографии моделей.</b> Добавлены фотографии для новых моделей, которые раньше отображались рендерами."],
 ["🎨","<b>Темы оформления.</b> Тёмная, светлая, AMOLED, «Аврора» и автоматический режим — кнопка 🎨 в шапке."],
 ["🫧","<b>Liquid Glass.</b> Полупрозрачные панели с размытием и бликами; в Chrome и Edge — ещё и преломление. Эффект можно отключить в настройках темы."],
 ["✨","<b>Новые анимации.</b> Плавное появление карточек, счётчики, пружинные окна, живой фон."],
 ["📱","<b>Новые модели и бренды.</b> Pixel 11 Pro, Galaxy S26, Honor Magic8 Pro, iPhone Air, Nothing Phone (3), Xperia 1 VII, ROG Phone 9 Pro и другие. Теперь в каталоге Google, Honor, Nothing, Sony, ASUS и RedMagic."],
 ["🔎","<b>Умный поиск.</b> Слова можно писать в любом порядке: «ultra samsung», «s26 ultra»."],
 ["🛠️","<b>Исправления.</b> Вход в аккаунт больше не зависает, если сервер недоступен. Заполнены все характеристики, которые раньше были «Уточняется»."],
 ["🏷️","<b>Название проекта:</b> теперь просто BasedTech."]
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
const realPhotos={1:"assets/phone-1-fccf425b653f.webp",2:"assets/phone-2-091c12472711.webp",3:"assets/phone-3-4062eb09154c.webp",4:"assets/phone-4-96d72ad11622.webp",5:"assets/phone-5-9e7389b35d08.webp",6:"assets/phone-6-8438bfe7cde8.webp",7:"assets/phone-7-eb365dbbb660.webp",8:"assets/phone-8-0a8d02665182.webp",9:"assets/phone-9-56416dcbc20b.webp",10:"assets/phone-10-670606a1355f.webp",11:"assets/phone-11-1b49936230a6.webp",12:"assets/phone-12-956169b81ffa.webp",13:"assets/phone-13-0fa79332e8c3.webp",14:"assets/phone-14-480daff664e6.webp",15:"assets/phone-15-4e342e9cbed8.webp",16:"assets/phone-16-56babf6a4217.webp",17:"assets/phone-17-22cd088e7e9a.webp",18:"assets/phone-18-b6b5eb665e53.webp",19:"assets/phone-19-5c5a4f9b92df.webp",20:"assets/phone-20-2ea8ef25fbfe.webp",21:"assets/phone-21-b66266fa72d9.webp",22:"assets/phone-22-d353bd17719c.webp",23:"assets/phone-23-31b1666157a2.webp",24:"assets/phone-24-4ca1db4085e3.webp",25:"assets/phone-25-f4162947f6ac.webp",26:"assets/phone-26-64cd91e3eaa0.webp",27:"assets/phone-27-fd1f6109dbf4.webp",28:"assets/phone-28-46b22d0571ce.webp",29:"assets/phone-29-3dfc99bb556f.webp",30:"assets/phone-30-60f94663ec36.webp",31:"assets/phone-31-dc808ab96339.webp",32:"assets/phone-32-490c01cfc10f.webp",33:"assets/phone-33-d7483647a104.webp",34:"assets/phone-34-618ac4944869.webp",35:"assets/phone-35-7d37ac7affc4.webp",36:"assets/phone-36-8d20e5582d91.webp",37:"assets/phone-37-4cc22d171ff3.webp",38:"assets/phone-38-b339c4455594.webp",39:"assets/phone-39-65f5c536f7e3.webp",40:"assets/phone-40-5c4f9dfce262.webp",41:"assets/phone-41-1fc2b4b29dd9.webp",42:"assets/phone-42-61a3b90a7004.webp",43:"assets/phone-43-a5f118c287ea.webp",44:"assets/phone-44-2ba5afdedde9.webp",45:"assets/phone-45-30c0f36f3421.webp",46:"assets/phone-46-6df5206ceca1.webp",47:"assets/phone-47-bb432af928da.webp",48:"assets/phone-48-97bc169bf330.webp",49:"assets/phone-49-1fdeab4044af.webp",50:"assets/phone-50-f0edf044efa2.webp",51:"assets/phone-51-ea88ecc9c4b4.webp",52:"assets/phone-52-45c3158e4946.webp",53:"assets/phone-53-a20d03aead20.webp",54:"assets/phone-54-a86d36ee2d00.webp",55:"assets/phone-55-44204030d42e.webp",56:"assets/phone-56-c174874b7614.webp",57:"assets/phone-57-8f1619eec0ae.webp",58:"assets/phone-58-370ec42f3548.webp",59:"assets/phone-59-6c068756c194.webp",60:"assets/phone-60-f320fbe69170.webp"};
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
    <div class="card-bottom">
     <div class="price"><small>Примерная цена</small>${fmtPrice(p.price)}</div>
     <button class="details" data-details="${p.id}">Подробнее →</button>
    </div>
   </div>
  </article>`;
 }).join("");

 if(animateCards)grid.querySelectorAll(".card").forEach((c,i)=>{c.style.setProperty("--i",Math.min(i,14));c.classList.add("card-enter")});
 $("empty").style.display=list.length?"none":"block";
 $("resultLine").textContent=`Показано ${list.length} из ${phones.length} моделей`;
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
 lockScroll();
 modal.classList.add("open");
 modal.querySelector(".modal-box").scrollTop=0;
 $("closeModal").focus();
}
function closeModal(){
 if(!modal.classList.contains("open"))return;
 modal.classList.remove("open");
 unlockScroll();
 /* preventScroll: иначе из-за scroll-margin-top страница сдвигается при каждом закрытии окна */
 if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true});
}

function openDetails(id){
 const p=phones.find(x=>x.id===id);
 if(!p)return;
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
    <div class="modal-price">${fmtPrice(p.price)} <small>примерная цена</small></div>
    <div class="compare-actions" style="margin-top:12px">
     <button class="compare-action ghost" data-modal-fav="${p.id}">${favorites.includes(p.id)?"♥ В избранном":"♡ В избранное"}</button>
     <button class="compare-action" data-modal-compare="${p.id}">${inCompare?"✓ В сравнении":"+ К сравнению"}</button>
    </div>
   </div>
  </div>
  ${groups.map(([title,rows])=>`
   <div class="spec-group">${title}</div>
   <table class="spec-table">${rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join("")}</table>
  `).join("")}
  <p class="note">${hasReal?"":"Изображение — иллюстрация. "}Характеристики могут отличаться в зависимости от региона и конфигурации. Цена ориентировочная.</p>
 `);
}

function updateCompareBar(){
 compareBar.classList.toggle("visible",selectedCompare.length>0);
 const names=selectedCompare.map(id=>phones.find(p=>p.id===id).name).join(" vs ");
 $("compareText").textContent=`Выбрано ${selectedCompare.length} из 2: ${names}`;
 $("compareButton").disabled=selectedCompare.length!==2;
}

function toggleCompare(id,checked){
 if(checked){
  if(selectedCompare.includes(id))return true;
  if(selectedCompare.length>=2){
   toast("Можно сравнить только две модели");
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

function comparePhones(){
 if(selectedCompare.length!==2)return;
 const [a,b]=selectedCompare.map(id=>phones.find(p=>p.id===id));
 // для этих параметров подсвечиваем лучшее значение
 const better={price:"low",battery:"high",charge:"high",hz:"high",year:"high"};
 const rows=[
  ["Цена","price"],["Год выхода","year"],["Процессор","chip"],["Дисплей","screen"],["Частота","hz"],
  ["Камеры","camera"],["Видео","video"],["Селфи-камера","selfie"],["Батарея","battery"],
  ["Зарядка","charge"],["Беспроводная","wireless"],["Защита","ip"],["Вес","weight"],
  ["Толщина","thick"],["Система","os"],["Память","memory"]
 ];
 const cell=(p,o,key)=>{
  const val=key==="price"?fmtPrice(p.price):p[key];
  let win=false;
  if(better[key]){
   const val2num=q=>key==="hz"?Math.max(...(String(q[key]).match(/\d+/g)||[0]).map(Number))
    :key==="battery"?batteryCapacity(q):num(q[key]);
   const x=val2num(p),y=val2num(o);
   if(x&&y&&x!==y)win=better[key]==="low"?x<y:x>y;
  }
  return `<td class="${win?"win":""}">${val}</td>`;
 };
 openModal(`
  <div class="eyebrow">Сравнение</div>
  <h2 id="modalTitle">Сравнение смартфонов</h2>
  <div class="compare-wrap">
   <table class="compare-table">
    <thead><tr><th>Характеристика</th>
     <th>${imgTag(a,"")}${a.name}</th><th>${imgTag(b,"")}${b.name}</th></tr></thead>
    <tbody>
     ${rows.map(([label,key])=>`<tr><td>${label}</td>${cell(a,b,key)}${cell(b,a,key)}</tr>`).join("")}
    </tbody>
   </table>
  </div>
  <p class="note">Зелёным отмечено лучшее значение. Сравнение характеристик не является рейтингом или рекомендацией к покупке.</p>
 `);
}

function showChangelog(){
 markUpdateSeen();
 openModal(`
  <div class="eyebrow">Что нового</div>
  <h2 id="modalTitle">BasedTech 4.1</h2>
  <p>Исправлены баги и характеристики моделей. Ниже — и всё, что появилось в версии 4.0.</p>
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
   const n=new Notification("Вышло обновление BasedTech 4.1",{
    body:"Исправление багов и данных.",
    tag:"basedtech-4.1"});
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
  if(selectedCompare.length===2&&want){closeModal();comparePhones()}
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

initStats();
render();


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

