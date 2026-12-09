const copy = {
 tr:{garden:'Bahçe',work:'Projeler',field:'İNTERAKTİF PORTFOLYO',title:'Veri',subtitle:'bahçem.',intro:'Ben Ezgi. Veriyle neler yaptığımı keşfetmek için bahçemden bir çiçek seç.',selection:'BAHÇEDEN SEÇKİLER',selected:'Seçili projeler',count:'03 proje',back:'Bahçeye dön ↑',pause:'Hareketi durdur',play:'Hareketi başlat',close:'Kapat',profile:'GitHub profilim',repo:'GitHub’da incele',about:'Hakkımda',nav:'Menü'},
 en:{garden:'Garden',work:'Projects',field:'INTERACTIVE PORTFOLIO',title:'My data',subtitle:'garden.',intro:'I’m Ezgi. Pick a flower from my garden to explore the work I do with data.',selection:'FROM THE GARDEN',selected:'Selected projects',count:'03 projects',back:'Back to the garden ↑',pause:'Pause motion',play:'Start motion',close:'Close',profile:'My GitHub profile',repo:'View on GitHub',about:'About me',nav:'Navigation'}
};
const projects=[
 {flower:'cosmos',tags:['Python','SQL','Machine Learning','RAG','Multi-Agent AI','REST APIs','FastAPI','Azure Blob Storage','Snowflake','Databricks','Apache Spark','Airflow','dbt','Streamlit','Tableau','SAP'],links:{linkedin:'https://www.linkedin.com/in/ezgi-kemer-40431a15b',profile:'https://github.com/ezgikemerr'},
 tr:{label:'Hakkımda',title:'Ezgi Kemer Alp',type:'HAKKIMDA',intro:'İstanbul’da jeofizik mühendisliği okudum. Enerji ve telekomünikasyon sektörlerinde satış, finans ve pazarlama ekiplerinde veri analizi görevleri üstlendim. Şu anda University of Technology Sydney’de Data Science and Innovation yüksek lisansı yapıyorum.',blocks:[['Eğitim','University of Technology Sydney · Master of Data Science and Innovation, 2025–devam','Yıldız Teknik Üniversitesi · İşletme yüksek lisansı (MBA), 2013–2014','İstanbul Üniversitesi · Jeofizik Mühendisliği, 2009–2013'],['Deneyim','Türk Telekom · Pazarlama Veri Planlama ve Raporlama Analiz Uzmanı, 2019–2025','İpragaz · Kredi Risk Analizi Uzman Yardımcısı, 2018–2019','Türkiye Petrolleri · Satış Analiz ve Raporlama Uzman Yardımcısı, 2017–2018']]},
 en:{label:'About me',title:'Ezgi Kemer Alp',type:'ABOUT ME',intro:'I studied engineering in Istanbul and worked in data analytics across sales, finance, and marketing teams in the energy and telecommunications sectors. I’m now pursuing a master’s degree in Data Science and Innovation at the University of Technology Sydney.',blocks:[['Education','University of Technology Sydney · Master of Data Science and Innovation, 2025–present','Yıldız Technical University · Master of Business Administration, 2013–2014','Istanbul University · Geophysical Engineering, 2009–2013'],['Experience','Türk Telekom · Marketing Data Planning and Reporting Analysis Specialist, 2019–2025','İpragaz · Credit Risk Analysis Assistant Specialist, 2018–2019','Türkiye Petrolleri · Sales Analysis and Reporting Assistant Specialist, 2017–2018']]}},
];
const flowers = ['cosmos','daisy','calendula','anemone'];
function project(title, type, trType, flower, tr, en, technologies, links = {}) {
 const localized = (description, blocks, category) => ({label:title,title,type:category,intro:description,blocks});
 return {flower,tags:technologies,links,tr:localized(...tr,trType),en:localized(...en,type)};
}
const github='https://github.com/ezgikemerr/';
projects.push(
 project('DebateCheck','Generative AI · RAG · Team Project','Üretken Yapay Zekâ · RAG · Ekip Projesi','daisy',
 ['Sağlık iddialarını PubMed kanıtlarıyla tartışan ve gerekçeli bir değerlendirme sunan çok ajanlı yapay zekâ uygulaması.',[
 ['Projede neler yapıldı?','RAG ile PubMed’den ilgili yayın özetleri ve kanıt pasajları getirildi. Gemini kullanan PRO ve CON ajanları, LangGraph ile yönetilen iki turda kaynaklara dayanarak tartıştı. Groq üzerinden çalışan hakem, argümanları ve çalışma kalitesini değerlendirerek gerekçeli bir karar sundu.'],
 ['Frontend · Streamlit','İddia girişi, işlem ilerlemesi, kaynaklı tartışma ve sonuç ekranı.'],['Backend / API · FastAPI','Kanıt getirme, tartışma ve hakem akışını çalıştırır. /verify/stream ilerlemeyi arayüze iletir. Streamlit ile aynı Docker tabanlı Render servisinde çalışır.'],['Ödül','UTS Applied NLP Showcase · People’s Choice Award.']]],
 ['A multi-agent AI application that evaluates health claims using evidence retrieved from PubMed.',[
 ['How it works','RAG retrieves relevant PubMed abstracts and evidence passages. Gemini-powered PRO and CON agents debate the evidence over two rounds orchestrated by LangGraph. A judge running on Groq weighs the arguments and study quality to return a reasoned verdict.'],
 ['Frontend · Streamlit','Claim entry, live progress, cited arguments and verdict.'],['Backend / API · FastAPI','Runs retrieval, debate and judging. The /verify/stream endpoint reports progress. FastAPI and Streamlit run together in a Docker-based Render service.'],['Award','UTS Applied NLP Showcase · People’s Choice Award.']]],
 ['RAG','LangGraph','PubMed','Gemini','Groq','FastAPI','Streamlit','Docker','Render'],{repo:'https://github.com/ParisaKalaki/debatecheck'}),
 project('Breast Cancer ML','Machine Learning · Web App','Makine Öğrenmesi · Web Uygulaması','cosmos',
 ['Hücre çekirdeği ölçümleriyle iyi ve kötü huylu meme tümörü örneklerini sınıflandıran eğitim amaçlı uygulama.',[
 ['Projede neler yapıldı?','Random Forest ve XGBoost karşılaştırıldı. Seçilen XGBoost modeli REST API’ye entegre edildi. Ölçümler elle girilebilir veya CSV ve Excel ile toplu tahmin alınabilir.'],['Frontend · Streamlit','Streamlit Community Cloud üzerinde veri girişi, dosya yükleme ve indirilebilir sonuçlar.'],['Backend / API · FastAPI','Render üzerinde girdi doğrulama ve tekli veya toplu tahmin.']]],
 ['An educational web app for classifying breast tumour samples from cell-nucleus measurements.',[
 ['How it works','Random Forest and XGBoost were compared. The selected XGBoost model was served through a REST API. Users can enter measurements manually or upload CSV and Excel files for batch predictions.'],['Frontend · Streamlit','Input forms, file uploads and downloadable results on Streamlit Community Cloud.'],['Backend / API · FastAPI','Input validation and single or batch predictions on Render.']]],
 ['Python','XGBoost','Optuna','FastAPI','Streamlit','Render'],{repo:github+'breast-cancer-prediction'}),
 project('YouTube Trend Analytics','Big Data Engineering','Big Data Engineering','calendula',
 ['On ülkenin YouTube trend verileriyle popüler içeriklerin pazara göre nasıl değiştiğini inceleyen analiz.',[['Projede neler yapıldı?','Günlük video kayıtları ve kategori dosyaları Azure Blob Storage’a yüklendi. Veriler Snowflake’te birleştirilip temizlendi. Ülkeler, kanallar ve içerik kategorileri SQL ile karşılaştırıldı.']]],
 ['An analysis of how trending YouTube content varies across ten markets.',[['What was built','Daily video records and category files were stored in Azure Blob Storage, joined and cleaned in Snowflake, then analysed with SQL to compare countries, channels and categories.']]],
 ['Azure Blob Storage','Snowflake','SQL'],{repo:github+'youtube-trending-data-analytics'}),
 project('NYC Taxi','Big Data Engineering','Big Data Engineering','daisy',
 ['New York taksi yolculuklarında talep, rota ve ödeme örüntüleri üzerine büyük veri analizi.',[['Projede neler yapıldı?','Yaklaşık bir milyar sarı ve yeşil taksi kaydı temizlenip bölge verileriyle birleştirildi. Yoğun saatler, rotalar ve bahşişler analiz edildi. Toplam yolculuk ödemesi için Linear Regression ve Random Forest modelleri karşılaştırıldı.']]],
 ['Large-scale analysis of demand, routes and payments in New York taxi trips.',[['What was built','Nearly one billion Yellow and Green Taxi records were cleaned and joined with zone data. The analysis covered peak hours, routes and tips, and compared Linear Regression with Random Forest for predicting trip payments.']]],
 ['Databricks','Apache Spark','Spark SQL','PySpark MLlib'],{repo:github+'nyc-taxi-big-data-analytics'}),
 project('Sydney Airbnb ELT','Big Data Engineering','Big Data Engineering','anemone',
 ['Airbnb ilanlarını nüfus sayımı ve bölge verileriyle birleştiren Sydney veri ambarı.',[['Projede neler yapıldı?','Airflow aylık verileri PostgreSQL’e yükledi. dbt ile veri ambarı ve analiz tabloları oluşturuldu, ilanlar ve ev sahiplerindeki değişimler zaman içinde izlendi. Bölgeler ilan profili ve tahmini gelire göre karşılaştırıldı.']]],
 ['A Sydney data warehouse linking Airbnb listings with census and geographic data.',[['What was built','Airflow loaded monthly files into PostgreSQL. dbt built analytical models and tracked changes to listings and hosts over time. The resulting warehouse supported comparisons of listing profiles and estimated revenue by area.']]],
 ['Airflow','Google Cloud Composer','Cloud Storage','PostgreSQL','dbt Cloud','SQL'],{repo:github+'sydney-airbnb-elt-pipeline'}),
 project('Climate Vulnerability Atlas','Data Visualisation','Veri Görselleştirme','anemone',
 ['Ülkelerin iklim afetlerine maruz kalma düzeyini ve CO₂ emisyonlarını karşılaştıran etkileşimli panel.',[['Projede neler yapıldı?','EM-DAT, Our World in Data ve Dünya Bankası verileri ülke ve yıl düzeyinde birleştirildi. Afet haritası, zaman grafiği ve ülke karşılaştırmaları geliştirildi.'],['Frontend · Streamlit','Plotly grafikleri, ülke seçimi ve Tuvalu, ABD ve Çin için etkileşimli açıklamalar.']]],
 ['An interactive dashboard comparing climate disaster exposure and CO₂ emissions across countries.',[['What was built','Disaster records, emissions and population data from EM-DAT, Our World in Data and the World Bank were combined by country and year. The dashboard includes a map, trends and country comparisons.'],['Frontend · Streamlit','Interactive Plotly charts, country selection and annotations for Tuvalu, the US and China.']]],
 ['Streamlit','Plotly','Python','Pandas','NumPy'],{repo:'https://github.com/yaseruddinmohammed1-cmd/dvn-climate-disaster-vulnerability'}),
 project('Weather Intelligence API','Machine Learning · Prediction API','Makine Öğrenmesi · Tahmin API’si','daisy',
 ['Sydney için bir, iki ve üç gün sonraki hava konforu ile yedi gün sonraki hava riski tahmini.',[['Projede neler yapıldı?','Saatlik Open-Meteo verileri günlük düzeye getirildi ve iki tahmin görevi için Random Forest modelleri eğitildi.'],['Comfort Climate Index (CCI) Tahmini','Bir, iki ve üç gün sonraki hava konfor endeksi değerlerini tahmin eden bir regresyon görevi.'],['Weather Hazard Classification (WHC)','Tam yedi gün sonraki hava riski kategorisini tahmin eden çok sınıflı bir sınıflandırma görevi.'],['Backend / API · FastAPI','Docker ile paketlenen servis, hava verisini Open-Meteo’dan alıp model girdilerine dönüştürür. CCI ve WHC tahminlerini ayrı API uçlarından sunar.']]],
 ['Sydney weather forecasts for comfort one to three days ahead and hazard risk seven days ahead.',[['What was built','Hourly Open-Meteo data was aggregated to daily observations and used to train Random Forest models for two prediction tasks.'],['Comfort Climate Index (CCI) Forecasting','A regression task that predicts CCI values for Day 1, Day 2, and Day 3.'],['Weather Hazard Classification (WHC)','A multiclass classification task that predicts the weather hazard risk category exactly seven days ahead.'],['Backend / API · FastAPI','The Dockerised service fetches Open-Meteo data, prepares model inputs and serves CCI and WHC through separate endpoints.']]],
 ['Open-Meteo','Python','scikit-learn','FastAPI','Docker'],{repoApi:github+'36120-26SP-AT2-25510658-api',experiments:github+'36120-26SP-AT2-25510658-experiments'}),
 project('Formula 1 · Melbourne GP','Machine Learning · Sports Analytics','Makine Öğrenmesi · Spor Analitiği','calendula',
 ['Yarış öncesi verilerle Melbourne Grand Prix bitiriş sıralamasını tahmin eden model.',[['Projede neler yapıldı?','Jolpica F1 API’den Albert Park’ın 29 yarışına ait sonuçlar alındı. Başlangıç sırası ve sürücü ile takım geçmişi gibi yarış öncesi özelliklerle bir XGBoost modeli eğitildi. Optuna ile ayarlanan model daha yeni yarışlar üzerinde değerlendirildi.']]],
 ['A model that predicts Melbourne Grand Prix finishing positions using pre-race information.',[['What was built','Results from 29 Albert Park races were collected via the Jolpica F1 API. XGBoost used grid positions and historical driver and team performance, with Optuna tuning and evaluation on later races.']]],
 ['Jolpica F1 API','Python','XGBoost','Optuna'],{repo:github+'F1_Formula_Melbourne_Prediction'}),
 project('NBA Career Prediction','Machine Learning · Sports Analytics','Makine Öğrenmesi · Spor Analitiği','cosmos',
 ['Kolej oyuncularının NBA’de en az üç sezon oynayıp oynamayacağını tahmin eden sınıflandırma çalışması.',[['Projede neler yapıldı?','Kolej basketbolu istatistiklerinden şut, savunma ve oyun performansı özellikleri hazırlandı. Yaş, boy ve oyuncu rolü de kullanılarak Logistic Regression ile Random Forest karşılaştırıldı.']]],
 ['A classification study predicting whether a college basketball player will play at least three NBA seasons.',[['What was built','College shooting, defensive and performance statistics were prepared alongside age, height and player role. Logistic Regression and Random Forest were compared.']]],
 ['Python','Pandas','scikit-learn']),
 project('Currency Converter','Python · API Integration','Python · API Entegrasyonu','anemone',
 ['Son yayımlanan veya geçmiş tarihli kurlarla döviz dönüşümü yapan uygulama.',[['Projede neler yapıldı?','Frankfurter API’den para birimleri ve kurlar alındı. Uygulama çevrilen tutarı, kullanılan kuru ve ters kuru gösterir.'],['Frontend · Streamlit','Para birimi, tutar ve tarih seçimi.'],['Uygulama mantığı · Python','API istekleri, kur hesapları ve sonuçların gösterime hazırlanması.']]],
 ['A currency converter using the latest published or historical exchange rates.',[['What was built','The Frankfurter API provides currencies and exchange rates. The app shows the converted amount, applied rate and inverse rate.'],['Frontend · Streamlit','Currency, amount and date selection.'],['Application logic · Python','API requests, rate calculations and result formatting.']]],
 ['Python','Streamlit','Frankfurter API'],{repo:github+'currency-converter'}),
 project('Northwind SQL','SQL · Business Analytics','SQL · İş Analitiği','calendula',
 ['Satış, sipariş ve kargo kayıtlarıyla şirket performansını inceleyen SQL analizi.',[['Projede neler yapıldı?','Northwind veritabanındaki ürün, sipariş, kargo ve çalışan tabloları birleştirilerek on iş sorusu yanıtlandı. Ürün fiyatları, teslimat süreleri, navlun giderleri ve çalışan profilleri incelendi.']]],
 ['SQL analysis of company performance using sales, order and shipping records.',[['What was built','Northwind product, order, shipping and employee tables were joined to answer ten business questions covering prices, delivery times, freight costs and workforce profiles.']]],
 ['SQL','Northwind'],{repo:github+'analysing-company-performance-with-sql'})
);
projects.push(
 project('Vehicle Resale Price Prediction','Machine Learning · Regression','Makine Öğrenmesi · Regresyon','daisy',
 ['Avustralya’da ikinci el araçların yeniden satış fiyatını araç özelliklerinden tahmin eden regresyon çalışması.',[
 ['Projede neler yapıldı?','Araç yaşı, kilometre ve motor bilgileri model girdilerine dönüştürüldü. Kişisel tanımlayıcılar veri hazırlığında çıkarıldı. Linear Regression, ElasticNet ve K-Nearest Neighbors aynı başlangıç modeliyle karşılaştırıldı. ElasticNet test setinde en düşük RMSE’yi elde etti.']]],
 ['A regression study estimating used vehicle resale prices in Australia from vehicle characteristics.',[
 ['What was built','Age, mileage and engine details were converted into model inputs, with personal identifiers excluded. Linear Regression, ElasticNet and K-Nearest Neighbors were evaluated against a common baseline. ElasticNet gave the lowest test RMSE.']]],
 ['Python','Pandas','scikit-learn','ElasticNet','Google Colab'],{repo:github+'machine-learning-vehicle-price-prediction'}),
 project('Vitamin Deficiency Classification','Machine Learning · Multiclass Classification','Makine Öğrenmesi · Çok Sınıflı Sınıflandırma','anemone',
 ['Klinik ölçümleri, besin alımını ve belirtileri kullanarak vitamin eksikliğiyle ilişkili durumları sınıflandıran akademik çalışma.',[
 ['Projede neler yapıldı?','Kişisel tanımlayıcılar çıkarıldı ve klinik ölçümlerle beslenme verilerinden model girdileri oluşturuldu. Dengesiz beş sınıf üzerinde K-Nearest Neighbors, Decision Tree, Random Forest ve Gradient Boosting karşılaştırıldı. Gradient Boosting testte en yüksek ağırlıklı F1 skorunu elde etti.']]],
 ['An academic study classifying vitamin deficiency-related conditions using clinical measurements, nutrient intake and symptoms.',[
 ['What was built','Personal identifiers were removed and clinical and nutrition features were prepared for modelling. K-Nearest Neighbors, Decision Tree, Random Forest and Gradient Boosting were compared across five imbalanced classes. Gradient Boosting achieved the highest weighted test F1.']]],
 ['Python','Pandas','scikit-learn','Gradient Boosting','Google Colab'],{repo:github+'machine-learning-vitamin-deficiency-classification'}),
 project('Cryptocurrency Financial Intelligence Platform','Machine Learning · Team Project','Makine Öğrenmesi · Ekip Projesi','calendula',
 ['Sekiz kripto varlığın yedi gün sonraki piyasa koşullarını modelleyen ekip projesi.',[
 ['Ekip olarak neler yapıldı?','CoinMarketCap geçmiş verileriyle dört tahmin görevi geliştirildi: varlık performansı, piyasa riski, trend kategorisi ve işlem fırsatı derecesi. Ekip, XGBoost ve LightGBM ile regresyon ve çok sınıflı sınıflandırma modelleri geliştirdi. Optuna ile parametreler ayarlandı ve modeller ayrı servisler üzerinden ortak arayüze bağlandı.'],
 ['Benim katkım · Trend Category','Beş ve yirmi günlük hareketli ortalamalar ile yirmi günlük getiriyi kullanarak yedi gün sonraki trend kategorisini tahmin eden XGBoost sınıflandırma modelini geliştirdim.'],
 ['Frontend · Streamlit','Dört tahmin görevini bir araya getiren ortak arayüz.'],
 ['Backend / API · FastAPI, Render','Modeller için ayrı tahmin servisleri. Ortak arayüz, ilgili modelin API’sinden tahminleri alır.']]],
 ['A team platform that models market conditions for eight cryptocurrencies seven days ahead.',[
 ['What the team built','Historical CoinMarketCap data supported four forecasting tasks: asset performance, market risk, trend category and trading opportunity rating. The team built XGBoost and LightGBM regression and multiclass models, tuned them with Optuna, and connected independent prediction services to a shared interface.'],
 ['My contribution · Trend Category','I developed an XGBoost classifier for the seven-day trend category using five- and twenty-day moving averages and the twenty-day return.'],
 ['Frontend · Streamlit','A shared interface bringing together the four forecasting tasks.'],
 ['Backend / API · FastAPI, Render','Independent model services expose predictions that the shared interface retrieves through their APIs.']]],
 ['CoinMarketCap','Python','XGBoost','LightGBM','Optuna','FastAPI','Streamlit','Render'])
);
const privateRepoNote={
 tr:'Proje deposu özel erişimlidir. Ayrıntılı bilgi için benimle iletişime geçebilirsiniz.',
 en:'The repository is private. Feel free to contact me for more details.'
};
projects.find(entry=>entry.en.title==='Cryptocurrency Financial Intelligence Platform').note=privateRepoNote;
projects.find(entry=>entry.en.title==='Climate Vulnerability Atlas').note={
 tr:'University of Technology Sydney’de Veri Görselleştirme ve Anlatı dersi kapsamında geliştirilen ekip projesi.',
 en:'Team project developed for Data Visualization and Narratives at the University of Technology Sydney.'
};
projects.find(entry=>entry.en.title==='NBA Career Prediction').note={
 tr:'Ekip projesi. Proje deposu özel erişimlidir. Ayrıntılı bilgi için benimle iletişime geçebilirsiniz.',
 en:'Team project. The repository is private. Feel free to contact me for more details.'
};
const chapterTitles = {
 tr:['Veri Portfolyom.','DebateCheck','Meme Tümörü Sınıflandırma','YouTube Trend Analizi','NYC Taxi','Sydney Airbnb ELT','İklim Kırılganlığı Atlası','Hava Durumu Tahmin API’si','Formula 1 · Melbourne GP','NBA Kariyer Tahmini','Döviz Dönüştürücü','Northwind SQL','İkinci El Araç Fiyat Tahmini','Vitamin Eksikliği Sınıflandırması','Kripto Piyasa Tahmin Platformu'],
 en:['My Data Portfolio.','DebateCheck','Breast Cancer ML','YouTube Trend Analytics','NYC Taxi','Sydney Airbnb ELT','Climate Vulnerability Atlas','Weather Intelligence API','Formula 1 · Melbourne GP','NBA Career Prediction','Currency Converter','Northwind SQL','Vehicle Resale Price Prediction','Vitamin Deficiency Classification','Cryptocurrency Financial Intelligence Platform']
};
for(const language of ['tr','en']){
 projects.forEach((entry,index)=>{
  if(index)entry[language].label=entry[language].title=chapterTitles[language][index]
 })
}
const petalShifts=[0,0,12,0,38,0,23,83,0,-20,36,-32,26,-18,20];
projects.forEach((entry,index)=>{entry.petalShift=petalShifts[index]});
const firstProjects=['DebateCheck','Cryptocurrency Financial Intelligence Platform','Vehicle Resale Price Prediction','Vitamin Deficiency Classification','Weather Intelligence API'];
const remainingProjects=projects.splice(1);
for(const title of firstProjects){
 const index=remainingProjects.findIndex(entry=>entry.en.title===title);
 projects.push(...remainingProjects.splice(index,1));
}
projects.push(...remainingProjects);
const $=s=>document.querySelector(s);
let lang='en',active=0,motion=!matchMedia('(prefers-reduced-motion: reduce)').matches;
try {lang=localStorage.getItem('garden-lang')==='tr'?'tr':'en';const pref=localStorage.getItem('garden-motion');if(pref!==null)motion=pref==='on'}catch{}
function save(key,value){try{localStorage.setItem(key,value)}catch{}}
const specimens=$('#specimens'),list=$('#project-list'),dialog=$('#detail');
function createGarden(){
 for(const [i,p] of projects.entries()){
  const button=document.createElement('button');button.type='button';button.className='specimen';button.dataset.index=i;
  button.innerHTML='<span class="flower"><img alt="" src="assets/'+p.flower+'.webp"><canvas aria-hidden="true"></canvas></span><span class="label"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span class="label-text"></span><span class="go" aria-hidden="true">↗</span></span>';
  button.style.setProperty('--petal-shift',p.petalShift+'deg');
  button.onclick=()=>openProject(i);specimens.append(button);
  if(i){const row=document.createElement('button');row.type='button';row.className='project';row.innerHTML='<span class="idx">'+String(i).padStart(2,'0')+'</span><img alt="" src="assets/'+p.flower+'.webp"><span class="ptitle"></span><span class="discipline"></span><span class="arrow" aria-hidden="true">↗</span>';row.onclick=()=>openProject(i);list.append(row)}
 }

}
function renderDetail(){
 const p=projects[active],d=p[lang];
 const labels={repo:'GitHub',repoApi:'GitHub · API',experiments:'GitHub · Experiments',linkedin:'LinkedIn',profile:lang==='tr'?'GitHub Profilim':'GitHub Profile'};
 const links=Object.entries(p.links||{profile:p.url}).map(([key,url])=>'<a class="ext" href="'+url+'" rel="noopener" target="_blank">'+labels[key]+' ↗</a>').join('');
 const blocks=d.blocks.map(([h,...ps])=>'<section class="block"><h3>'+h+'</h3>'+ps.map(t=>'<p class="bodycopy">'+t+'</p>').join('')+'</section>').join('');
 $('#detail-content').innerHTML='<img alt="" src="assets/'+p.flower+'.webp"><p class="eyebrow">'+d.type.toLocaleUpperCase(lang)+'</p><h2 id="detail-title">'+d.title+'</h2><p class="bodycopy">'+d.intro+'</p>'+blocks+'<div class="taglist">'+p.tags.map(t=>'<span>'+t+'</span>').join('')+'</div><div class="project-links">'+links+'</div>'+(p.note?'<p class="project-note">'+p.note[lang]+'</p>':'');
}
function openProject(i){active=i;renderDetail();dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';$('#close').focus({preventScroll:true})}
dialog.addEventListener('close',()=>{document.body.style.overflow=''});dialog.onclick=e=>{if(e.target===dialog)dialog.close()};$('#close').onclick=()=>dialog.close();
function setMotion(){
 document.body.classList.toggle('moving',motion);document.body.classList.toggle('paused',!motion);document.dispatchEvent(new Event('gardenmotion'));
 $('#motion').innerHTML='<span aria-hidden="true">'+(motion?'Ⅱ':'▷')+'</span>'+(motion?copy[lang].pause:copy[lang].play);
}
function translate(){
 const t=copy[lang];t.count=(projects.length-1)+(lang==='tr'?' proje':' projects');document.documentElement.lang=lang;document.title='Ezgi Kemer Alp · '+(lang==='tr'?'Veri Portfolyom':'My Data Portfolio');
 for(const el of document.querySelectorAll('[data-t]'))el.textContent=t[el.dataset.t];
 $('#lang').textContent=lang==='tr'?'EN':'TR';$('#lang').setAttribute('aria-label',lang==='tr'?'Switch to English':'Türkçeye geç');$('nav').setAttribute('aria-label',t.nav);$('#close').setAttribute('aria-label',t.close);
 for(const [i,p] of projects.entries()){const d=p[lang];specimens.children[i].querySelector('.label-text').textContent=d.label;if(i){const row=list.children[i-1];row.querySelector('.ptitle').textContent=d.title;row.querySelector('.discipline').textContent=d.type}}
 setMotion();
 document.dispatchEvent(new Event('gardenlanguage'));
}
$('#lang').onclick=()=>{lang=lang==='tr'?'en':'tr';save('garden-lang',lang);translate()};
$('#motion').onclick=()=>{motion=!motion;save('garden-motion',motion?'on':'off');setMotion()};
createGarden();translate();
