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
  {title:"Grand Theft Auto VI", gb:220, plat:"Both", genre:"Open World", steam:""},
  {title:"Grand Theft Auto V (Legacy & Enhanced)", gb:110, plat:"Both", genre:"Open World", steam:"271590"},
  {title:"Grand Theft Auto IV", gb:22, plat:"Both", genre:"Open World", steam:"12210"},
  {title:"Grand Theft Auto: The Trilogy – Definitive Edition", gb:45, plat:"Both", genre:"Open World", steam:""},
  {title:"007 First Light", gb:53.3, plat:"Both", genre:"Action", steam:""},
  {title:"A Plague Tale: Requiem", gb:47.2, plat:"Both", genre:"Adventure", steam:"1182900"},
  {title:"A Way Out", gb:20.7, plat:"Both", genre:"Co-op", steam:"1222700"},
  {title:"Alan Wake Remastered", gb:37.8, plat:"Both", genre:"Horror", steam:""},
  {title:"Arma 3", gb:151, plat:"Both", genre:"Shooter", steam:"107410"},
  {title:"Assassin's Creed Brotherhood", gb:7.14, plat:"Both", genre:"Action", steam:"48190"},
  {title:"Assassin's Creed III", gb:39.2, plat:"Both", genre:"Action", steam:""},
  {title:"Assassin's Creed IV: Black Flag", gb:25.9, plat:"Both", genre:"Action", steam:"242050"},
  {title:"Assassin's Creed Revelations", gb:6.38, plat:"Both", genre:"Action", steam:"201870"},
  {title:"Assassin's Creed Shadows", gb:178, plat:"Both", genre:"Open World", steam:""},
  {title:"Attack on Titan 3", gb:118, plat:"Both", genre:"Action", steam:""},
  {title:"Batman: Arkham Knight", gb:52, plat:"Both", genre:"Action", steam:"208650"},
  {title:"Battlefield 4", gb:68.4, plat:"Both", genre:"Shooter", steam:"1238860"},
  {title:"Battlefield 6", gb:50.6, plat:"Both", genre:"Shooter", steam:""},
  {title:"Black Myth: Wukong", gb:139, plat:"Both", genre:"RPG", steam:"2358720"},
  {title:"Borderlands 4", gb:189, plat:"Both", genre:"Shooter", steam:""},
  {title:"Bully: Scholarship Edition", gb:4.36, plat:"Both", genre:"Open World", steam:""},
  {title:"Call of Duty: Ghosts", gb:29.6, plat:"Both", genre:"Shooter", steam:"209160"},
  {title:"Call of Duty: Modern Warfare 2 Remastered", gb:64.8, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty 4: Modern Warfare", gb:6.44, plat:"Both", genre:"Shooter", steam:"7940"},
  {title:"Call of Duty: Black Ops 6", gb:48.1, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty: Modern Warfare 3 - Defiance", gb:17.1, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty: Modern Warfare Campaign (2019)", gb:197, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty: Modern Warfare II (Green)", gb:31.6, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty: Modern Warfare III (2023)", gb:57.9, plat:"Both", genre:"Shooter", steam:""},
  {title:"Call of Duty: Modern Warfare IV (2026)", gb:71.1, plat:"Both", genre:"Shooter", steam:""},
  {title:"CONTROL: Resonant", gb:104, plat:"Both", genre:"Action", steam:"870780"},
  {title:"Crimson Desert", gb:130, plat:"Both", genre:"RPG", steam:""},
  {title:"Cyberpunk 2077", gb:152, plat:"Both", genre:"RPG", steam:"1091500"},
  {title:"Days Gone", gb:59.7, plat:"Both", genre:"Open World", steam:"1259420"},
  {title:"Demon Slayer: The Hinokami Chronicles", gb:24.6, plat:"Both", genre:"Fighting", steam:"1346840"},
  {title:"Demon Slayer: The Hinokami Chronicles 2", gb:25.1, plat:"Both", genre:"Fighting", steam:""},
  {title:"Devil May Cry 4", gb:7.23, plat:"Both", genre:"Action", steam:"329050"},
  {title:"Devil May Cry 5", gb:37.4, plat:"Both", genre:"Action", steam:"601150"},
  {title:"DIRT 5", gb:38.8, plat:"Both", genre:"Racing", steam:""},
  {title:"Dragon Ball: Xenoverse 2", gb:28.8, plat:"Both", genre:"Fighting", steam:"454650"},
  {title:"Dying Light: The Beast", gb:59, plat:"Both", genre:"Horror", steam:""},
  {title:"Euro Truck Simulator 2", gb:31.2, plat:"Both", genre:"Sandbox", steam:"227300"},
  {title:"Far Cry 6", gb:131, plat:"Both", genre:"Open World", steam:""},
  {title:"Final Fantasy VII Rebirth", gb:153, plat:"Both", genre:"RPG", steam:"2909400"},
  {title:"Final Fantasy VII Remake", gb:94.4, plat:"Both", genre:"RPG", steam:"1462040"},
  {title:"Forza Horizon 6", gb:158, plat:"Both", genre:"Racing", steam:""},
  {title:"Ghost of Tsushima Director's Cut", gb:66.3, plat:"Both", genre:"Open World", steam:"2215430"},
  {title:"God of War", gb:61.7, plat:"Both", genre:"Action", steam:"1593500"},
  {title:"God of War III Remastered", gb:50.8, plat:"Both", genre:"Action", steam:""},
  {title:"God of War Ragnarök", gb:175, plat:"Both", genre:"Action", steam:"2322010"},
  {title:"Left 4 Dead", gb:5.92, plat:"Both", genre:"Co-op", steam:"500"},
  {title:"Left 4 Dead 2", gb:13.7, plat:"Both", genre:"Co-op", steam:"550"},
  {title:"LEGO Batman: Legacy of the Dark Knight", gb:39.2, plat:"Both", genre:"Action", steam:""},
  {title:"Mad Max", gb:33.3, plat:"Both", genre:"Open World", steam:"234140"},
  {title:"Mafia: The Old Country", gb:45.5, plat:"Both", genre:"Action", steam:""},
  {title:"Mario Kart World", gb:21.9, plat:"Both", genre:"Racing", steam:""},
  {title:"Marvel's Spider-Man: Miles Morales", gb:47.4, plat:"Both", genre:"Action", steam:"1817190"},
  {title:"Marvel's Spider-Man 2", gb:137, plat:"Both", genre:"Action", steam:"2651280"},
  {title:"Marvel's Spider-Man Remastered", gb:66.5, plat:"Both", genre:"Action", steam:"1817070"},
  {title:"Max Payne 3: Complete Edition", gb:32.5, plat:"Both", genre:"Shooter", steam:"204100"},
  {title:"Minecraft: Bedrock Edition", gb:1.39, plat:"Both", genre:"Sandbox", steam:""},
  {title:"Minecraft Dungeons", gb:5.18, plat:"Both", genre:"Action", steam:""},
  {title:"Minecraft Legends", gb:10.5, plat:"Both", genre:"Action", steam:""},
  {title:"Minecraft: Story Mode", gb:5.94, plat:"Both", genre:"Adventure", steam:""},
  {title:"Mortal Kombat 1", gb:162, plat:"Both", genre:"Fighting", steam:"1971870"},
  {title:"Mortal Kombat 11", gb:135, plat:"Both", genre:"Fighting", steam:"976310"},
  {title:"MotoGP 25", gb:24.5, plat:"Both", genre:"Racing", steam:""},
  {title:"MotoGP 26", gb:28.5, plat:"Both", genre:"Racing", steam:""},
  {title:"Naruto x Boruto Ultimate Ninja Storm Connections", gb:29.2, plat:"Both", genre:"Fighting", steam:"1942660"},
  {title:"NBA 2K27", gb:104, plat:"Both", genre:"Sports", steam:""},
  {title:"Need for Speed Carbon: Collector's Edition", gb:5.1, plat:"Both", genre:"Racing", steam:""},
  {title:"Need for Speed Heat", gb:33.8, plat:"Both", genre:"Racing", steam:"1222680"},
  {title:"Need for Speed: Hot Pursuit", gb:7.19, plat:"Both", genre:"Racing", steam:""},
  {title:"Need for Speed: Most Wanted (Black Edition)", gb:2.86, plat:"Both", genre:"Racing", steam:""},
  {title:"Need for Speed: Most Wanted (Limited Edition)", gb:6.29, plat:"Both", genre:"Racing", steam:""},
  {title:"Need for Speed Payback", gb:27, plat:"Both", genre:"Racing", steam:"674940"},
  {title:"Need for Speed Rivals", gb:10.7, plat:"Both", genre:"Racing", steam:""},
  {title:"Need for Speed: Underground", gb:2.05, plat:"Both", genre:"Racing", steam:""},
  {title:"Onimusha: Way of the Sword", gb:58, plat:"Both", genre:"Action", steam:""},
  {title:"Phantom Blade Zero", gb:142, plat:"Both", genre:"Action", steam:""},
  {title:"Plants vs. Zombies: Replanted", gb:1.58, plat:"Both", genre:"Sandbox", steam:""},
  {title:"PRAGMATA", gb:34.8, plat:"Both", genre:"Action", steam:""},
  {title:"Prototype", gb:5.77, plat:"Both", genre:"Open World", steam:""},
  {title:"Prototype 2", gb:9.89, plat:"Both", genre:"Open World", steam:""},
  {title:"Red Dead Redemption", gb:9.62, plat:"Both", genre:"Open World", steam:"2668510"},
  {title:"Red Dead Redemption 2", gb:108, plat:"Both", genre:"Open World", steam:"1174180"},
  {title:"Resident Evil 4 Remake", gb:70.6, plat:"Both", genre:"Horror", steam:"2050650"},
  {title:"Resident Evil Requiem", gb:77, plat:"Both", genre:"Horror", steam:""},
  {title:"Silent Hill f", gb:48.7, plat:"Both", genre:"Horror", steam:""},
  {title:"Sleeping Dogs: Definitive Edition", gb:16.5, plat:"Both", genre:"Open World", steam:"307690"},
  {title:"TEKKEN 8", gb:124, plat:"Both", genre:"Fighting", steam:"1778820"},
  {title:"The Blood of Dawnwalker", gb:54.5, plat:"Both", genre:"RPG", steam:""},
  {title:"The Last of Us Part I", gb:82.6, plat:"Both", genre:"Action", steam:"1888930"},
  {title:"The Last of Us Part II Remastered", gb:116, plat:"Both", genre:"Action", steam:""},
  {title:"The Legend of Zelda: Ocarina of Time", gb:24, plat:"Both", genre:"Adventure", steam:""},
  {title:"Undisputed", gb:17.1, plat:"Both", genre:"Sports", steam:""},
  {title:"Unravel Two", gb:7.27, plat:"Both", genre:"Indie", steam:""},
  {title:"Watch Dogs 2", gb:25, plat:"Both", genre:"Open World", steam:""},
  {title:"World War Z", gb:40.5, plat:"Both", genre:"Co-op", steam:"699130"},
  {title:"WUCHANG: Fallen Feathers", gb:45.4, plat:"Both", genre:"RPG", steam:""},
  {title:"WWE 2K25", gb:97.3, plat:"Both", genre:"Sports", steam:""},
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
