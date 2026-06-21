// Generates data.js for the Golden Bird Charitable Trust React site,
// parsing the captured post .txt files for accurate event data.
const fs = require('fs');
const path = require('path');

const POSTS_DIR = path.join(__dirname, '..', 'website data', 'posts');
const BASE = 'https://thegoldenbirdcharitabletrust.com';

// Best "featured" (large) image per post id, taken from the archive listing.
const FEATURED = {
  2230:'/wp-content/uploads/2026/05/WhatsApp-Image-2026-05-06-at-7.36.09-PM-1-1024x683.jpeg',
  2227:'/wp-content/uploads/2026/04/DSC_2039-1024x683.jpg',
  2116:'/wp-content/uploads/2025/12/WhatsApp-Image-2025-11-30-at-19.57.24_29b8539c-726x1024.jpg',
  2030:'/wp-content/uploads/2025/08/IMG-20250826-WA0043-1024x769.jpg',
  1962:'/wp-content/uploads/2025/06/IMG-20250620-WA0089-1024x683.jpg',
  1940:'/wp-content/uploads/2025/05/IMG-20250524-WA0016-768x1024.jpg',
  1896:'/wp-content/uploads/2025/05/IMG-20250512-WA0005-1024x912.jpg',
  1877:'/wp-content/uploads/2025/05/IMG-20250509-WA0024-1024x683.jpg',
  1811:'/wp-content/uploads/2025/05/IMG-20250506-WA0108-990x1024.jpg',
  1802:'/wp-content/uploads/2025/04/Title-Page_20250423_095136_0000-1-pdf-1024x576.jpg',
  1770:'/wp-content/uploads/2025/04/IMG-20250428-WA0028-1024x731.jpg',
  1765:'/wp-content/uploads/2025/04/IMG-20250421-WA0068-1024x609.jpg',
  1578:'/wp-content/uploads/2025/03/IMG-20250318-WA0073-1024x1024.jpg',
  1515:'/wp-content/uploads/2025/03/IMG-20250318-WA0040-1024x1024.jpg',
  1501:'/wp-content/uploads/2025/03/IMG-20250316-WA0008-1024x1024.jpg',
  1489:'/wp-content/uploads/2025/02/WhatsApp-Image-2025-02-11-at-08.46.44_cf1ada8d-1024x542.jpg',
  1206:'/wp-content/uploads/2025/01/IMG-20250101-WA0030-1024x768.jpg',
  1078:'/wp-content/uploads/2024/08/InShot_20240810_082247164-1024x1024.jpg',
  1072:'/wp-content/uploads/2024/08/InShot_20240806_221426482-1024x1024.jpg',
  1068:'/wp-content/uploads/2024/08/IMG_20240806_153015-1024x641.jpg',
  1036:'/wp-content/uploads/2024/07/IMG-20240727-WA0073-1024x618.jpg',
  1031:'/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-27-at-22.29.03_86bee738.jpg',
  1026:'/wp-content/uploads/2024/07/InShot_20240718_065049029-1024x1024.jpg',
  1012:'/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-15-at-5.46.34-AM-1024x576.jpeg',
  1008:'/wp-content/uploads/2024/07/IMG-20240713-WA0173-461x1024.jpg',
  1001:'/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-08-at-6.19.42-PM-724x1024.jpeg',
  953:'/wp-content/uploads/2024/07/InShot_20240707_151215348-1024x1024.jpg',
  928:'/wp-content/uploads/2024/06/InShot_20240624_202548560-1024x1024.jpg',
  901:'/wp-content/uploads/2024/06/InShot_20240629_173314958-1024x1024.jpg',
  860:'/wp-content/uploads/2024/06/InShot_20240623_070504331-1024x1024.jpg',
  783:'/wp-content/uploads/2024/06/DSC_0170-1-1024x683.jpg',
  753:'/wp-content/uploads/2024/06/InShot_20240621_150136288-1024x1024.jpg',
  728:'/wp-content/uploads/2024/06/DSC_0312-1024x683.jpg',
  708:'/wp-content/uploads/2024/06/DSC_0246-1024x683.jpg',
  705:'/wp-content/uploads/2024/06/DSC_0293-1024x683.jpg',
  559:'/wp-content/uploads/2024/05/IMG_20240430_103056-1024x768.jpg',
  554:'/wp-content/uploads/2024/05/IMG_20240428_132930-1024x768.jpg',
  548:'/wp-content/uploads/2024/05/IMG_20240330_121423-1024x462.jpg',
  542:'/wp-content/uploads/2024/05/IMG_20240312_085253-1024x462.jpg',
  537:'/wp-content/uploads/2024/05/Blue-Modern-Daily-Vlog-YouTube-Thumbnail_20240516_114454_0000-1024x576.png',
  533:'/wp-content/uploads/2024/05/WhatsApp-Image-2024-05-13-at-6.01.39-AM-1024x768.jpeg',
  462:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-28-at-7.17.09-PM-1024x683.jpeg',
  320:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.33.09-AM-1.jpeg',
  317:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.33.09-AM.jpeg',
  314:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.26.23-AM-1024x461.jpeg',
  311:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.24.43-AM-1024x768.jpeg',
  308:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.16.50-AM-460x1024.jpeg',
  305:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.14.42-AM-1024x461.jpeg',
  302:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.12.50-AM-1024x768.jpeg',
  299:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-17-at-6.09.57-AM-1024x768.jpeg',
  285:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-8.04.54-AM-1024x461.jpeg',
  279:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.55.23-AM.jpeg',
  276:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.52.41-AM.jpeg',
  273:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.49.19-AM.jpeg',
  269:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.44.09-AM.jpeg',
  258:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.02.27-AM-e1702654040139.jpeg',
  256:'/wp-content/uploads/2023/12/WhatsApp-Image-2023-12-15-at-7.37.21-AM.jpeg',
};

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
function dateFromUrl(u){
  const m = u && u.match(/\/uploads\/(\d{4})\/(\d{2})\//);
  if(!m) return '';
  return MONTHS[parseInt(m[2],10)-1] + ' ' + m[1];
}

const files = fs.readdirSync(POSTS_DIR).filter(f=>/^p\d+\.txt$/.test(f));
const events = [];
for(const f of files){
  const id = parseInt(f.replace(/[^\d]/g,''),10);
  const raw = fs.readFileSync(path.join(POSTS_DIR,f),'utf8');
  const title = (raw.match(/^TITLE:\s*(.*)$/m)||[])[1]||'(untitled)';
  let date = (raw.match(/^DATE:\s*(.*)$/m)||[])[1]||'';
  // body = between separator line and IMAGES:
  let body = '';
  const sep = raw.indexOf('====');
  const imgIdx = raw.indexOf('\nIMAGES:');
  if(sep>=0 && imgIdx>sep){
    body = raw.slice(raw.indexOf('\n',sep)+1, imgIdx).trim();
  }
  // collect gallery image urls
  const imgs = (raw.match(/https?:\/\/thegoldenbirdcharitabletrust\.com\/wp-content\/uploads\/[^\s)"']+\.(?:jpg|jpeg|png)/gi)||[]);
  const gallery = [...new Set(imgs)];
  const featured = FEATURED[id] ? BASE+FEATURED[id] : (gallery[0]||'');
  if(!date || /unknown/i.test(date)) date = dateFromUrl(featured) || 'Unknown date';
  // sort-key year-month from featured/gallery
  const dm = (featured.match(/\/uploads\/(\d{4})\/(\d{2})\//)||[]);
  const sortKey = dm.length? (dm[1]+dm[2]) : '000000';
  // Clean obvious "could not retrieve" placeholder body to a friendlier note
  let note = '';
  if(/could not retrieve|could not be fetched/i.test(body)){
    note = 'Full photo gallery archived on the original site (very large comment volume prevented full capture).';
    body = '';
  }
  events.push({ id, title: title.trim(), date, body, note, featured, gallery, url: BASE+'/?p='+id, sortKey });
}
events.sort((a,b)=> (b.sortKey.localeCompare(a.sortKey)) || (b.id-a.id));

const ph = BASE+'/wp-content/plugins/elementor/assets/images/placeholder.png';
const U = '/wp-content/uploads/2023/12/';
function img(p){ return BASE+p; }

const members = [
  // Leadership / National board
  {group:'Leadership', name:'Manoj Kumar', role:'Chairman', desig:'Teacher', addr:'Meerut', mob:'9058621056', video:'https://youtu.be/W8OXnIsQHek', photo: img(U+'FB_IMG_1702301254486-1-300x300.jpg')},
  {group:'Leadership', name:'Vasudha Aggarwal', role:'Vice Chairwoman', desig:'Teacher', addr:'Moradabad', mob:'8445090442', video:'https://youtu.be/xYljl3_mR74', photo: img(U+'WhatsApp-Image-2023-12-13-at-6.20.06-AM-e1702482199626-226x300.jpeg')},
  {group:'Leadership', name:'Alka Rani', role:'Secretary', desig:'Teacher', addr:'Meerut', mob:'9760705174', video:'https://youtu.be/PfX2Q2ayurQ', photo: img(U+'WhatsApp-Image-2023-12-13-at-6.02.59-AM-e1702481608396-255x300.jpeg')},
  {group:'Leadership', name:'Savita Rathi', role:'Joint Secretary', desig:'Teacher', addr:'Meerut', mob:'9719116671', photo: img(U+'WhatsApp-Image-2023-12-14-at-5.42.23-AM-e1702564619989-228x300.jpeg')},
  {group:'Leadership', name:'Babli Rani', role:'Treasurer', desig:'House wife', addr:'Meerut', mob:'8954870129', photo: null},
  {group:'Leadership', name:'Pravesh Kumari', role:'Coordinator', desig:'Teacher', addr:'Dhampur, Bijnor', mob:'9411832104', video:'https://youtu.be/ar_BO-MG2_M', photo: img(U+'WhatsApp-Image-2023-12-13-at-6.02.43-AM-300x300.jpeg')},
  // National Committee
  {group:'National Committee', name:'Sushila Devi', role:'National Committee', desig:'Health', addr:'Meerut', mob:'9719948004', video:'https://fb.watch/oY4Cb5RWUZ/', photo: img(U+'WhatsApp-Image-2023-12-14-at-6.42.30-AM-e1702565237614-263x300.jpeg')},
  {group:'National Committee', name:'Pushpa Saxena', role:'National Committee', desig:'Old Age Home', addr:'Badaun', mob:'8433450131', video:'https://fb.watch/oY4J-0B0Vy/', photo: img(U+'WhatsApp-Image-2023-12-14-at-6.52.55-AM-213x300.jpeg')},
  {group:'National Committee', name:'Anita Saini', role:'National Committee', desig:'Environment', addr:'Dhampur, Bijnor', mob:'9760441393', video:'https://youtu.be/ar_BO-MG2_M', photo: img(U+'WhatsApp-Image-2023-12-17-at-5.49.45-AM-1-e1703260189792-300x243.jpeg')},
  {group:'National Committee', name:'Prabha Chauhan', role:'National Committee', desig:'Women Education', addr:'Dhampur, Bijnor', video:'https://youtu.be/ar_BO-MG2_M', photo: img(U+'WhatsApp-Image-2023-12-14-at-7.07.47-AM-224x300.jpeg')},
  {group:'National Committee', name:'Archana Chaudhary', role:'National Committee', desig:'Yoga and Meditation', addr:'Meerut', mob:'8445901180', video:'https://youtu.be/dhS5k0jKPn4', photo: img(U+'WhatsApp-Image-2023-12-14-at-7.16.14-AM-e1702567116508-175x300.jpeg')},
  {group:'National Committee', name:'Anu Chaudhary', role:'National Committee', desig:'Child Education & Personality Development', addr:'Meerut', mob:'7011068573', video:'https://fb.watch/oY5fXZzUOu/', photo: img(U+'WhatsApp-Image-2023-12-14-at-7.24.52-AM-e1702567618522-210x300.jpeg')},
  {group:'National Committee', name:'Seema', role:'National Committee', desig:'Special Child Education', addr:'Meerut', photo: null},
  {group:'National Committee', name:'Renu Chaudhary', role:'National Committee', desig:'Animal Welfare', addr:'Muzaffarnagar', video:'https://fb.watch/oY5u6QngnI/', photo: img(U+'WhatsApp-Image-2023-12-14-at-7.34.39-AM-e1702568327806-300x260.jpeg')},
  {group:'National Committee', name:'Priyanka Gupta', role:'National Committee', desig:'Women Earning', addr:'Moradabad', photo: img(U+'WhatsApp-Image-2023-12-21-at-6.07.47-AM-e1703168951262-255x300.jpeg')},
  {group:'National Committee', name:'Nidhi Chaudhary', role:'National Committee', desig:'Old Age Home', video:'https://youtu.be/_BDjUybzIwA', photo: img('/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-08-at-6.18.01-PM-1-e1720490068845-300x290.jpeg')},
  {group:'National Committee', name:'Manpreet Kohli', role:'National Committee', desig:'Personality Development', video:'https://youtu.be/XRyslDxb_ZU', photo: img('/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-09-at-9.32.42-AM-e1720543560668-943x1024.jpeg')},
  {group:'National Committee', name:'Ratika Chandok', role:'National Committee', desig:'Cultural Activity', photo: img('/wp-content/uploads/2024/07/WhatsApp-Image-2024-07-08-at-6.20.31-PM-e1720490861430-217x300.jpeg')},
  // Meerut Zone Committee
  {group:'Meerut Zone Committee', name:'Mamta Choudhary', role:'Chairperson', addr:'Mamta Choudhary Makeup Studio & Training Center, Shradhapuri, Kankar Khera, Meerut', photo: img(U+'WhatsApp-Image-2023-12-21-at-8.02.59-AM-e1703174673589-198x300.jpeg')},
  {group:'Meerut Zone Committee', name:'Mamta Tomar', role:'Coordinator', desig:'Housewife', addr:'Meerut', photo: img(U+'WhatsApp-Image-2023-12-21-at-8.02.35-AM-e1703174808535-239x300.jpeg')},
  {group:'Meerut Zone Committee', name:'Shailly Mittal', role:'Secretary', addr:'Meerut', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.59.14-AM-e1703174478163-300x261.jpeg')},
  {group:'Meerut Zone Committee', name:'Seema Rathor', role:'Treasurer', photo: img(U+'WhatsApp-Image-2023-12-20-at-11.39.29-PM-1-e1703174242135-900x1024.jpeg')},
  // Meerut District Committee
  {group:'Meerut District Committee', name:'Sujata', role:'Coordinator', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.47.04-AM-2-e1703174115475-300x241.jpeg')},
  {group:'Meerut District Committee', name:'Anupam', role:'Vice Chairperson', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.47.04-AM-1-1-e1703174006857-281x300.jpeg')},
  {group:'Meerut District Committee', name:'Anuradha', role:'Secretary', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.47.04-AM-1-e1703173875792-300x264.jpeg')},
  {group:'Meerut District Committee', name:'Meenakshi', role:'Treasurer', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.45.40-AM-e1703173704374-300x228.jpeg')},
  {group:'Meerut District Committee', name:'Krishna', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.43.09-AM-e1703173485420-220x300.jpeg')},
  {group:'Meerut District Committee', name:'Deepa', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-21-at-7.43.49-AM-e1703173561953-278x300.jpeg')},
  // Moradabad Committee
  {group:'Moradabad Committee', name:'Unesh', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-6.52.34-AM-e1703257578194-286x300.jpeg')},
  {group:'Moradabad Committee', name:'Krishna Saini', role:'Member', video:'https://youtu.be/IqykXhfTGmY', photo: img(U+'WhatsApp-Image-2023-12-22-at-6.49.29-AM-e1703257829306-300x241.jpeg')},
  {group:'Moradabad Committee', name:'Beena Yadav', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.04.02-AM-e1703257998884-300x249.jpeg')},
  {group:'Moradabad Committee', name:'Priti Arya', role:'Member', video:'https://youtu.be/7ReE3XlLlAA', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.04.55-AM-e1703258996662-300x253.jpeg')},
  {group:'Moradabad Committee', name:'Shraddha Dixit', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.29.23-AM-e1703259254991-300x229.jpeg')},
  {group:'Moradabad Committee', name:'Soni Gupta', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.31.50-AM-e1703259464578-300x203.jpeg')},
  {group:'Moradabad Committee', name:'Luxmi Gupta', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.38.48-AM-e1703259710204-300x289.jpeg')},
  {group:'Moradabad Committee', name:'Soni Rastogi', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.43.01-AM-e1703259848891-300x255.jpeg')},
  {group:'Moradabad Committee', name:'Babita Goel', role:'Member', video:'https://youtu.be/oSlHwMF4ReI', photo: img(U+'WhatsApp-Image-2023-12-22-at-7.45.01-AM-e1703260006250-300x221.jpeg')},
  {group:'Moradabad Committee', name:'Nilima Agarwal', role:'Member', photo: img(U+'WhatsApp-Image-2023-12-23-at-7.01.25-AM-e1703344285527-300x264.jpeg')},
  {group:'Moradabad Committee', name:'Bhavana Verma', role:'Member', video:'https://youtu.be/ar_BO-MG2_M', photo: img(U+'WhatsApp-Image-2023-12-23-at-7.01.05-AM-e1703344482289-300x214.jpeg')},
  {group:'Moradabad Committee', name:'Monika Vishnoi', role:'Member', video:'https://youtu.be/5D7aEZzidMA', photo: img(U+'WhatsApp-Image-2023-12-27-at-7.32.48-PM-300x244.jpeg')},
];

const data = {
  site: {
    name: 'The Golden Bird Charitable Trust',
    logo: BASE+'/wp-content/uploads/2023/12/7111ecd5-bd8f-495e-b659-07759b7f7e9c-167x167.jpg',
    facebook: 'https://www.facebook.com/profile.php?id=100071112498663',
    youtube: 'https://youtube.com/@TheGoldenBirdCharitableT-gq9yp',
    dmcaEmail: 'panwarbdn1@gmaill.com',
  },
  events,
  members,
  danceGroups: ['Classical','Semi Classical','Freestyle (Bollywood/Tollywood)','Indian Folk','Western','Contemporary'],
  ageGroups: ['1-4','4-6','6-8','8-10','10-12','12-14','14-16','16-18','18-21','21-35','35+'],
};

fs.writeFileSync(path.join(__dirname,'src','data.js'),
  '/* Auto-generated site data for The Golden Bird Charitable Trust */\nexport const SITE_DATA = '+JSON.stringify(data,null,2)+';\nexport default SITE_DATA;\n');
console.log('events:', events.length, '| members:', members.length, '| with photo:', members.filter(m=>m.photo).length, '| no photo:', members.filter(m=>!m.photo).length);
console.log('sample event:', JSON.stringify({id:events[0].id,title:events[0].title,date:events[0].date,gallery:events[0].gallery.length}));
