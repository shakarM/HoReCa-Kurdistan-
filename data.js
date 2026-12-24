/* HoReCa Kurdistan — shared product data and helpers.
   Used by index.html (catalogue) and sample.html (sample-request form).
   Edit prices and products here only. */
const PHONE = "9647701990880";
const PHONE_TXT = "+964 770 199 0880";

/* ——— data ——— */
/* In Kurdish a "·" before Kurdish digits reads like the digit zero (٠), so use a comma there. */
const SEP = l => l==="ku" ? "، " : " · ";
const SIZES = {
  ku:{L:"قوتووی گەورە",S:"قوتووی بچووک",B:"کیسەی ١ کیلۆ",P13:"١٫٣ کیلۆ",L1:"١ لیتر",K1:"دەنکی قاوە، ١ کیلۆ",K500:"دەنکی قاوە، ٥٠٠ گرام",G250:"هاڕاو، ٢٥٠ گرام",NS10:"١٠ کەپسولی نێسپرێسۆ",DG16:"١٦ کەپسول بۆ دۆلجی گوستۆ"},
  ar:{L:"علبة كبيرة",S:"علبة صغيرة",B:"كيس 1 كغ",P13:"1.3 كغ",L1:"1 لتر",K1:"حبوب · 1 كغ",K500:"حبوب · 500 غ",G250:"مطحونة · 250 غ",NS10:"10 كبسولات نسبريسو",DG16:"16 كبسولة لدولتشي غوستو"}
};
const CATS = [
  {id:"coffee", ku:"قاوەی ئیتاڵی", ar:"القهوة الإيطالية", en:"Amigos Caffè · Trieste, Italy",
   nku:"قاوەی ئیتاڵی لە Amigos Caffè، ترێستە — دەنکی قاوە، قاوەی هاڕاو و کەپسول.", nar:"قهوة إيطالية من Amigos Caffè، تريستا — حبوب ومطحونة وكبسولات."},
  {id:"syrups", ku:"سیرۆپی تام", ar:"شراب النكهات", en:"Essenza · Flavor Syrups · 1 L",
   nku:"سیرۆپی تام بۆ قاوە، لاتێ، ماچا، کۆکتێڵ و مۆکتێڵ.", nar:"شراب نكهات للقهوة واللاتيه والماتشا والكوكتيلات والموكتيلات."},
  {id:"flair", ku:"سیرۆپی Flair", ar:"شراب Flair", en:"Flair Syrups · Greece · 1 L",
   nku:"سیرۆپی یۆنانیی Flair لە بوتڵی ١ لیتریدا — بۆ قاوە، کۆکتێڵ و مۆکتێڵ.", nar:"شراب Flair اليوناني بعبوة 1 لتر — للقهوة والكوكتيلات والموكتيلات."},
  {id:"purees", ku:"پیورێی میوە", ar:"هريس الفواكه", en:"Essenza · Fruit ’n’ Mix Purée · 1.3 kg",
   nku:"پیورێی میوەی چڕ بۆ سمووزی، فرێش و خواردنەوەی سارد. بوتڵی دەستگرتنی ئاسان.", nar:"هريس فواكه مركّز للسموذي والمشروبات المنعشة والباردة، بعبوة سهلة الإمساك."},
  {id:"sauces", ku:"سۆس", ar:"الصوصات", en:"Essenza · Sauces",
   nku:"سۆسی چڕ بۆ مۆکا، فرێپێ، دیزاینی کوپ و شیرینی.", nar:"صوص مركّز للموكا والفرابيه وتزيين الأكواب والحلويات."},
  {id:"cremoso", ku:"پاودەری کرێمۆسۆ", ar:"مسحوق كريموسو", en:"Essenza · Cremoso Powdered Mix",
   nku:"بنەمای پاودەر بۆ خواردنەوەی سارد و گەرم — فرێپێ، شەیک و سمووزی.", nar:"قاعدة مسحوق للمشروبات الباردة والساخنة — فرابيه وميلك شيك وسموذي."},
  {id:"choco", ku:"چوکلێتی خواردنەوە", ar:"الشوكولاتة الساخنة", en:"Essenza · Choco ’n’ Mix",
   nku:"پاودەری چوکلێتی گەرم بۆ کافێ و ماڵ.", nar:"مسحوق شوكولاتة ساخنة للمقاهي والمنازل."}
];
const CO="coffee",F="flair",S="syrups",P="purees",SA="sauces",C="cremoso",CH="choco";
// [img, cat, english, kurdish, arabic, price, size, taste ku, taste ar]
const RAW = [
// coffee: [img, cat, english, kurdish, arabic, price, size, taste ku, taste ar, [arabica%, robusta%]]
 ["c1",CO,"Qualità Espresso","Qualità Espresso","Qualità Espresso",29500,"K1","کرێمای چڕ و ترشێتیی زۆر کەم.","كريما كثيفة وحموضة شبه معدومة.",[40,60]],
 ["c4",CO,"Il Mingardi S Premium","Il Mingardi S Premium","Il Mingardi S Premium",31500,"K1","کرێمی، بە بۆنی میوەی وشک و کاکاو.","كريمي بنفحات الفواكه المجففة والكاكاو.",[33,67]],
 ["c3",CO,"Qualità Extra Bar","Qualità Extra Bar","Qualità Extra Bar",35500,"K1","هاوسەنگ و پڕ، بە بۆنێکی میوەیی.","متوازن وغني برائحة فاكهية.",[80,20]],
 ["c5",CO,"Qualità Extra Bar (Vending)","Qualità Extra Bar (Vending)","Qualità Extra Bar (Vending)",14000,"K500","تامێکی شیرین؛ بۆ ئامێری فرۆشتنی ئۆتۆماتیکی دروستکراوە.","مذاق حلو؛ صُمّمت لآلات البيع الذاتي.",[5,95]],
 ["c9",CO,"Qualità Blu","Qualità Blu","Qualità Blu",33500,"K1","نەرم و شیرین، بە تامێکی چوکلێتی.","مذاق ناعم وحلو بلمسة من الشوكولاتة.",[60,40]],
 ["cb",CO,"Qualità Blu Capsules","Qualità Blu Capsules","Qualità Blu Capsules",9500,"DG16","نەرم و شیرین، بە تامێکی چوکلێتی.","مذاق ناعم وحلو بلمسة من الشوكولاتة.",[60,40]],
 ["c7",CO,"Qualità 1995 Blend","Qualità 1995 Blend","Qualità 1995 Blend",7000,"G250","مەخمەڵی و ناسک، بە دوای تامێکی بۆنخۆش.","مذاق مخملي ورقيق بنهاية عطرية.",[100,0]],
 ["c8",CO,"Il Mingardi S","Il Mingardi S","Il Mingardi S",8000,"NS10"],
 ["c6",CO,"Qualità Extra Bar ORO","Qualità Extra Bar ORO","Qualità Extra Bar ORO",6000,"G250"],
 [0,S,"Biscuit","بسکیت","بسكويت",19000,"L1"],[1,S,"Blackberry","بلاکبێری","بلاك بيري",19000,"L1"],[2,S,"Blue Blueberry","بلوبێری شین","بلوبيري أزرق",19000,"L1"],[3,S,"Blue Curaçao","بلو کوراساو","بلو كوراساو",19000,"L1"],[4,S,"Blueberry","بلوبێری","بلوبيري",19000,"L1"],[5,S,"Bubblegum","بەبڵگەم","علكة",19000,"L1"],[6,S,"Caramel","کەرامێل","كراميل",19000,"L1"],[7,S,"Cardamom","هێل","هيل",19000,"L1"],[8,S,"Chocolate","چوکلێت","شوكولاتة",19000,"L1"],
 [9,S,"Cinnamon","دارچین","قرفة",19000,"L1"],[10,S,"Coconut","گوێزی هیندی","جوز الهند",19000,"L1"],[11,S,"Cucumber","خەیار","خيار",19000,"L1"],[12,S,"Dragon Fruit","دراگۆن فروت","فاكهة التنين",19000,"L1"],[13,S,"Espresso","ئێسپرێسۆ","إسبريسو",19000,"L1"],[14,S,"Falernum","فالێرنەم","فاليرنوم",19000,"L1"],[15,S,"Garden Mint","پونگ","نعناع",19000,"L1"],[16,S,"Grapefruit","گرێپفروت","جريب فروت",19000,"L1"],[17,S,"Green Apple","سێوی سەوز","تفاح أخضر",19000,"L1"],[18,S,"Grenadine","گرێنادین","غرينادين",19000,"L1"],[19,S,"Hazelnut","بندق","بندق",19000,"L1"],[20,S,"Hibiscus","هیبسکەس","كركديه",19000,"L1"],
 [21,S,"Kiwi","کیوی","كيوي",19000,"L1"],[22,S,"Lavender","لاڤەندەر","لافندر",19000,"L1"],[23,S,"Lemon","لیمۆ","ليمون",19000,"L1"],[24,S,"Lime","لایم","لايم",19000,"L1"],[25,S,"Mango","مانگۆ","مانجو",19000,"L1"],[26,S,"Mastic","مەستەکی","مستكة",19000,"L1"],[27,S,"Mixed Berries","بێری تێکەڵ","توت مشكّل",19000,"L1"],[28,S,"Mojito","مۆهیتۆ","موهيتو",19000,"L1"],[29,S,"Passion Fruit","پاشن فروت","باشن فروت",19000,"L1"],[30,S,"Peach","قۆخ","خوخ",19000,"L1"],[31,S,"Peppermint","پێپەرمینت","نعناع فلفلي",19000,"L1"],[32,S,"Pineapple","ئەناناس","أناناس",19000,"L1"],
 [33,S,"Pomegranate","هەنار","رمان",19000,"L1"],[34,S,"Raspberry","ڕاسبێری","راسبيري",19000,"L1"],[35,S,"Rose","گوڵ","ورد",19000,"L1"],[36,S,"Salted Caramel","کەرامێلی سوێر","كراميل مملّح",19000,"L1"],[37,S,"Spices","بەهارات","بهارات",19000,"L1"],[38,S,"Strawberry","شلیک","فراولة",19000,"L1"],[39,S,"Toffee","تۆفی","توفي",19000,"L1"],[40,S,"Vanilla","ڤانێلا","فانيلا",19000,"L1"],[41,S,"Watermelon","شووتی","بطيخ",19000,"L1"],[42,S,"Almond","بادەم","لوز",19000,"L1"],[43,S,"Apple","سێو","تفاح",19000,"L1"],[44,S,"Banana","مۆز","موز",19000,"L1"],
 ["f1",F,"Flair Vanilla","ڤانێلا","فانيلا",16500,"L1"],["f2",F,"Flair Mojito","مۆهیتۆ","موهيتو",16500,"L1"],["f3",F,"Flair Caramel","کەرامێل","كراميل",16500,"L1"],
 [45,P,"Cherry","گێلاس","كرز",22000,"P13"],[46,P,"Coconut","گوێزی هیندی","جوز الهند",22000,"P13"],[47,P,"Dragon Fruit","دراگۆن فروت","فاكهة التنين",22000,"P13"],[48,P,"Forest Fruits","میوەی دارستان","فواكه الغابة",22000,"P13"],[49,P,"Green Apple","سێوی سەوز","تفاح أخضر",22000,"P13"],[50,P,"Kiwi","کیوی","كيوي",22000,"P13"],[51,P,"Lemon","لیمۆ","ليمون",22000,"P13"],[52,P,"Lime","لایم","لايم",22000,"P13"],[53,P,"Mandarin","لاڵەنگی","يوسفي",22000,"P13"],
 [54,P,"Mango","مانگۆ","مانجو",22000,"P13"],[55,P,"Melon","کاڵەک","شمام",22000,"P13"],[56,P,"Passion Fruit","پاشن فروت","باشن فروت",22000,"P13"],[57,P,"Peach","قۆخ","خوخ",22000,"P13"],[58,P,"Pineapple","ئەناناس","أناناس",22000,"P13"],[59,P,"Pomegranate","هەنار","رمان",22000,"P13"],[60,P,"Raspberry","ڕاسبێری","راسبيري",22000,"P13"],[61,P,"Strawberry","شلیک","فراولة",22000,"P13"],[62,P,"Watermelon","شووتی","بطيخ",22000,"P13"],[63,P,"Banana","مۆز","موز",22000,"P13"],[64,P,"Blackberry","بلاکبێری","بلاك بيري",22000,"P13"],[65,P,"Blueberry","بلوبێری","بلوبيري",22000,"P13"],
 [66,C,"Cremoso Smoothie Base","بنەمای سمووزی","قاعدة سموذي",50000],[67,C,"Cremoso Vanilla Base","بنەمای ڤانێلا","قاعدة فانيلا",50000],[68,C,"Cremoso Chocolate Base","بنەمای چوکلێت","قاعدة شوكولاتة",50000],[69,C,"Cremoso Non-Dairy Base","بنەمای بێ شیر","قاعدة خالية من الألبان",50000],
 [70,SA,"Caramel Sauce","سۆسی کەرامێل","صوص كراميل",33000],[71,SA,"Chocolate Sauce","سۆسی چوکلێت","صوص شوكولاتة",33000],[72,SA,"White Chocolate Sauce","سۆسی چوکلێتی سپی","صوص شوكولاتة بيضاء",33000],
 [73,CH,"Chocolate Milk Essenza","ئێسێنزا","إيسنزا",24000,"L","چڕ و کرێمی","غني وكريمي"],[74,CH,"Chocolate Milk Supreme","سوپرێم","سوبريم",24000,"L","تامی بەهێز","مذاق مكثّف"],[75,CH,"Chocolate Premium Milk","پرێمیەم","بريميوم",24000,"L","تامی تەواو","مذاق كامل"],[76,CH,"Chocolate Milk Classica","کلاسیکا","كلاسيكا",24000,"L","نەرم و لووس","ناعم وحريري"],[77,CH,"Chocolate Milk Classica","کلاسیکا — کیسە","كلاسيكا — كيس",23000,"B","نەرم و لووس","ناعم وحريري"],
 [78,CH,"Chocolate Leela","لیلا","ليلا",13000,"S","شلیک و کرێم","فراولة وكريمة"],[79,CH,"Chocolate with Hazelnut","چوکلێت و بندق","شوكولاتة بالبندق",13000,"S","بندق","بندق"],[80,CH,"Chocolate Buonito","بوونیتۆ","بوونيتو",13000,"S","وەیفەر، کرێم و بندق","ويفر وكريمة وبندق"],[81,CH,"Chios Mastic Chocolate","چوکلێت و مەستەکی","شوكولاتة بالمستكة",13000,"S","مەستەکیی خیۆس","مستكة خيوس"],
 [82,CH,"Kytherian Salt Caramel","چوکلێت و کەرامێلی سوێر","شوكولاتة بالكراميل المملّح",13000,"S","کەرامێل بە کەمێک خوێ","كراميل بلمسة ملح"]
];

const cat = id => CATS.find(c=>c.id===id);
const fmt = n => n.toLocaleString("en-US");
const $ = s => document.querySelector(s);
const PRODUCTS = RAW.map(([img,c,en,ku,ar,price,size,dku,dar,mix],i)=>({id:"p"+img,img:`img/${String(img).padStart(2,"0")}.webp`,cat:c,en,ku,ar,price,size,dku,dar,mix,order:i}));
const isLatin = s => /^[A-Za-z]/.test(s);
const fullName = (p,l) => p.en===p[l] ? p.en : `${p.en} — ${p[l]}`;
const byId = Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));

const norm = s => (s||"").toLowerCase()
  .replace(/[ً-ْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ؤ/g,"و").replace(/[ئء]/g,"")
  .replace(/[يى]/g,"ی").replace(/ك/g,"ک").replace(/ة/g,"ه").replace(/[ۆو]/g,"و").replace(/[ێې]/g,"ی").replace(/ڕ/g,"ر").replace(/ڵ/g,"ل").replace(/ڤ/g,"ف").replace(/[ەه]/g,"ه")
  .replace(/[’'\-\s·.,—]/g,"").replace(/[çà]/g,m=>({ç:"c",à:"a"}[m]));
PRODUCTS.forEach(p=>{const c=cat(p.cat);p.hay=norm([p.en,p.ku,p.ar,c.ku,c.ar,c.en,p.dku,p.dar].join("|"))});

const waLink = text => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;
const IC = {
  wa:'<svg class="i" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3Z"/></svg>',
  plus:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>'
};

const store = {get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}}, set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
