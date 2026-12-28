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
  { gb:320,  label:"320 GB", price:999,  popular:false, soldout:true },
  { gb:500,  label:"500 GB", price:1599, popular:false, usable:460 },
  { gb:1000, label:"1 TB",   price:2599, popular:false, usable:925, soldout:true },
  { gb:2000, label:"2 TB",   price:3999, popular:true }
];
var RESERVE_PCT = 10;
var GAMES = [
  {title:"Grand Theft Auto VI", gb:220, plat:"Both", genre:"Open World", steam:"", img:"/img/covers/gta-vi.webp?v=2"},
  {title:"007 First Light", gb:53.6, plat:"Both", genre:"Action", steam:"3768760", img:"https://upload.wikimedia.org/wikipedia/en/thumb/2/2b/007_First_Light_%282026%29_cover.jpg/250px-007_First_Light_%282026%29_cover.jpg"},
  {title:"A Plague Tale: Requiem", gb:47.3, plat:"Both", genre:"Adventure", steam:"1182900", img:""},
  {title:"A Way Out", gb:20.6, plat:"Both", genre:"Co-op", steam:"1222700", img:""},
  {title:"Alan Wake Remastered", gb:37.9, plat:"Both", genre:"Horror", steam:"1449850", img:""},
  {title:"Arma 3", gb:151.6, plat:"Both", genre:"Shooter", steam:"107410", img:""},
  {title:"Assassin's Creed Brotherhood", gb:7.2, plat:"Both", genre:"Action", steam:"48190", img:""},
  {title:"Assassin's Creed III", gb:39.2, plat:"Both", genre:"Action", steam:"911400", img:""},
  {title:"Assassin's Creed IV: Black Flag", gb:26.0, plat:"Both", genre:"Action", steam:"242050", img:""},
  {title:"Assassin's Creed Revelations", gb:6.4, plat:"Both", genre:"Action", steam:"201870", img:""},
  {title:"Assassin's Creed Shadows", gb:175.1, plat:"Both", genre:"Open World", steam:"3159330", img:""},
  {title:"Attack on Titan 3", gb:118.5, plat:"Both", genre:"Action", steam:"601050", img:""},
  {title:"Batman: Arkham Knight", gb:52.1, plat:"Both", genre:"Action", steam:"208650", img:""},
  {title:"Battlefield 4", gb:68.4, plat:"Both", genre:"Shooter", steam:"1238860", img:""},
  {title:"Battlefield 6", gb:50.6, plat:"Both", genre:"Shooter", steam:"2807960", img:"/img/covers/battlefield-6.webp"},
  {title:"Black Myth: Wukong", gb:139.8, plat:"Both", genre:"RPG", steam:"2358720", img:""},
  {title:"Borderlands 4", gb:189.4, plat:"Both", genre:"Shooter", steam:"1285190", img:""},
  {title:"Bully: Scholarship Edition", gb:4.4, plat:"Both", genre:"Open World", steam:"", img:"/img/covers/bully.webp"},
  {title:"Call of Duty 4: Modern Warfare", gb:6.5, plat:"Both", genre:"Shooter", steam:"7940", img:""},
  {title:"Call of Duty: Black Ops 6", gb:48.3, plat:"Both", genre:"Shooter", steam:"4384550", img:"https://upload.wikimedia.org/wikipedia/en/thumb/c/c9/Call_of_Duty_Black_Ops_6_Key_Art.png/250px-Call_of_Duty_Black_Ops_6_Key_Art.png"},
  {title:"Call of Duty: Ghosts", gb:29.7, plat:"Both", genre:"Shooter", steam:"209160", img:""},
  {title:"Call of Duty: Modern Warfare 2 Remastered", gb:64.8, plat:"Both", genre:"Shooter", steam:"1328630", img:"https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Call_of_Duty_Modern_Warfare_2_%282009%29_cover.png/250px-Call_of_Duty_Modern_Warfare_2_%282009%29_cover.png"},
  {title:"Call of Duty: Modern Warfare 3 - Defiance", gb:17.1, plat:"Both", genre:"Shooter", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/c/c3/MW3_Defiance.jpg/250px-MW3_Defiance.jpg"},
  {title:"Call of Duty: Modern Warfare Campaign (2019)", gb:197.8, plat:"Both", genre:"Shooter", steam:"2000950", img:""},
  {title:"Call of Duty: Modern Warfare II (Green)", gb:31.6, plat:"Both", genre:"Shooter", steam:"3595230", img:"https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Call_of_Duty_Modern_Warfare_II_Key_Art.jpg/250px-Call_of_Duty_Modern_Warfare_II_Key_Art.jpg"},
  {title:"Call of Duty: Modern Warfare III (2023)", gb:57.9, plat:"Both", genre:"Shooter", steam:"3595270", img:"https://upload.wikimedia.org/wikipedia/en/thumb/f/f6/MWIII_Cover_Art.png/250px-MWIII_Cover_Art.png"},
  {title:"Call of Duty: Modern Warfare IV (2026)", gb:71.1, plat:"Both", genre:"Shooter", steam:"4435490", img:"/img/covers/cod-mw4.webp"},
  {title:"CONTROL: Resonant", gb:104.5, plat:"Both", genre:"Action", steam:"870780", img:""},
  {title:"Crimson Desert", gb:130.4, plat:"Both", genre:"RPG", steam:"3321460", img:""},
  {title:"Cyberpunk 2077", gb:152.3, plat:"Both", genre:"RPG", steam:"1091500", img:""},
  {title:"Days Gone", gb:59.8, plat:"Both", genre:"Open World", steam:"1259420", img:""},
  {title:"Demon Slayer: The Hinokami Chronicles", gb:24.6, plat:"Both", genre:"Fighting", steam:"1346840", img:"/img/covers/demon-slayer-1.webp"},
  {title:"Demon Slayer: The Hinokami Chronicles 2", gb:25.1, plat:"Both", genre:"Fighting", steam:"2928600", img:""},
  {title:"Devil May Cry 4", gb:7.2, plat:"Both", genre:"Action", steam:"329050", img:""},
  {title:"Devil May Cry 5", gb:37.4, plat:"Both", genre:"Action", steam:"601150", img:""},
  {title:"DIRT 5", gb:38.9, plat:"Both", genre:"Racing", steam:"1038250", img:""},
  {title:"Dragon Ball: Xenoverse 2", gb:28.9, plat:"Both", genre:"Fighting", steam:"454650", img:""},
  {title:"Dying Light: The Beast", gb:59.0, plat:"Both", genre:"Horror", steam:"3008130", img:""},
  {title:"Euro Truck Simulator 2", gb:31.3, plat:"Both", genre:"Sandbox", steam:"227300", img:""},
  {title:"Far Cry 6", gb:131.2, plat:"Both", genre:"Open World", steam:"2369390", img:""},
  {title:"Final Fantasy VII Rebirth", gb:153.7, plat:"Both", genre:"RPG", steam:"2909400", img:""},
  {title:"Final Fantasy VII Remake", gb:94.4, plat:"Both", genre:"RPG", steam:"1462040", img:""},
  {title:"Forza Horizon 6", gb:158.4, plat:"Both", genre:"Racing", steam:"", img:"/img/covers/forza-horizon-6.webp"},
  {title:"Ghost of Tsushima Director's Cut", gb:66.4, plat:"Both", genre:"Open World", steam:"2215430", img:""},
  {title:"God of War", gb:61.8, plat:"Both", genre:"Action", steam:"1593500", img:""},
  {title:"God of War III Remastered", gb:45.7, plat:"Both", genre:"Action", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/8/8b/God_of_War_III_cover_art.jpg/250px-God_of_War_III_cover_art.jpg"},
  {title:"God of War Ragnarök", gb:175.9, plat:"Both", genre:"Action", steam:"2322010", img:""},
  {title:"Grand Theft Auto IV", gb:22, plat:"Both", genre:"Open World", steam:"12210", img:""},
  {title:"Grand Theft Auto V (Enhanced)", gb:110, plat:"Both", genre:"Open World", steam:"3240220", img:""},
  {title:"Grand Theft Auto V (Legacy)", gb:95, plat:"Both", genre:"Open World", steam:"271590", img:"/img/covers/gta-v-legacy.webp"},
  {title:"Grand Theft Auto: The Trilogy – Definitive Edition", gb:45, plat:"Both", genre:"Open World", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/7/7f/Grand_Theft_Auto_-_The_Trilogy_-_The_Definitive_Edition.jpg/250px-Grand_Theft_Auto_-_The_Trilogy_-_The_Definitive_Edition.jpg"},
  {title:"Left 4 Dead", gb:5.9, plat:"Both", genre:"Co-op", steam:"500", img:""},
  {title:"Left 4 Dead 2", gb:13.8, plat:"Both", genre:"Co-op", steam:"550", img:""},
  {title:"LEGO Batman: Legacy of the Dark Knight", gb:39.3, plat:"Both", genre:"Action", steam:"2215200", img:"https://upload.wikimedia.org/wikipedia/en/thumb/8/83/Lego_Batman_Legacy_of_the_Dark_Knight_cover_art.jpg/250px-Lego_Batman_Legacy_of_the_Dark_Knight_cover_art.jpg"},
  {title:"Mad Max", gb:33.4, plat:"Both", genre:"Open World", steam:"234140", img:""},
  {title:"Mafia: The Old Country", gb:45.6, plat:"Both", genre:"Action", steam:"1941540", img:""},
  {title:"Mario Kart World", gb:21.9, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/6/65/Mario_Kart_World_Cover_Artwork.png/250px-Mario_Kart_World_Cover_Artwork.png"},
  {title:"Marvel's Spider-Man 2", gb:137.5, plat:"Both", genre:"Action", steam:"2651280", img:""},
  {title:"Marvel's Spider-Man Remastered", gb:66.6, plat:"Both", genre:"Action", steam:"1817070", img:""},
  {title:"Marvel's Spider-Man: Miles Morales", gb:47.4, plat:"Both", genre:"Action", steam:"1817190", img:""},
  {title:"Max Payne 3: Complete Edition", gb:32.5, plat:"Both", genre:"Shooter", steam:"204100", img:""},
  {title:"Minecraft Dungeons", gb:5.2, plat:"Both", genre:"Action", steam:"1672970", img:""},
  {title:"Minecraft Legends", gb:10.5, plat:"Both", genre:"Action", steam:"1928870", img:""},
  {title:"Minecraft: Bedrock Edition", gb:1.4, plat:"Both", genre:"Sandbox", steam:"", img:"/img/covers/minecraft-bedrock.webp"},
  {title:"Minecraft: Story Mode", gb:5.9, plat:"Both", genre:"Adventure", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/0/04/Minecraft_Story_Mode_cover.jpeg"},
  {title:"Mortal Kombat 1", gb:162, plat:"Both", genre:"Fighting", steam:"1971870", img:""},
  {title:"Mortal Kombat 11", gb:135.8, plat:"Both", genre:"Fighting", steam:"976310", img:""},
  {title:"MotoGP 25", gb:24.5, plat:"Both", genre:"Racing", steam:"3077390", img:""},
  {title:"MotoGP 26", gb:28.5, plat:"Both", genre:"Racing", steam:"3875050", img:"https://upload.wikimedia.org/wikipedia/en/thumb/9/9c/MotoGP_26_PS5_Cover.jpg/250px-MotoGP_26_PS5_Cover.jpg"},
  {title:"Naruto x Boruto Ultimate Ninja Storm Connections", gb:29.2, plat:"Both", genre:"Fighting", steam:"1942660", img:"/img/covers/naruto-storm.webp"},
  {title:"NBA 2K27", gb:105.6, plat:"Both", genre:"Sports", steam:"4356430", img:"https://upload.wikimedia.org/wikipedia/en/thumb/2/20/NBA2K27_Standard_Cover.png/250px-NBA2K27_Standard_Cover.png"},
  {title:"Need for Speed Carbon: Collector's Edition", gb:5.1, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/a/a4/Need_for_Speed_Carbon_Game_Cover.jpg/250px-Need_for_Speed_Carbon_Game_Cover.jpg"},
  {title:"Need for Speed Heat", gb:33.8, plat:"Both", genre:"Racing", steam:"1222680", img:""},
  {title:"Need for Speed Payback", gb:27.1, plat:"Both", genre:"Racing", steam:"674940", img:"/img/covers/nfs-payback.webp"},
  {title:"Need for Speed Rivals", gb:10.7, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/e/e5/Need_for_Speed_Rivals_cover.jpg/250px-Need_for_Speed_Rivals_cover.jpg"},
  {title:"Need for Speed: Hot Pursuit", gb:7.2, plat:"Both", genre:"Racing", steam:"1328660", img:""},
  {title:"Need for Speed: Most Wanted (Black Edition)", gb:2.9, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Need_for_Speed_Most_Wanted_Box_Art.jpg/250px-Need_for_Speed_Most_Wanted_Box_Art.jpg"},
  {title:"Need for Speed: Most Wanted (Limited Edition)", gb:6.3, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/Need_for_Speed_Most_Wanted_Box_Art.jpg/250px-Need_for_Speed_Most_Wanted_Box_Art.jpg"},
  {title:"Need for Speed: Underground", gb:2.1, plat:"Both", genre:"Racing", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/5/52/Need_for_Speed_Underground_cover.jpg/250px-Need_for_Speed_Underground_cover.jpg"},
  {title:"Onimusha: Way of the Sword", gb:57.9, plat:"Both", genre:"Action", steam:"2638890", img:""},
  {title:"Phantom Blade Zero", gb:143.0, plat:"Both", genre:"Action", steam:"4115450", img:"https://upload.wikimedia.org/wikipedia/en/thumb/4/41/Phantom_Blade_Zero_cover_art.jpg/250px-Phantom_Blade_Zero_cover_art.jpg"},
  {title:"Plants vs. Zombies: Replanted", gb:1.6, plat:"Both", genre:"Sandbox", steam:"3654560", img:"https://upload.wikimedia.org/wikipedia/en/thumb/9/9d/Plants_vs._Zombies_Replanted_cover.jpg/250px-Plants_vs._Zombies_Replanted_cover.jpg"},
  {title:"PRAGMATA", gb:34.8, plat:"Both", genre:"Action", steam:"3357650", img:"https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Pragmata_cover.jpg/250px-Pragmata_cover.jpg"},
  {title:"Prototype", gb:5.8, plat:"Both", genre:"Open World", steam:"10150", img:"/img/covers/prototype.webp"},
  {title:"Prototype 2", gb:9.9, plat:"Both", genre:"Open World", steam:"251870", img:"/img/covers/prototype-2.webp"},
  {title:"Red Dead Redemption", gb:9.6, plat:"Both", genre:"Open World", steam:"2668510", img:""},
  {title:"Red Dead Redemption 2", gb:108.2, plat:"Both", genre:"Open World", steam:"1174180", img:""},
  {title:"Resident Evil 4 Remake", gb:70.6, plat:"Both", genre:"Horror", steam:"2050650", img:""},
  {title:"Resident Evil Requiem", gb:76.0, plat:"Both", genre:"Horror", steam:"3764200", img:"https://upload.wikimedia.org/wikipedia/en/thumb/1/15/Resident_Evil_Requiem_Cover_Art.jpg/250px-Resident_Evil_Requiem_Cover_Art.jpg"},
  {title:"Silent Hill f", gb:48.7, plat:"Both", genre:"Horror", steam:"2947440", img:""},
  {title:"Sleeping Dogs: Definitive Edition", gb:16.5, plat:"Both", genre:"Open World", steam:"307690", img:""},
  {title:"TEKKEN 8", gb:125.0, plat:"Both", genre:"Fighting", steam:"1778820", img:""},
  {title:"The Blood of Dawnwalker", gb:54.5, plat:"Both", genre:"RPG", steam:"3751260", img:"https://upload.wikimedia.org/wikipedia/en/thumb/8/8c/The_Blood_of_Dawnwalker_cover_art.jpg/250px-The_Blood_of_Dawnwalker_cover_art.jpg"},
  {title:"The Last of Us Part I", gb:80.7, plat:"Both", genre:"Action", steam:"1888930", img:""},
  {title:"The Last of Us Part II Remastered", gb:116.9, plat:"Both", genre:"Action", steam:"2531310", img:""},
  {title:"The Legend of Zelda: Ocarina of Time", gb:24.1, plat:"Both", genre:"Adventure", steam:"", img:"https://upload.wikimedia.org/wikipedia/en/thumb/5/57/The_Legend_of_Zelda_Ocarina_of_Time.jpg/250px-The_Legend_of_Zelda_Ocarina_of_Time.jpg"},
  {title:"Undisputed", gb:17.1, plat:"Both", genre:"Sports", steam:"1451190", img:""},
  {title:"Unravel Two", gb:7.3, plat:"Both", genre:"Indie", steam:"1225570", img:""},
  {title:"Watch Dogs 2", gb:25.1, plat:"Both", genre:"Open World", steam:"447040", img:""},
  {title:"World War Z", gb:40.5, plat:"Both", genre:"Co-op", steam:"699130", img:""},
  {title:"Killing Floor 3", gb:17.4, plat:"Both", genre:"Co-op", steam:"", img:""},
  {title:"MX vs ATV Legends", gb:52.1, plat:"Both", genre:"Racing", steam:"", img:""},
  {title:"Naruto to Boruto: Shinobi Striker", gb:27.8, plat:"Both", genre:"Fighting", steam:"", img:""},
  {title:"Resonance: A Plague Tale Legacy", gb:75.9, plat:"PC", genre:"Adventure", steam:"", img:""},
  {title:"WUCHANG: Fallen Feathers", gb:45.4, plat:"Both", genre:"RPG", steam:"2277560", img:"/img/covers/wuchang.webp"},
  {title:"WWE 2K25", gb:97.3, plat:"Both", genre:"Sports", steam:"2878960", img:""},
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
