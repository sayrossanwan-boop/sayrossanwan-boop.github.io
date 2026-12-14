/* DOOFEN catalog — SHARED by hdd.html at cart.html. I-edit ang games DITO. */
/* ============================================================
   EDIT DITO
   1) CAPACITIES — gb, label, price (number lang), popular(true/false)
   2) RESERVE_PCT — % nakareserba sa system (hal. 10)
   3) GAMES — title, gb, plat ("PC"/"PS"/"Both"), genre, steam (Steam App ID)
        genre = ipapakitang tag sa cover (hal. "RPG", "Action",
                "Racing", "Fighting", "Sports", "Shooter", "Horror",
                "Open World", "Indie", "Co-op", "Sandbox").
        steam = numero sa Steam URL (store.steampowered.com/app/XXXXXX).
                Auto-load ang cover mula Steam. Iwanan "" kung wala —
                lalabas ang pangalan bilang placeholder.
   ============================================================ */
var CAPACITIES = [
  { gb:500,  label:"500 GB", price:1999, popular:false },   // PLACEHOLDER prices
  { gb:1000, label:"1 TB",   price:2999, popular:true  },
  { gb:2000, label:"2 TB",   price:3999, popular:false }
];
var RESERVE_PCT = 10;
var GAMES = [
  {title:"Grand Theft Auto V", gb:110, plat:"Both", genre:"Open World", steam:"271590"},
  {title:"Red Dead Redemption 2", gb:120, plat:"Both", genre:"Open World", steam:"1174180"},
  {title:"Elden Ring", gb:60, plat:"Both", genre:"RPG", steam:"1245620"},
  {title:"God of War (2018)", gb:70, plat:"Both", genre:"RPG", steam:"1593500"},
  {title:"God of War Ragnarök", gb:120, plat:"Both", genre:"RPG", steam:"2322010"},
  {title:"Cyberpunk 2077", gb:70, plat:"Both", genre:"RPG", steam:"1091500"},
  {title:"Marvel's Spider-Man Remastered", gb:75, plat:"Both", genre:"Action", steam:"1817070"},
  {title:"Marvel's Spider-Man 2", gb:140, plat:"PS", genre:"Action", steam:"2651280"},
  {title:"Hogwarts Legacy", gb:85, plat:"Both", genre:"RPG", steam:"990080"},
  {title:"The Witcher 3: Wild Hunt", gb:50, plat:"Both", genre:"RPG", steam:"292030"},
  {title:"Forza Horizon 5", gb:110, plat:"PC", genre:"Racing", steam:"1551360"},
  {title:"Resident Evil 4 Remake", gb:67, plat:"Both", genre:"Horror", steam:"2050650"},
  {title:"Resident Evil Village", gb:50, plat:"Both", genre:"Horror", steam:"1196590"},
  {title:"Call of Duty: Black Ops Cold War", gb:100, plat:"Both", genre:"Shooter", steam:""},
  {title:"Need for Speed Heat", gb:40, plat:"Both", genre:"Racing", steam:"1222680"},
  {title:"EA Sports FC 25", gb:100, plat:"Both", genre:"Sports", steam:"2669320"},
  {title:"NBA 2K24", gb:150, plat:"Both", genre:"Sports", steam:"2338770"},
  {title:"Tekken 8", gb:100, plat:"Both", genre:"Fighting", steam:"1778820"},
  {title:"Mortal Kombat 1", gb:140, plat:"Both", genre:"Fighting", steam:"1971870"},
  {title:"Assassin's Creed Valhalla", gb:90, plat:"Both", genre:"RPG", steam:"2208920"},
  {title:"Horizon Zero Dawn", gb:70, plat:"Both", genre:"RPG", steam:"1151640"},
  {title:"Horizon Forbidden West", gb:140, plat:"Both", genre:"RPG", steam:"2420110"},
  {title:"Ghost of Tsushima", gb:75, plat:"Both", genre:"Action", steam:"2215430"},
  {title:"Sekiro: Shadows Die Twice", gb:25, plat:"Both", genre:"Action", steam:"814380"},
  {title:"Dark Souls III", gb:30, plat:"Both", genre:"RPG", steam:"374320"},
  {title:"Dragon Ball: Sparking! ZERO", gb:25, plat:"Both", genre:"Fighting", steam:"1790600"},
  {title:"Naruto X Boruto: Ultimate Ninja Storm Connections", gb:30, plat:"Both", genre:"Fighting", steam:"2308100"},
  {title:"Far Cry 6", gb:60, plat:"Both", genre:"Shooter", steam:"2369390"},
  {title:"Watch Dogs: Legion", gb:45, plat:"Both", genre:"Action", steam:"2239550"},
  {title:"It Takes Two", gb:50, plat:"Both", genre:"Co-op", steam:"1426210"},
  {title:"Minecraft", gb:2, plat:"PC", genre:"Sandbox", steam:""},
  {title:"Stardew Valley", gb:1, plat:"PC", genre:"Indie", steam:"413150"},
  {title:"Hollow Knight", gb:9, plat:"PC", genre:"Indie", steam:"367520"},
  {title:"Spider-Man: Miles Morales", gb:75, plat:"Both", genre:"Action", steam:"1817190"},
  {title:"Call of Duty: Modern Warfare III", gb:150, plat:"Both", genre:"Shooter", steam:"2519060"},
  {title:"Mortal Kombat 11", gb:50, plat:"Both", genre:"Fighting", steam:"976310"}
];
/* ============================================================ */

var CDN="https://cdn.cloudflare.steamstatic.com/steam/apps/";
var PESO="₱";
function money(n){return PESO+Number(n).toLocaleString('en-PH');}
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
function $(i){return document.getElementById(i);}
function coverChain(appid){if(!appid)return[];return[CDN+appid+"/library_600x900.jpg",CDN+appid+"/header.jpg",CDN+appid+"/capsule_616x353.jpg"];}
function nextCover(img){
  var chain=JSON.parse(img.getAttribute('data-chain')||'[]'); var i=+img.getAttribute('data-i')+1;
  if(i<chain.length){img.setAttribute('data-i',i);img.src=chain[i];}
  else{var ph=document.createElement('div');ph.className='ph';ph.textContent=img.alt;img.parentNode.appendChild(ph);img.remove();}
}

GAMES.forEach(function(g,i){g.id="g"+i;});
