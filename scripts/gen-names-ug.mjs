// Generates app/names-ug.json (English anatomical names -> Uyghur).
// Glossary G maps English words/phrases to Uyghur stems; POSS holds hand-written
// possessive (3rd person) forms; GEN holds hand-written genitive forms; KEYS
// overrides whole names. Unlisted words fall back to Latin->Uyghur transliteration.
// Re-run: node scripts/gen-names-ug.mjs
import {readFileSync,writeFileSync} from 'fs';
const zh=JSON.parse(readFileSync(new URL('../app/names-zh.json',import.meta.url),'utf8'));

const G={
 // structural heads
 'artery':'ئارتېرىيە','arteries':'ئارتېرىيەلەر','vein':'ۋېنا','veins':'ۋېنالار','vena':'ۋېنا',
 'branch':'تارماق','branches':'تارماقلار','tributary':'قوشۇمچە ئېقىن','ramus':'تارماق',
 'muscle':'مۇسكۇل','musculature':'مۇسكۇل توقۇلما','bone':'سۆڭەك','bony':'سۆڭەك','cartilage':'كۆمۈرچەك','cartilaginous':'كۆمۈرچەك',
 'ligament':'لىگامېنت','tendon':'پەي','tendinous':'پەي','aponeurosis':'ئاپونېۋرورز',
 'nerve':'نېرۋا','nervous':'نېرۋا','neural':'نېرۋا','plexus':'پلېكسۇس','ganglion':'نېرۋا تۈگۈن','nucleus':'يادرو','nuclear':'يادرو',
 'fascia':'پەردە','fasciae':'پەردە','membrane':'پەردە','membranous':'پەردىسىمان','retinaculum':'تۇتقۇچ باغ',
 'skin':'تېرە','epidermis':'ئۈستى تېرە','hair':'چاچ','hairs':'چاچلار','tissue':'توقۇلما','epithelium':'ئېپىتېلىي','serous':'سېرىقسۇ',
 'process':'ئۆسۈكچە','body':'گەۋدە','corpus':'گەۋدە','wall':'دىۋار','layer':'قەۋەت','cavity':'بوشلۇق','chamber':'بوشلۇق',
 'space':'ئارىلىق','region':'رايون','regions':'رايونلار','zone':'چەمبىرەك','sector':'سېكتور','subsector':'كىچىك سېكتور',
 'set':'توپلام','cluster':'گۇرۇپپا','clusters':'گۇرۇپپىلار','tree':'دەرەخ','network':'تور','organ':'ئەزا','organs':'ئەزالار',
 'system':'سىستېما','part':'قىسىم','parts':'قىسىملار','portion':'قىسىمچا','subdivision':'تارماقچا','subdivisionof':'تارماقچا',
 'division':'بۆلۈنمە','component':'تەركىبىي قىسىم','content':'مەزمۇن','compartment':'بۆلمە','segment':'بۆلەك','segmental':'بۆلەك',
 'subsegmental':'كىچىك بۆلەك','lobe':'يوپۇرماق','lobar':'يوپۇرماق','lobule':'يوپۇرماقچا','lobular':'يوپۇرماقچا',
 'side':'تەرەپ','limb':'پۇت-قول','mouth':'ئېغىز','phalanx':'بارماق سۆڭەك',
 'vertebra':'ئومۇرتقا','vertebrae':'ئومۇرتقىلار','intervertebral':'ئومۇرتقا ئارا','rib':'قوۋۇرغا','costal':'قوۋۇرغا','intercostal':'قوۋۇرغا ئارا','subcostal':'قوۋۇرغا ئاستى',
 'sternum':'كۆكرەك سۆڭەك','sternal':'كۆكرەك سۆڭەك','clavicle':'ترقۇە سۆڭەك','clavicular':'ترقۇە','scapula':'يەلكە سۆڭەك','scapulae':'يەلكە سۆڭەك',
 'humerus':'يۇقىرى بىلەك سۆڭەك','humeral':'يۇقىرى بىلەك','radius':'رادىئۇس سۆڭەك','radial':'رادىئۇس','radialis':'رادىئۇس',
 'ulna':'ئۇلنا سۆڭەك','ulnar':'ئۇلنا','ulnaris':'ئۇلنا','femur':'يوتا سۆڭەك','femoral':'يوتا','femoris':'يوتا',
 'patella':'تىز قاپاق سۆڭەك','patellar':'تىز قاپاق','tibia':'پاقالچاق سۆڭەك','tibial':'پاقالچاق','tibialis':'پاقالچاق',
 'fibula':'كىچىك پاقالچاق سۆڭەك','fibular':'كىچىك پاقالچاق','fibularis':'كىچىك پاقالچاق','calcaneus':'تاپان سۆڭەك','calcaneal':'تاپان',
 'talus':'ئوشۇق سۆڭەك','capitate':'باشچا سۆڭەك','hamate':'ھامات سۆڭەك','pisiform':'پۇرچاق سۆڭەك','scaphoid':'كېمە سۆڭەك',
 'lunate':'ھىلال سۆڭەك','triquetral':'ئۈچ بۇلۇڭلۇق سۆڭەك','trapezium':'كۆپ بۇلۇڭلۇق سۆڭەك','trapezoid':'كىچىك كۆپ بۇلۇڭلۇق سۆڭەك',
 'cuboid':'كۇبىك سۆڭەك','navicular':'كېمىچە سۆڭەك','cuneiform':'قىرلىق سۆڭەك','sesamoid':'كۈنجۈت سۆڭەك',
 'hip':'كاسا','thigh':'يوتا','leg':'پاقالچاق','knee':'تىز','genicular':'تىز','foot':'پۇت','toe':'پۇت بارماق','hand':'قول',
 'wrist':'بېغىش','carpal':'بېغىش','carpi':'بېغىش','arm':'بىلەك','forearm':'ئالدى بىلەك','antebrachial':'ئالدى بىلەك',
 'shoulder':'مۆرە','acromial':'مۆرە ئۇچ','chest':'كۆكرەك','thorax':'كۆكرەك','thoracic':'كۆكرەك','thoracis':'كۆكرەك','thoraco':'كۆكرەك',
 'abdomen':'قورساق','abdominal':'قورساق','pelvis':'داس','pelvic':'داس','back':'دۈمبە','dorsal':'دۈمبە','dorsum':'دۈمبە','lumbar':'بەل','sacral':'ساقرۇم',
 'head':'باش','neck':'بويۇن','cervical':'بويۇن','cervicis':'بويۇن','colli':'بويۇن','jaw':'جاۋاق','mandible':'ئاستىنقى جاۋاق سۆڭەك',
 'mandibular':'ئاستىنقى جاۋاق','maxilla':'يۇقىرى جاۋاق سۆڭەك','maxillary':'يۇقىرى جاۋاق','skull':'باش سۆڭەك','cranial':'باش',
 'basicranium':'باش تېگى','basicranial':'باش تېگى','neurocranium':'مېڭە قېپى سۆڭەك','viscerocranium':'يۈز سۆڭەك',
 'temporal':'چېكە','temporo':'چېكە','occipital':'ئارقا چېكە','parietal':'چېكە يان','frontal':'پېشانە','frontobasal':'پېشانە تېگى',
 'sphenoid':'كېپىنەك','ethmoid':'تورلانما','ethmoidal':'تورلانما','vomer':'تاراق سۆڭەك','zygomatic':'ياڭاق سۆڭەك',
 'lacrimal':'ياش','nasal':'بۇرۇن','nose':'بۇرۇن','concha':'قۇلۇلە','orbit':'كۆز چاناق','orbital':'كۆز چاناق','palate':'تاڭلاي',
 'palatine':'تاڭلاي','palatini':'تاڭلاي','palpebrae':'كۆز قاپاق','uvula':'ئاسما ئۇچ','uvular':'ئاسما ئۇچ','soft':'يۇمشاق',
 'lens':'كۆز گۆھەر','cornea':'مۈڭگۈز پەردە','sclera':'قاتتىق پەردە','choroid':'قان تومۇر پەردە','choroidal':'قان تومۇر پەردە',
 'retina':'تور پەردە','vitreous':'ئەينەك','iris':'كۆز رەڭ پەردە','ciliary':'كىرپىكسىمان','ciliaris':'كىرپىكسىمان',
 'canaliculus':'كىچىك نەيچە','lake':'كۆل','nasolacrimal':'بۇرۇن-ياش','eye':'كۆز','eyeball':'كۆز شار','eyelid':'كۆز قاپاق',
 'eyebrow':'قاش','ear':'قۇلاق','lip':'لەۋ','tongue':'تىل','cheek':'ياقا','gingiva':'چىش مىلىك','tooth':'چىش',
 'incisor':'كەسكۈچ چىش','canine':'يىرتىقۇچ چىش','premolar':'كىچىك ئېزەن چىش','molar':'ئېزەن چىش',
 'heart':'يۈرەك','cardiac':'يۈرەك','myocardium':'يۈرەك مۇسكۇل','myocardial':'يۈرەك مۇسكۇل','atrium':'ئالدى قېرىن','ventricle':'قېرىن','ventricular':'قېرىن','interventricular':'قېرىن ئارا',
 'valve':'كلاپان','cusp':'يوپۇرماقچا','leaflet':'يوپۇرماقچا','papillary':'توپچا','mitral':'ئىككى يوپۇرماق','tricuspid':'ئۈچ يوپۇرماق',
 'aorta':'ئائورتا','aortic':'ئائورتا','arterial':'ئارتېرىيە','venous':'ۋېنا','caval':'بوشلۇق ۋېنا','systemic':'سىستېمىلىق',
 'lung':'ئۆپكە','pulmonary':'ئۆپكە','pulmopleural':'ئۆپكە-كۆكرەك پەردە','bronchial':'كاناي','bronchus':'كاناي','bronchopulmonary':'كاناي-ئۆپكە','trachea':'كاناي','tracheobronchial':'كاناي-كاناي',
 'larynx':'كېكىردەك','laryngeal':'كېكىردەك','pharynx':'يۇتقۇچى','pharyngeal':'يۇتقۇچى','laryngopharynx':'كېكىردەك يۇتقۇچى',
 'epiglottis':'كېكىردەك ياپقۇچ','epiglottic':'كېكىردەك ياپقۇچ','cricoid':'ھالقا','crico':'ھالقا','cricothyroid':'ھالقا-قالقان',
 'arytenoid':'ئارىتېنوئىد','corniculate':'مۈڭگۈزچە','aryepiglotticus':'كېكىردەك ياپقۇچ','elasticus':'ئېلاستىك','vocal':'ئاۋاز','vocalis':'ئاۋاز','conus':'كونۇس',
 'esophagus':'قىزىلئۆڭگەچ','esophageal':'قىزىلئۆڭگەچ','oesophageal':'قىزىلئۆڭگەچ','stomach':'ئاشقازان','gastric':'ئاشقازان','gastro':'ئاشقازان',
 'gastroduodenal':'ئاشقازان-ئون ئىككى بارماق','gastrointestinal':'ئاشقازان-ئۈچەي','intestine':'ئۈچەي','duodenum':'ئون ئىككى بارماق ئۈچەي',
 'jejunum':'بوش ئۈچەي','ileum':'ئىلېئۇم','ileal':'ئىلېئۇم','ileocolic':'ئىلېئۇم-كولون','colon':'كولون','colic':'كولون','coli':'كولون',
 'sigmoid':'S شەكىللىك','rectum':'تۈز ئۈچەي','rectal':'تۈز ئۈچەي','anal':'ئانۇس','ani':'ئانۇس','cecum':'كۆر ئۈچەي','cecal':'كۆر',
 'appendix':'قۇيرۇق ئۆسۈكچە','appendicular':'قۇيرۇق ئۆسۈكچە','mesoappendix':'قۇيرۇق ئۆسۈكچە پەردە','mesentery':'مېزېنتېرى','mesenteric':'مېزېنتېرى',
 'mesocolon':'كولون مېزېنتېرى','mesocolica':'كولون مېزېنتېرى','omentalis':'ئاشقازان تور','epiploic':'ئاشقازان تور','gastroepiploic':'ئاشقازان تور',
 'liver':'جىگەر','hepatic':'جىگەر','hepatovenous':'جىگەر ۋېنا','intrahepatic':'جىگەر ئىچى','extrahepatic':'جىگەر سىرتى','hemiliver':'يېرىم جىگەر',
 'bile':'ئۆت','biliary':'ئۆت','gallbladder':'ئۆت خالتا','cystic':'ئۆت','pancreas':'ئاشقازان ئاستى بەز','pancreatic':'ئاشقازان ئاستى بەز',
 'pancreaticoduodenal':'ئاشقازان-ئون ئىككى بارماق','pancreaticobiliary':'ئاشقازان-ئۆت','spleen':'تال','splenic':'تال',
 'kidney':'بۆرەك','renal':'بۆرەك','suprarenal':'بۆرەك ئۈستى','adrenal':'بۆرەك ئۈستى','ureter':'سۈيدۈك نەيچە','ureteric':'سۈيدۈك نەيچە',
 'urinary':'سۈيدۈك','bladder':'دوۋساق','urethra':'سۈيدۈك يول','prostate':'مەزى بەز','penis':'زەكەر','glans':'زەكەر باش',
 'cavernosum':'كاۋاك','spongiosum':'كاۋاك','testis':'ئۇرۇقدان','testicular':'ئۇرۇقدان','epididymis':'ئۇرۇقدان قوشۇمچە',
 'deferent':'ئۇرۇق ئۆتكۈزگۈچ','seminal':'ئۇرۇق','vesicle':'كىچىك خالتا','cord':'تالا',
 'diaphragm':'دىئافراگما','phrenic':'دىئافراگما','musculophrenic':'مۇسكۇل-دىئافراگما','peritoneum':'قورساق پەردە','peritoneal':'قورساق پەردە',
 'carotid':'يوتاق','jugular':'يوتاق','subclavian':'ترقۇە ئاستى','axillary':'قولتۇق','brachial':'بىلەك','brachii':'بىلەك','brachialis':'بىلەك',
 'brachium':'بىلەك','brachioradialis':'بىلەك-رادىئۇس','brachiocephalic':'بىلەك-باش','cubital':'جەينەك','princeps':'باش','cephalic':'باش',
 'basilic':'ئاساس','median':'ئوتتۇرا','interosseous':'سۆڭەك ئارا','interossei':'سۆڭەك ئارا','iliac':'كاسا','iliacus':'كاسا','iliolumbar':'كاسا-بەل',
 'popliteal':'تىز ئارقا','popliteus':'تىز ئارقا','plantar':'تاپان','plantaris':'تاپان','saphenous':'يوشۇرۇن','pudendal':'جىنسىي','genital':'جىنسىي',
 'celiac':'قورساق بوشلۇق','coeliac':'قورساق بوشلۇق','epigastric':'ئۈستۈن قورساق','circumflex':'ئايلانما','coronary':'تاج','portal':'ئىشىك',
 'lingular':'تىلچە','apical':'چوققا','apicoposterior':'چوققا-ئارقا','basal':'تېگى','laterobasal':'يان تېگى','mediobasal':'ئوتتۇرا تېگى',
 'precentral':'ئالدى مەركەز','postcentral':'ئارقا مەركەز','central':'مەركەز','cerebral':'مېڭە','cerebellar':'مېڭىچە','cerebellum':'مېڭىچە','cerebelli':'مېڭىچە',
 'vermian':'مېڭىچە قۇرت','thalamoperforating':'تالامۇس تېشىش','thalamogeniculate':'تالامۇس-تىزسىمان','callosum':'كاللەم تەن',
 'pericallosal':'كاللەم تەن ئەتراپى','callosomarginal':'كاللەم-گىرۋەك','cingulate':'گىرۋەك','angular':'بۇلۇڭ','paracentral':'يان مەركەز',
 'supramarginal':'گىرۋەك ئۈستى','fusiform':'مىخسىمان','parahippocampal':'ھىپپوكامپ يېنى','hippocampal':'ھىپپوكامپ','hippocampus':'ھىپپوكامپ',
 'splenial':'ئارقا ئۇچ','insular':'ئارال','insula':'ئارال','polar':'قۇتۇپ','optic':'كۆرۈش','oculomotor':'كۆز ھەرىكەتلەندۈرگۈچى',
 'trochlea':'چاق','trochlear':'چاق','supratrochlear':'چاق ئۈستى','infratrochlear':'چاق ئاستى','trigeminal':'ئۈچ شاخ','ophthalmic':'كۆز',
 'nasociliary':'بۇرۇن-كىرپىك','facial':'يۈز','spinal':'ئومۇرتقا','vertebral':'ئومۇرتقا','thoracodorsal':'كۆكرەك-دۈمبە','thyrocervical':'قالقان-بويۇن','costocervical':'قوۋۇرغا-بويۇن',
 'brain':'مېڭە','hemisphere':'يېرىم شار','forebrain':'ئالدى مېڭە','hindbrain':'ئارقا مېڭە','midbrain':'ئوتتۇرا مېڭە','brainstem':'مېڭە غول',
 'telencephalon':'ئاخىرقى مېڭە','diencephalon':'ئارىلىق مېڭە','metencephalon':'كەينى مېڭە','neuraxis':'نېرۋا ئوق','cortex':'پوستلاق',
 'subcortex':'پوستلاق ئاستى','archicortex':'قەدىمىي پوستلاق','gray':'كۈلرەڭ','white':'ئاق','matter':'ماددا','sulcus':'ئېرىق',
 'gyrus':'قاتلانما','stria':'ئىز','colliculus':'تۈگۈنچە','tectum':'تورۇس','peduncle':'ساپاق','aqueduct':'سۇ يول','decussation':'چاتلىشىش',
 'chiasm':'چاتلىشىش','commissure':'بىرىكمە','fornix':'ئەگمە','limbic':'چەت','formation':'شەكىللەنمە','habenula':'ھابېنۇلا',
 'pineal':'قارىغاي','pituitary':'مۆچە بەز','hypothalamus':'ھىپوتالامۇس','hypothalamic':'ھىپوتالامۇس','thalamus':'تالامۇس',
 'epithalamus':'ئۈستى تالامۇس','mammillary':'ئېمچەك','tuber':'تۈپۈك','cinereum':'كۈلرەڭ','medulla':'يىلىك','oblongata':'ئۇزۇنچا',
 'pons':'كۆۋرۈك','pontine':'كۆۋرۈك','amygdala':'ئامىگدالا','putamen':'پۇتامېن','pallidus':'پاللىدۇس','globus':'گلوبۇس','caudate':'قۇيرۇق',
 'septum':'سېپتۇم','septal':'سېپتۇم','corona':'تاج','terminalis':'ئاخىرقى','lamina':'پلاستىن','medullaris':'يىلىك',
 'geniculate':'تىزسىمان','interpeduncular':'ساپاق ئارا','complex':'بىرىكمە','circumventricular':'قېرىن ئەتراپ',
 'muscle Latin roots':0,'biceps':'ئىككى باش','triceps':'ئۈچ باش','quadriceps':'تۆت باش','anconeus':'جەينەك','palmaris':'ئالقان','palmar':'ئالقان',
 'thenar':'ئالقان گۈل','hypothenar':'كىچىك ئالقان گۈل','opponens':'قارشى','pollicis':'باش بارماق','indicis':'كۆرسەتكۈچ بارماق',
 'digiti':'بارماق','digitorum':'بارماقلار','minimi':'كىچىك','hallucis':'باش پۇت بارماق','digital':'بارماق','thumb':'باش بارماق',
 'index':'كۆرسەتكۈچ','middle':'ئوتتۇرا','ring':'ئۈزۈك','little':'كىچىك','finger':'بارماق','big':'چوڭ',
 'flexor':'ئېگىچى','extensor':'سوزغۇچى','abductor':'ئايرىغۇچى','adductor':'يىغقۇچى','levator':'كۆتەرگۈچى','levatores':'كۆتەرگۈچىلەر','costarum':'قوۋۇرغا',
 'rotator':'ئايلاندۇرغۇچى','pronator':'ئۆرۈگۈچى','supinator':'ئۆرۈپ ئايلاندۇرغۇچى','tensor':'تارايتقۇچى','lumbrical':'قۇرت','lumbricals':'قۇرت',
 'rhomboid':'رومب','deltoid':'دېلتا','teres':'يۇمىلاق','pectoral':'كۆكرەك','pectoralis':'كۆكرەك','serratus':'ئاچا',
 'subscapular':'يەلكە ئاستى','subscapularis':'يەلكە ئاستى','supraspinatus':'مۆرە ئۈستى','infraspinatus':'مۆرە ئاستى',
 'iliocostalis':'كاسا-قوۋۇرغا','longissimus':'ئەڭ ئۇزۇن','semispinalis':'يېرىم ئۆسۈكچە','spinalis':'ئۆسۈكچە','splenius':'قىسقۇچ',
 'intertransversarius':'ئومۇرتقا ئارا','intertransversarii':'ئومۇرتقا ئارا','interspinalis':'ئۆسۈكچە ئارا','interspinales':'ئۆسۈكچە ئارا',
 'gastrocnemius':'موزسىمان','soleus':'سولېئۇس','vastus':'كەڭ','lateralis':'يان','medialis':'ئىچكى','intermedius':'ئوتتۇرا',
 'semimembranosus':'يېرىم پەردە','semitendinosus':'يېرىم پەي','gracilis':'ئىنچىكە','sartorius':'سارتورىئۇس','pectineus':'پەكتىنېئۇس',
 'piriformis':'نەشپۈتسىمان','obturator':'تاقىغۇچ','quadratus':'تۆت تەرەپ','rectus':'تۈز','obliquus':'قىيپاش','oblique':'قىيپاش','transverse':'توغرا','transversus':'توغرا','vertical':'تىك',
 'scalenus':'يانتۇ','scalene':'يانتۇ','gluteus':'كاسا','gluteal':'كاسا','gemellus':'جۈپ','coccygeus':'قۇيرۇق','iliococcygeus':'كاسا-قۇيرۇق',
 'pubococcygeus':'چات-قۇيرۇق','puborectalis':'چات-تۈز ئۈچەي','pubis':'چات سۆڭەك','pubic':'چات','psoas':'بەل','iliotibial':'يوتا-پاقالچاق',
 'platysma':'پلاتىزما','digastric':'ئىككى قورساق','sternocleidomastoid':'كۆكرەك ترقۇە ئېمچەك','sternohyoid':'كۆكرەك-تىل سۆڭەك',
 'sternothyroid':'كۆكرەك-قالقان','stylohyoid':'ئۆسۈكچە-تىل سۆڭەك','geniohyoid':'ئېڭەك-تىل سۆڭەك','mylohyoid':'جاۋاق-تىل سۆڭەك',
 'omohyoid':'يەلكە-تىل سۆڭەك','thyrohyoid':'قالقان-تىل سۆڭەك','genioglossus':'ئېڭەك-تىل','hyoglossus':'تىل',
 'thyroid gland':'قالقانسىمان بەز','tentorium cerebelli':'مېڭىچە چاتىرىقى','dorsalis pedis':'پۇت دۈمبىسى',
 'stylopharyngeus':'ئۆسۈكچە-يۇتقۇچى','salpingopharyngeus':'نەيچە-يۇتقۇچى','palatopharyngeus':'تاڭلاي-يۇتقۇچى',
 'pterygomandibular':'قانات-جاۋاق','sternocostal':'كۆكرەك سۆڭەك-قوۋۇرغا','xiphoid':'قىلىچچا','manubrium':'ساپان',
 'disk':'دىسكا','symphysis':'بىرلەشمە','articular':'بوغۇم','metacarpal':'ئالقان سۆڭەك','metatarsal':'تاپان سۆڭەك','tarsal':'ئوشۇق',
 'distal':'يىراق','proximal':'يېقىن','superficial':'يۈزە','superficialis':'يۈزە','deep':'چوڭقۇر','profundus':'چوڭقۇر',
 'external':'تاشقى','internal':'ئىچكى','externus':'تاشقى','internus':'ئىچكى','intrinsic':'ئىچكى','extrinsic':'تاشقى',
 'great':'چوڭ','small':'كىچىك','major':'چوڭ','minor':'كىچىك','magnus':'چوڭ','maximus':'ئەڭ چوڭ','minimus':'ئەڭ كىچىك','medius':'ئوتتۇرا',
 'long':'ئۇزۇن','longus':'ئۇزۇن','longi':'ئۇزۇن','brevis':'قىسقا','breves':'قىسقا','short':'قىسقا','wide':0,
 'anterior':'ئالدى','posterior':'ئارقا','antero':'ئالدى','superior':'يۇقىرى','upper':'يۇقىرى','inferior':'تۆۋەن','lower':'تۆۋەن',
 'medial':'ئىچكى','lateral':'يان','supreme':'ئەڭ يۇقىرى','accessory':'قوشۇمچە','accessorius':'قوشۇمچە','common':'ئورتاق','proper':'ئۆز',
 'first':'بىرىنچى','second':'ئىككىنچى','third':'ئۈچۈنچى','fourth':'تۆتىنچى','fifth':'بەشىنچى','sixth':'ئالتىنچى','seventh':'يەتىنچى',
 'eighth':'سەككىزىنچى','ninth':'توققۇزىنچى','tenth':'ئونىنچى','eleventh':'ئون بىرىنچى','twelfth':'ئون ئىككىنچى',
 'secondary':'ئىككىنچى دەرىجىلىك','segmental2':0,'recurrent':'قايتىلانما','perforating':'تېشىپ ئۆتكۈچى','communicating':'ئۇلىغۇچى',
 'precommunicating':'ئۇلاشما ئالدى','postcommunicating':'ئۇلاشما ئارقى','ascending':'ئۆرلەمە','descending':'چۈشمە',
 'straight':'تۈز','diagonal':'دىئاگونال','marginal':'گىرۋەك','arcuate':'ياي شەكىللىك','terminal':'ئاخىرقى','main':'ئاساسلىق',
 'irregular':'تەرتىپسىز','typical':'تىپىك','atypical':'تىپىك ئەمەس','true':'ھەقىقىي','false':'يالغان','floating':'لەيلىمە','flat':'ياپىلاق',
 'pneumatized':'ھاۋالاشقان','free':'ئەركىن','palmar2':0,'plantar2':0,'dorsalis':'دۈمبە','pedis':'پۇت',
 'vascular':'قان تومۇر','vasculature':'قان تومۇر','capillary':0,'sinus':'سىنۇس','cavernous':'كاۋاك','anastomosis':'بىرىكىش',
 'capitis':'باش','caput':0,'colli2':0,'longus2':0,'brevis2':0,'quadratus2':0,
 'subclavius':'ترقۇە ئاستى','pectoralis2':0,'thoracis2':0,
 'femoris2':0,'lata':'كەڭ','latae':'كەڭ','libera':'ئەركىن','alba':'ئاق','linea':'لىنىيە','line':'لىنىيە',
 'sphincter':'قورشاۋ','innermost':'ئىچكىرى','canal':'يول','foramen':'تۆشۈك','fossa':'ئويمانلىق','notch':0,'incisure':'ئويمانچا',
 'suspensory':'ئاسما','supra':'ئۈستى','infra':'ئاستى','pre':'ئالدى','sub':'ئاستى','post':'ئارقا','suprahyoid':'تىل سۆڭەك ئۈستى','infrahyoid':'تىل سۆڭەك ئاستى',
 'anterolateral':'ئالدى-يان','posteromedial':'ئارقا-ئىچكى','inferomedial':'ئاستى-ئىچكى','subsuperior':'ئاستىنقى يۇقىرى','axial':'ئوق','axis':'ئوق',
 'atlas':'ئاتلان','cardinal':'ئاساسلىق','azygos':'تاق','hemiazygos':'يېرىم تاق','prevertebral':'ئومۇرتقا ئالدى','postvertebral':'ئومۇرتقا ئارقا',
 'parasympathetic':'پاراسمپاتىك','autonomic':'ئاۋتونومىيە','connective':'باغلىغۇچى','respiratory':'نەپەسلىنىش','cage':'قەپەس',
 'gastrointestinal2':0,'osseous':'سۆڭەك','loose':'بوش','mucoid':'شىلىمشىق','extra':'ئارتۇقچە','ocular':'كۆز',
 'boundary':'چېگرا','parenchyma':'پارېنخىما','parenchymatous':'پارېنخىما','nonparenchymatous':'پارېنخىما ئەمەس',
 'corticomedullary':'پوستلاق-يىلىك','heterogeneous':'ھەر خىل','cavitated':'كاۋاكلاشقان','solid':'قاتتىق','hollow':'كاۋاك',
 'auriculotemporal':'قۇلاق-چېكە','physical':'فىزىكىلىق','scalene2':0,'subdivision2':0,'supreme2':0,'membranous2':0,
 'skin2':0,'anal2':0,'vertical2':0,'hypothalamus2':0,'basilar':'تېگى','junction':'باغلىنىش','epiglottic2':0,'pre2':0,
 'sinus2':0,'cava':'بوشلۇق','gastro2':0,'sigmoid2':0,'rectal2':0,'salivary':'شۆلگەي','submandibular':'جاۋاق ئاستى','sublingual':'تىل ئاستى',
 'portion2':0,'bile2':0,'peritoneal2':0,'visceral':'ئەزا','suboccipital':'چېكە ئاستى','circle':'چەمبىرەك','parts2':0,
 'tectum2':0,'dorsum2':0,'cell':'ھۈجەيرە','subarachnoid':'ئۆمۈچۈك پەردە ئاستى','dura':'قاتتىق پەردە','mater':'پەردە',
 'perineum':'ئەۋرەت','perineal':'ئەۋرەت','orbit2':0,'cheek':'ياقا','apparatus':'ئاپپارات','patellar2':0,
 'subendocardial':'يۈرەك ئىچى پەردە ئاستى','subcortex2':0,'thymus':'كۆكرەك بەز','thoracic2':0,'anatomical':'ئاناتومىيەلىك',
 'with':'بىلەن','to':'to','towards':0,'human':'ئىنسان','integument':'تېرە','integumentary':'تېرە','variant':'ئۆزگىرىش',
 'immaterial':'ماددىسىز','structure':'قۇرۇلما','material':'ماددا','leaf':'يوپۇرماقچا','alimentary':'ھەزىم','cardiovascular':'يۈرەك-قان تومۇر',
 'endocrine':'ئىچكى ئاجراتما','nonskeletal':'ئىسكىلېتسىز','skeletal':'ئىسكىلېت','musculoskeletal':'مۇسكۇل-سۆڭەك','subaortic':'ئائورتا ئاستى',
 'curtain':'پەردە','mons':'دۆڭ','regions2':0,'serous2':0,'fascial':'پەردە','laryngopharynx2':0,'trigeminal2':0,
 'laryngeal2':0,'laryngopharynx3':0,'continuity':'ئۇلىنىش','conduit':'ئۆتكۈزگۈچ','linea2':0,'callosum2':0,'ix':'IX','vii':'VII',
 'ii':'II','iii':'III','iv':'IV','v':'V','vi':'VI','viii':'VIII','loose2':0,'prevertebral2':0,'nervous2':0,'gray2':0,
 'outflow':'چىقىش','inflow':'كىرىش','diencephalon2':0,'eye2':0,'stapes':0,'incus':0,
 'tract':'يول','tertius':'ئۈچۈنچى','superioris':'يۇقىرى','check':'چەكلەش','coracobrachialis':'چۆگۈن بىلەك',
 'arch':'ياي','sac':'خالتا','plate':'تەخسىچە','gland':'بەز','duct':'نەيچە','trunk':'غول','capsule':'كاپسۇلا','raphe':'سىزىقچا','root':'يىلتىز',
 'trapezius':'تراپېز','lumborum':'بەل','intermediate':'ئوتتۇرا','prefrontal':'پېشانە ئالدى','precuneal':'پرېكۇنېئال',
 'intermediomedial':'ئوتتۇرا-ئىچكى','tentorium':'چاتىر','suprascapular':'يەلكە ئۈستى','collateral':'يان','scapular':'يەلكە',
 'thyroid':'قالقان','arteria':'ئارتېرىيە','alar':'قانات','taenia':'لېنتا','ileocecal':'ئىلېئۇم-كۆر','hyo':'تىل سۆڭەك',
 'hyoid':'تىل سۆڭەك','thyro':'قالقان','constrictor':'تارايتقۇچى','veli':'كۆتەرگۈچى','sacrum':'ساقرۇم سۆڭەك','caudal':'قۇيرۇق',
 'large':'يوغان','column':'ستون','intrapulmonary':'ئۆپكە ئىچى','girdle':'بەلباغ','face':'يۈز','entity':'بىرلىك',
 'investing':'ئورالما','fibrous':'تالالىق','appendage':'قوشۇمچە ئەزا','intracranial':'مېڭە ئىچى','skeleton':'ئىسكىلېت',
 'mediastinum':'كۆكرەك ئارا','faucial':'يۇتقۇچى','(in':'(تىرىك','vivo)':'تەندە)','radian':0,
};
// Multi-word phrases checked before word-by-word composition.
const PH={
 'spinal cord':'ئومۇرتقا يىلىك','small intestine':'ئىنچىكە ئۈچەي','large intestine':'يوغان ئۈچەي','vena cava':'بوشلۇق ۋېنا',
 'fascia lata':'كەڭ پەردە','corpus callosum':'كاللەم تەن','iliotibial tract':'يوتا-پاقالچاق لېنتا','check ligament':'چەكلەش لىگامېنت',
 'ductus deferens':'ئۇرۇق ئۆتكۈزگۈچ نەيچە','in vivo':'تىرىك تەندە',
 'molar tooth':'ئېزەن چىش','premolar tooth':'كىچىك ئېزەن چىش','incisor tooth':'كەسكۈچ چىش','canine tooth':'يىرتىقۇچ چىش',
 'flexor pollicis brevis':'باش بارماق قىسقا ئېگىچى','flexor pollicis longus':'باش بارماق ئۇزۇن ئېگىچى',
 'extensor pollicis brevis':'باش بارماق قىسقا سوزغۇچى','extensor pollicis longus':'باش بارماق ئۇزۇن سوزغۇچى',
 'abductor pollicis brevis':'باش بارماق قىسقا ئايرىغۇچى','abductor pollicis longus':'باش بارماق ئۇزۇن ئايرىغۇچى',
 'adductor pollicis':'باش بارماق يىغقۇچى','opponens pollicis':'باش بارماق قارشى',
 'abductor digiti minimi':'كىچىك بارماق ئايرىغۇچى','flexor digiti minimi brevis':'كىچىك بارماق قىسقا ئېگىچى',
 'flexor digiti minimi':'كىچىك بارماق ئېگىچى','extensor digiti minimi':'كىچىك بارماق سوزغۇچى','extensor indicis':'كۆرسەتكۈچ بارماق سوزغۇچى',
 'flexor digitorum profundus':'بارماق چوڭقۇر ئېگىچى','flexor digitorum superficialis':'بارماق يۈزە ئېگىچى',
 'flexor digitorum brevis':'پۇت بارماق قىسقا ئېگىچى','flexor digitorum':'بارماق ئېگىچى','extensor digitorum':'بارماق سوزغۇچى',
 'flexor hallucis longus':'باش پۇت بارماق ئۇزۇن ئېگىچى','flexor hallucis brevis':'باش پۇت بارماق قىسقا ئېگىچى','abductor hallucis':'باش پۇت بارماق ئايرىغۇچى',
 'levator ani':'ئانۇس كۆتەرگۈچى','levator scapulae':'يەلكە سۆڭەك كۆتەرگۈچى','levator veli palatini':'يۇمشاق تاڭلاي كۆتەرگۈچى','tensor veli palatini':'يۇمشاق تاڭلاي تارايتقۇچى',
 'levator palpebrae superioris':'كۆز قاپىقى يۇقىرى كۆتەرگۈچى','biceps brachii':'بىلەك ئىككى باشلىق','triceps brachii':'بىلەك ئۈچ باشلىق',
 'biceps femoris':'يوتا ئىككى باشلىق','quadriceps femoris':'يوتا تۆت باشلىق','splenius capitis':'باش قىسقۇچ','splenius cervicis':'بويۇن قىسقۇچ',
 'longus capitis':'باش ئۇزۇن','longus colli':'بويۇن ئۇزۇن','longissimus capitis':'باش ئەڭ ئۇزۇن','longissimus cervicis':'بويۇن ئەڭ ئۇزۇن','longissimus thoracis':'كۆكرەك ئەڭ ئۇزۇن',
 'semispinalis capitis':'باش يېرىم ئۆسۈكچە','semispinalis cervicis':'بويۇن يېرىم ئۆسۈكچە','semispinalis thoracis':'كۆكرەك يېرىم ئۆسۈكچە',
 'spinalis capitis':'باش ئۆسۈكچە','spinalis cervicis':'بويۇن ئۆسۈكچە','spinalis thoracis':'كۆكرەك ئۆسۈكچە',
 'serratus anterior':'ئالدى ئاچا','rectus abdominis':'قورساق تۈز','rectus femoris':'يوتا تۈز',
 'pectoralis major':'چوڭ كۆكرەك','pectoralis minor':'كىچىك كۆكرەك','teres major':'چوڭ يۇمىلاق','teres minor':'كىچىك يۇمىلاق',
 'rhomboid major':'چوڭ رومب','rhomboid minor':'كىچىك رومب','gluteus maximus':'چوڭ كاسا','gluteus medius':'ئوتتۇرا كاسا','gluteus minimus':'كىچىك كاسا',
 'gemellus superior':'يۇقىرى جۈپ','gemellus inferior':'تۆۋەن جۈپ',
 'fibularis longus':'ئۇزۇن كىچىك پاقالچاق','fibularis brevis':'قىسقا كىچىك پاقالچاق','fibularis tertius':'ئۈچۈنچى كىچىك پاقالچاق',
 'flexor carpi radialis':'بېغىش رادىئۇس ئېگىچى','flexor carpi ulnaris':'بېغىش ئۇلنا ئېگىچى',
 'extensor carpi radialis longus':'بېغىش رادىئۇس ئۇزۇن سوزغۇچى','extensor carpi radialis brevis':'بېغىش رادىئۇس قىسقا سوزغۇچى','extensor carpi ulnaris':'بېغىش ئۇلنا سوزغۇچى',
 'palmaris longus':'ئالقان ئۇزۇن','vastus lateralis':'يان كەڭ','vastus medialis':'ئىچكى كەڭ','vastus intermedius':'ئوتتۇرا كەڭ','vastus medialis obliquus':'ئىچكى كەڭ قىيپاش',
};
// Hand-written possessive (izafat) forms for irregular Uyghur stems.
const POSIR={
 'سۆڭەك':'سۆڭىكى','كۆمۈرچەك':'كۆمۈرچىكى','يۈرەك':'يۈرىكى','بۆرەك':'بۆرىكى','مېڭە':'مېڭىسى','ئۆپكە':'ئۆپكىسى','بەز':'بېزى','پەي':'پېيى',
 'جىگەر':'جىگىرى','ئاشقازان':'ئاشقازىنى','ئۈچەي':'ئۈچىيى','دوۋساق':'دوۋسىقى','تارماق':'تارمىقى','بارماق':'بارمىقى','يوپۇرماق':'يوپۇرمىقى',
 'بۆلەك':'بۆلىكى','قىسىم':'قىسمى','دىسكا':'دىسكىسى','ئومۇرتقا':'ئومۇرتقىسى','قوۋۇرغا':'قوۋۇرغىسى','دەرەخ':'دەرىخى','چەمبىرەك':'چەمبىرىكى',
 'گۆھەر':'گۆھىرى','تەرەپ':'تەرىپى','كۆكرەك':'كۆكرىكى','قورساق':'قورسىقى','بويۇن':'بوينى','بىلەك':'بىلىكى','جەينەك':'جەينىكى','بەل':'بىلى',
 'دۈمبە':'دۈمبىسى','تاپان':'تاپىنى','ئالقان':'ئالىقىنى','يوتا':'يوتىسى','قىزىلئۆڭگەچ':'قىزىلئۆڭگىچى','كېكىردەك':'كېكىردىكى',
 'قالقان':'قالقىنى','مۆرە':'مۆرىسى','يەلكە':'يەلكىسى','قۇلاق':'قۇلىقى','قاش':'قېشى','باش':'بېشى','تېرە':'تېرىسى','قەۋەت':'قەۋىتى',
 'بۆلمە':'بۆلمىسى','گۇرۇپپا':'گۇرۇپپىسى','گەۋدە':'گەۋدىسى','قاپاق':'قاپىقى','قۇلۇلە':'قۇلۇلىسى','ئۇرۇقدان':'ئۇرۇقدىنى','زەكەر':'زەكىرى',
 'خالتا':'خالتىسى','ئەگمە':'ئەگمىسى','بىرىكمە':'بىرىكمىسى','ساپاق':'ساپىقى','تۈگۈنچە':'تۈگۈنچىسى','ئۆسۈكچە':'ئۆسۈكچىسى','توپچا':'توپچىسى',
 'يوپۇرماقچا':'يوپۇرماقچىسى','ئويمانچا':'ئويمانچىسى','سىزىقچا':'سىزىقچىسى','قىسىمچا':'قىسىمچىسى','تارماقچا':'تارماقچىسى',
 'لېنتا':'لېنتىسى','تەنچە':'تەنچىسى','قول':'قولى','ياغاچ':0,'ياي':'يايسى','سىزىقچا':'سىزىقچىسى','كاپسۇلا':'كاپسۇلىسى','تەخسىچە':'تەخسىچىسى',
 'ئاستى':'ئاستى','ئۈستى':'ئۈستى','ئىچى':'ئىچى','ئەتراپى':'ئەتراپى',
};
// Hand-written plain genitive (owner) forms, applied before نىڭ.
const GENIR={
 'ئۆپكە':'ئۆپكىنىڭ','مېڭە':'مېڭىنىڭ','يوتا':'يوتىنىڭ','قوۋۇرغا':'قوۋۇرغىنىڭ','ئومۇرتقا':'ئومۇرتقىنىڭ','تاپان':'تاپىنىڭ',
 'دۈمبە':'دۈمبىنىڭ','بەل':'بىلىنىڭ','گۆھەر':'گۆھىرىنىڭ','بويۇن':'بوينىنىڭ','بىلەك':'بىلىكىنىڭ','جەينەك':'جەينىكىنىڭ',
 'كۆكرەك':'كۆكرىكىنىڭ','قورساق':'قورسىقىنىڭ','يۈرەك':'يۈرەكنىڭ','جىگەر':'جىگەرنىڭ','بۆرەك':'بۆرەكنىڭ','سۆڭەك':'سۆڭەكنىڭ',
 'ئاشقازان':'ئاشقازاننىڭ','ئۈچەي':'ئۈچەينىڭ','تال':'تالنىڭ','قول':'قولنىڭ','پۇت':'پۇتنىڭ','كۆز':'كۆزنىڭ','تىل':'تىلنىڭ',
 'چىش':'چىشنىڭ','باش':'باشنىڭ','ئېغىز':'ئېغىزىنىڭ','چات':'چاتنىڭ','داس':'داسنىڭ','ئوشۇق':'ئوشۇقنىڭ','بېغىش':'بېغىشىنىڭ',
 'تىز':'تىزنىڭ','كاسا':'كاسىنىڭ','مۆرە':'مۆرىنىڭ','يەلكە':'يەلكىنىڭ','قۇلاق':'قۇلىقىنىڭ','بۇرۇن':'بۇرۇننىڭ','يۈز':'يۈزنىڭ',
};
const KEYS={
 'left':'سول','right':'ئوڭ',
 'heart':'يۈرەك','brain':'مېڭە','liver':'جىگەر','spleen':'تال','stomach':'ئاشقازان','pancreas':'ئاشقازان ئاستى بېزى',
 'trachea':'كاناي','diaphragm':'دىئافراگما','gallbladder':'ئۆت خالتىسى','urinary bladder':'دوۋساق','kidney':'بۆرەك',
 'lung':'ئۆپكە','esophagus':'قىزىلئۆڭگەچ','urethra':'سۈيدۈك يولى','ureter':'سۈيدۈك نەيچىسى','tongue':'تىل','larynx':'كېكىردەك',
 'pharynx':'يۇتقۇچى','rectum':'تۈز ئۈچەي','duodenum':'ئون ئىككى بارماق ئۈچەي','cecum':'كۆر ئۈچەي','ileum':'ئىلېئۇم',
 'jejunum':'بوش ئۈچەي','colon':'كولون','appendix':'قۇيرۇق ئۆسۈكچىسى','epiglottis':'كېكىردەك ياپقۇچى','thymus':'كۆكرەك بېزى',
 'skeleton':'ئىسكىلېت','sclera':'قاتتىق پەردە','cornea':'مۈڭگۈز پەردە','retina':'تور پەردە','iris':'كۆز رەڭ پەردىسى',
 'lens':'كۆز گۆھىرى','scrotum':'ئۇرۇق خالتا','perineum':'ئەۋرەت','anus':'ئانۇس','mesentery':'مېزېنتېرىيە',
 'small intestine':'ئىنچىكە ئۈچەي','large intestine':'يوغان ئۈچەي','spinal cord':'ئومۇرتقا يىلىكى','vena cava':'بوشلۇق ۋېنىسى',
 'corpus callosum':'كاللەم تەنچىسى','fascia lata':'كەڭ پەردە','iliotibial tract':'يوتا-پاقالچاق لېنتىسى',
};
const VOWELS='aeiouäöü';
const UY_VOWELS='اەوىوۇېى';
function endsVowelUy(s){return s.length>0&&UY_VOWELS.includes(s[s.length-1]);}
function possUy(w){
 if(/^[IVXLC]+$/.test(w))return w;
 if(POSIR[w])return POSIR[w];
 if(endsVowelUy(w))return w+'سى';
 return w+'ى';
}
function genUy(w){
 if(/^[IVXLC]+$/.test(w))return w;
 if(GENIR[w])return GENIR[w];
 return w+'نىڭ';
}
function dativeUy(words){
 const arr=translateTokens(words);
 const last=arr[arr.length-1];
 if(endsVowelUy(last))arr[arr.length-1]=last+'غا';
 else arr[arr.length-1]=last+(/[اۇو]/.test(last)?'قا':'گە');
 return arr.join(' ');
}
const LAT_MAP={b:'ب',c:'ك',d:'د',f:'ف',g:'گ',h:'ھ',j:'ج',k:'ك',l:'ل',m:'م',n:'ن',p:'پ',q:'ك',r:'ر',s:'س',t:'ت',v:'ۋ',w:'ۋ',x:'كس',y:'ي',z:'ز'};
function translit(word){
 if(/^[0-9]+$/.test(word))return word;
 if(/^[ivxlcdm]+$/i.test(word))return word.toUpperCase();
 let out='',i=0;const w=word.toLowerCase();
 const startsWord=()=>i===0;
 while(i<w.length){
  const c=w[i],n=w[i+1]||'';
  if(c==='c'){if(n==='h'){out+='ك';i+=2;continue;}if('eiy'.includes(n)){out+='س';i++;continue;}out+='ك';i++;continue;}
  if(c==='g'){if(n==='h'){out+='گ';i+=2;continue;}if('eiy'.includes(n)){out+='ج';i++;continue;}out+='گ';i++;continue;}
  if(c==='p'&&n==='h'){out+='ف';i+=2;continue;}
  if(c==='t'&&n==='h'){out+='ت';i+=2;continue;}
  if(c==='s'&&n==='h'){out+='ش';i+=2;continue;}
  if(c==='k'&&n==='h'){out+='خ';i+=2;continue;}
  if(c==='q'&&n==='u'){out+='كۋ';i+=2;continue;}
  if(c==='a'){out+=startsWord()?'ئا':'ا';i++;continue;}
  if(c==='e'){out+=startsWord()?'ئې':'ې';i++;continue;}
  if(c==='i'){out+=startsWord()?'ئى':'ى';i++;continue;}
  if(c==='o'){out+=startsWord()?'ئۆ':'و';i++;continue;}
  if(c==='u'){out+=startsWord()?'ئۇ':'ۇ';i++;continue;}
  if(c==='y'){out+='ى';i++;continue;}
  if(LAT_MAP[c]){out+=LAT_MAP[c];i++;continue;}
  out+=c;i++;
 }
 return out;
}
function expand(word){return (G[word]||translit(word)).split(' ');}
function translateTokens(words){
 const out=[];
 let i=0;
 while(i<words.length){
  let matched=false;
  for(let n=Math.min(4,words.length-i);n>=2;n--){
   const ph=words.slice(i,i+n).join(' ');
   if(PH[ph]){out.push(...PH[ph].split(' '));i+=n;matched=true;break;}
  }
  if(!matched){out.push(...expand(words[i]));i++;}
 }
 return out;
}
function headPhrase(words,mode){
 let arr=translateTokens(words);
 if(words[0]==='right')arr[0]='ئوڭ';
 else if(words[0]==='left')arr[0]='سول';
 let li=arr.length-1;
 while(li>0&&(/[()».،]$/.test(arr[li])||/^[IVXLC]+$/.test(arr[li])))li--;
 if(li>0||mode!=='auto'){
  const last=arr[li];
  arr[li]=mode==='gen'?possUy(last)+'نىڭ':possUy(last);
 }
 return arr.join(' ');
}
function ownerGenitive(words){
 const arr=translateTokens(words);
 if(words[0]==='right')arr[0]='ئوڭ';
 else if(words[0]==='left')arr[0]='سول';
 let li=arr.length-1;
 while(li>0&&(/[()».،]$/.test(arr[li])||/^[IVXLC]+$/.test(arr[li])))li--;
 const last=arr[li];
 arr[li]=genUy(last);
 return arr.join(' ');
}
function compose(name){
 if(KEYS[name])return KEYS[name];
 const words=name.split(/[\s-]+/).filter(Boolean);
 if(words.includes('to')&&words[0]==='branch'){
  const toIdx=words.indexOf('to');
  const owner=words.slice(2,toIdx),target=words.slice(toIdx+1);
  return ownerGenitive(owner)+' '+targetPhrase(target)+' بارىدىغان تارمىقى';
 }
 if(words.includes('of')){
  const ofIdx=words.indexOf('of');
  const head=words.slice(0,ofIdx),owner=words.slice(ofIdx+1);
  let ownerPart;
  if(owner.includes('of')){
   const o2=owner.indexOf('of');
   ownerPart=genPhrase(owner.slice(o2+1),owner.slice(0,o2));
  }else ownerPart=ownerGenitive(owner);
  return ownerPart+' '+headPhrase(head,'force');
 }
 return headPhrase(words,'auto');
}
function genPhrase(ownerWords,headWords){
 return ownerGenitive(ownerWords)+' '+headPhrase(headWords,'gen');
}
function targetPhrase(words){
 let arr;
 if(words.includes('of')){
  const o2=words.indexOf('of');
  arr=(ownerGenitive(words.slice(o2+1))+' '+headPhrase(words.slice(0,o2),'force')).split(' ');
 }else arr=translateTokens(words);
 if(words[0]==='right')arr[0]='ئوڭ';
 else if(words[0]==='left')arr[0]='سول';
 let li=arr.length-1;
 while(li>0&&(/[()».،]$/.test(arr[li])||/^[IVXLC]+$/.test(arr[li])))li--;
 const last=arr[li];
 arr[li]=endsVowelUy(last)?last+'غا':last+(/[اۇو]/.test(last)?'قا':'گە');
 return arr.join(' ');
}
const out={};
const missing=new Set();
for(const key of Object.keys(zh)){
 const ug=compose(key);
 out[key]=ug;
 for(const w of key.split(/[\s-]+/)){if(!G[w]&&!PH[w]&&/^[a-z]+$/.test(w))missing.add(w);}
}
const fs=await import('fs');
fs.writeFileSync(new URL('../app/names-ug.json',import.meta.url),JSON.stringify(out,null,1),'utf8');
console.log('entries:',Object.keys(out).length);
console.log('untranslated word count:',missing.size);
fs.writeFileSync(new URL('../missing-words.txt',import.meta.url),[...missing].join('\n'),'utf8');
