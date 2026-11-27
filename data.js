// ============================================================
//  MY VINYL COLLECTION — DATA
//  Edit this file to add/remove records. Everything else
//  (pages, backgrounds, filtering) updates automatically.
//
//  Each artist has:
//    id      - unique slug (used in the URL)
//    name    - display name
//    genre   - one of the keys in GENRES below
//    era     - a theme key (drives the background) see ERA_THEMES
//    albums  - list of { title, tags, photo, cover }
//              tags: optional array, e.g. ["Orange Vinyl", "2LP"]
//              photo: optional path to YOUR OWN photo of the sleeve
//                     e.g. "images/thriller.jpg" (drop files in /images)
//              cover: optional pinned cover-art URL (verified album art).
//                     Priority order shown on screen:
//                       photo  >  cover  >  auto-fetched  >  title card
// ============================================================
(function () {

const GENRES = {
  pop:      { label: "Pop",          emoji: "🌟", accent: "#ff5db1" },
  kpop:     { label: "K-Pop",        emoji: "💜", accent: "#9b6bff" },
  raphiphop:{ label: "Rap / Hip-Hop",emoji: "🎤", accent: "#ffb43d" },
  rnb:      { label: "R&B / Soul",   emoji: "🩵", accent: "#36d1dc" },
  rock:     { label: "Rock",         emoji: "🎸", accent: "#ff4d4d" },
  alt:      { label: "Alt / Emo",    emoji: "🖤", accent: "#c0c0c0" },
};

// Era themes drive the per-artist background. Each is a CSS
// gradient + mood. You can reuse one across multiple artists.
const ERA_THEMES = {
  eighties:   { name: "80s Neon",        bg: "linear-gradient(135deg,#2b0a4a 0%,#7a1fa2 45%,#ff2d95 100%)", glow: "#ff2d95" },
  synthwave:  { name: "Synthwave",       bg: "linear-gradient(160deg,#0f0c29 0%,#302b63 50%,#24c6dc 120%)", glow: "#24c6dc" },
  y2k:        { name: "Y2K Shine",       bg: "linear-gradient(135deg,#ff9de3 0%,#a18cd1 60%,#8fd3ff 100%)", glow: "#ff9de3" },
  modernpop:  { name: "Modern Pop",      bg: "linear-gradient(140deg,#ff6a88 0%,#ff99ac 45%,#ffd2e0 100%)", glow: "#ff6a88" },
  kpopneon:   { name: "K-Pop Neon",      bg: "linear-gradient(135deg,#1f0038 0%,#6a00f4 50%,#ff00c8 100%)", glow: "#ff00c8" },
  kpopdream:  { name: "K-Pop Dream",     bg: "linear-gradient(150deg,#330867 0%,#30cfd0 100%)", glow: "#30cfd0" },
  goldenhiphop:{name: "Golden Hip-Hop",  bg: "linear-gradient(135deg,#1a1200 0%,#6b4b00 50%,#ffb43d 110%)", glow: "#ffb43d" },
  darkrap:    { name: "Dark Rap",        bg: "linear-gradient(140deg,#000000 0%,#2c003e 60%,#8e2de2 120%)", glow: "#8e2de2" },
  smoothrnb:  { name: "Smooth R&B",      bg: "linear-gradient(150deg,#02111b 0%,#0a4d68 55%,#36d1dc 120%)", glow: "#36d1dc" },
  afterdark:  { name: "After Dark",      bg: "linear-gradient(160deg,#000000 0%,#3a0000 55%,#ff1e1e 120%)", glow: "#ff1e1e" },
  classicrock:{ name: "Classic Rock",    bg: "linear-gradient(140deg,#1b1b1b 0%,#4a2b0a 55%,#d4af37 120%)", glow: "#d4af37" },
  arena80s:   { name: "80s Arena",       bg: "linear-gradient(135deg,#0b132b 0%,#3a506b 50%,#5bc0be 110%)", glow: "#5bc0be" },
  emo:        { name: "Emo Black Parade",bg: "linear-gradient(160deg,#000000 0%,#1a1a1a 50%,#6e0000 120%)", glow: "#b00000" },
  motown:     { name: "Motown Gold",     bg: "linear-gradient(140deg,#120d00 0%,#5e4400 55%,#ffd700 120%)", glow: "#ffd700" },
  dreampop:   { name: "Dream Pop",       bg: "linear-gradient(150deg,#2d0b4e 0%,#8e2de2 50%,#ff6fd1 120%)", glow: "#ff6fd1" },
};

const ARTISTS = [
  {
    id: "5sos", name: "5 Seconds of Summer", genre: "rock", era: "modernpop",
    albums: [
      { title: "Everyone's A Star!", tags: ["LP"] },
    ],
  },
  {
    id: "aespa", name: "aespa", genre: "kpop", era: "kpopneon",
    albums: [
      { title: "Armageddon", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/50/7e/e0/507ee09f-ccfd-1e3c-af90-ca5e92b1221b/00888735949869_Cover.jpg/600x600bb.jpg" },
      { title: "Lemonade", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/95/98/a0/9598a090-7948-5bf1-a6ac-7fde80d26874/888735955211_Cover.jpg/600x600bb.jpg" },
      { title: "Whiplash", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d5/c1/f5/d5c1f505-f588-775f-df05-c672a8ec22e9/888735949562_Cover.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "aha", name: "a-ha", genre: "pop", era: "eighties",
    albums: [
      { title: "Hunting High and Low", tags: ["Orange Vinyl"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0b/5b/69/0b5b6991-cd46-7222-fca7-680b17318721/603497888191.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "ariana-grande", name: "Ariana Grande", genre: "pop", era: "modernpop",
    albums: [
      { title: "Dangerous Woman", tags: ["2LP"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/12/5d/63/125d6389-2205-c77c-702c-8128e9020bd6/16UMGIM12432.rgb.jpg/600x600bb.jpg" },
      { title: "Eternal Sunshine", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/2e/88/88/2e8888ad-a0cf-eece-70a7-1ff81377a3ab/24UMGIM00198.rgb.jpg/600x600bb.jpg" },
      { title: "My Everything", tags: ["Lavender Split Vinyl"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/a5/39/86/a5398609-ad90-50d3-57ad-0f87a4df5ac4/14UMGIM28138.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "billie-eilish", name: "Billie Eilish", genre: "pop", era: "dreampop",
    albums: [
      { title: "Happier Than Ever", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/02/b7/6d/02b76dd3-4006-bc65-9f33-33b70a95222a/21UMGIM36684.rgb.jpg/600x600bb.jpg" },
      { title: "HIT ME HARD AND SOFT", tags: ["Yellow Eco Vinyl"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/92/9f/69/929f69f1-9977-3a44-d674-11f70c852d1b/24UMGIM36186.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "bon-jovi", name: "Bon Jovi", genre: "rock", era: "arena80s",
    albums: [
      { title: "Greatest Hits", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/9a/ed/d0/9aedd0b6-e815-9f20-19b8-58b93fa9b1d0/06UMGIM04503.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "bruno-mars", name: "Bruno Mars", genre: "pop", era: "modernpop",
    albums: [
      { title: "24K Magic", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e3/47/a0/e347a0cc-87ce-5d05-d560-176c7d48f66e/075679904119.jpg/600x600bb.jpg" },
      { title: "Doo-Wops & Hooligans", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/98/ae/c2/98aec2e1-3be4-0311-1b44-69348fc87abb/075679956484.jpg/600x600bb.jpg" },
      { title: "Unorthodox Jukebox", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/15/63/53/156353b8-d45b-a17d-f553-2d125aeb3cb3/075679957474.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "daniel-caesar", name: "Daniel Caesar", genre: "rnb", era: "smoothrnb",
    albums: [
      { title: "Freudian" },
    ],
  },
  {
    id: "ed-sheeran", name: "Ed Sheeran", genre: "pop", era: "modernpop",
    albums: [
      { title: "÷ (Divide)", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/15/e6/e8/15e6e8a4-4190-6a8b-86c3-ab4a51b88288/190295851286.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "harry-styles", name: "Harry Styles", genre: "pop", era: "y2k",
    albums: [
      { title: "Fine Line", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/2b/c4/c9/2bc4c9d4-3bc6-ab13-3f71-df0b89b173de/886448022213.jpg/600x600bb.jpg" },
      { title: "Harry's House", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/2a/19/fb/2a19fb85-2f70-9e44-f2a9-82abe679b88e/886449990061.jpg/600x600bb.jpg" },
      { title: "Harry Styles", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/3d/5e/aa/3d5eaaa3-9a86-c264-5cd5-7fac83f99a59/886446451978.jpg/600x600bb.jpg" },
      { title: "Kiss All the Time. Disco, Occasionally.", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/07/41/6a/07416a78-38b9-2d47-7ce8-8a52a44c510f/196874010112.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "kanye-west", name: "Kanye West", genre: "raphiphop", era: "darkrap",
    albums: [
      { title: "Donda", tags: ["4LP"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/cf/a7/f9/cfa7f9be-2d62-89a4-19bf-26276ab39f16/21UMGIM64738.rgb.jpg/600x600bb.jpg" },
      { title: "Graduation", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music128/v4/39/25/2d/39252d65-2d50-b991-0962-f7a98a761271/00602517483507.rgb.jpg/600x600bb.jpg" },
      { title: "My Beautiful Dark Twisted Fantasy", tags: ["3LP"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/37/da/7c/37da7cc5-2b6f-9bb8-30ba-8a8c3be3e16a/00602527584973.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "kendrick-lamar", name: "Kendrick Lamar", genre: "raphiphop", era: "darkrap",
    albums: [
      { title: "GNX", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/54/28/14/54281424-eece-0935-299d-fdd2ab403f92/24UM1IM28978.rgb.jpg/600x600bb.jpg" },
      { title: "good kid, m.A.A.d city", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/36/86/ec/3686ec99-dec4-0a01-8b74-2d8a9a0263a7/12UMGIM52988.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "kesha", name: "Kesha", genre: "pop", era: "y2k",
    albums: [
      { title: "Animal + Cannibal", tags: ["Anniversary Edition"] },
    ],
  },
  {
    id: "keshi", name: "keshi", genre: "rnb", era: "smoothrnb",
    albums: [
      { title: "always", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/12/ac/ba/12acba06-7ff6-8f44-28c4-add48b5132ee/20UMGIM56803.rgb.jpg/600x600bb.jpg" },
      { title: "bandaids", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/83/d7/8a/83d78a91-effe-ea4e-ec91-b40a550e6b87/20UMGIM13994.rgb.jpg/600x600bb.jpg" },
      { title: "GABRIEL", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/e2/de/98/e2de9860-b40b-e33f-f68e-ab8e0956a538/22UMGIM07345.rgb.jpg/600x600bb.jpg" },
      { title: "Requiem", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/69/c0/53/69c053da-2b43-08b2-f905-db51827b7e60/24UMGIM70300.rgb.jpg/600x600bb.jpg" },
      { title: "skeletons" },
    ],
  },
  {
    id: "lady-gaga", name: "Lady Gaga", genre: "pop", era: "kpopneon",
    albums: [
      { title: "MAYHEM" },
    ],
  },
  {
    id: "lauv", name: "Lauv", genre: "pop", era: "dreampop",
    albums: [
      { title: "how i'm feeling", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/cf/1e/eb/cf1eeb6a-0f86-c668-95b1-39991737d577/5056167172123_1.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "le-sserafim", name: "LE SSERAFIM", genre: "kpop", era: "kpopneon",
    albums: [
      { title: "CRAZY", tags: ["Hot Indie Exclusive Vinyl"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d0/e5/99/d0e59946-9744-c8da-ca3b-efb704bedb18/24UM1IM22005.rgb.jpg/600x600bb.jpg" },
      { title: "PUREFLOW" },
    ],
  },
  {
    id: "lisa", name: "LISA", genre: "kpop", era: "kpopneon",
    albums: [
      { title: "Alter Ego", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/88/f6/7f/88f67fd9-c010-e52a-d10e-f5781116b99a/196872937138.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "lorde", name: "Lorde", genre: "alt", era: "dreampop",
    albums: [
      { title: "Pure Heroine" },
    ],
  },
  {
    id: "michael-jackson", name: "Michael Jackson", genre: "pop", era: "motown",
    albums: [
      { title: "Bad", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/d5/5f/28/d55f28f4-610c-ee81-dc16-a01cda46bbc4/886443546264.jpg/600x600bb.jpg" },
      { title: "Off the Wall", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/0c/fe/a3/0cfea324-57c1-d530-5248-9bb591bbd7bf/074643574525.jpg/600x600bb.jpg" },
      { title: "Thriller", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/32/4f/fd/324ffda2-9e51-8f6a-0c2d-c6fd2b41ac55/074643811224.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "mcr", name: "My Chemical Romance", genre: "alt", era: "emo",
    albums: [
      { title: "The Black Parade", tags: ["20th Anniversary", "Hologram"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/7e/ac/69/7eac6998-7fa4-f1ab-9601-e8b791c736fa/mzi.fbpszunc.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "paramore", name: "Paramore", genre: "alt", era: "emo",
    albums: [
      { title: "Paramore", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music112/v4/dc/39/4c/dc394c96-9ced-28fe-d584-332551c02e6b/075679933065.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "queen", name: "Queen", genre: "rock", era: "classicrock",
    albums: [
      { title: "Greatest Hits I", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/b0/ca/05/b0ca05aa-29c9-4e01-5a16-f6fa06bce05c/602527594347.jpg/600x600bb.jpg" },
      { title: "Greatest Hits II", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/89/fc/1c/89fc1ce5-6b5a-5c74-288e-48b9c1e7c87d/602527594354.jpg/600x600bb.jpg" },
      { title: "Live Killers", tags: ["1979 Japanese Pressing", "Mint", "with Obi"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/f4/42/ae/f442aeba-0de2-f4b5-e5a0-75286bef1f6e/602527584232.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "rose", name: "ROSÉ", genre: "kpop", era: "kpopdream",
    albums: [
      { title: "rosie", tags: ["Vampirehollie Red Edition"] },
    ],
  },
  {
    id: "the-marias", name: "The Marías", genre: "alt", era: "dreampop",
    albums: [
      { title: "CINEMA", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/0b/67/3f/0b673fd4-5e49-fccd-6193-3076bef03f53/075679792389.jpg/600x600bb.jpg" },
      { title: "Submarine", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0b/4d/b6/0b4db6bd-2d40-55a5-1714-67f5c816294d/075679659644.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "the-weeknd", name: "The Weeknd", genre: "rnb", era: "afterdark",
    albums: [
      { title: "AFTER HOURS", tags: ["Clear/Red Splatter", "2LP"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/2b/b9/fe/2bb9fef5-d7f3-8345-25a9-db0e79fde4e4/20UMGIM11048.rgb.jpg/600x600bb.jpg" },
      { title: "Dawn FM", tags: ["Alternate Cover", "Silver Vinyl"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music116/v4/92/14/e3/9214e352-3322-3708-4903-cf5059c4985f/21UM1IM58861.rgb.jpg/600x600bb.jpg" },
      { title: "Starboy", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/b5/92/bb/b592bb72-52e3-e756-9b26-9f56d08f47ab/16UMGIM67864.rgb.jpg/600x600bb.jpg" },
      { title: "The Highlights", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/4b/ab/3c/4bab3c0d-ea9a-ad8e-4229-b1e73cad0283/21UMGIM06668.rgb.jpg/600x600bb.jpg" },
      { title: "Kiss Land", tags: ["Seafoam"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/1b/fe/ea/1bfeea22-0fd6-a2af-afa1-1db7ff9838e7/13UAAIM69536.rgb.jpg/600x600bb.jpg" },
      { title: "House Of Balloons" },
      { title: "My Dear Melancholy", tags: ["RSD"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/db/22/4e/db224ee0-b058-5d06-9a8c-fa10662bd58e/18UMGIM17205.rgb.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "tiffany-day", name: "Tiffany Day", genre: "pop", era: "dreampop",
    albums: [
      { title: "HALO", tags: ["Coke Bottle Clear Vinyl"] },
    ],
  },
  {
    id: "travis-scott", name: "Travis Scott", genre: "raphiphop", era: "darkrap",
    albums: [
      { title: "ASTROWORLD", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music125/v4/e7/49/8f/e7498f65-df8f-bead-d6e3-2a8d4d642a79/886447235317.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "twice", name: "TWICE", genre: "kpop", era: "kpopdream",
    albums: [
      { title: "This Is For", tags: ["World Tour"], cover: "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/23/27/0a/23270ab6-7191-9864-0228-0413879f45a4/8809928956664_Cover.jpg/600x600bb.jpg" },
    ],
  },
  {
    id: "wham", name: "Wham!", genre: "pop", era: "eighties",
    albums: [
      { title: "Make It Big", cover: "https://is1-ssl.mzstatic.com/image/thumb/Music115/v4/ee/49/ac/ee49accc-78bd-bcdb-1aff-c40c1ac3ccc4/074643959520.jpg/600x600bb.jpg" },
    ],
  },
];

// ------------------------------------------------------------
//  VINYL COLOR DETECTION
//  Figures out what color the actual record is, from its tags.
//  Shown as a spinning disc when you hover an album cover.
//  To force a color, add  color: "#hex"  (or a name) to an album.
// ------------------------------------------------------------
const VINYL_COLOR_MAP = [
  // keyword (lowercase)  ->  one or two colors for the disc
  { k: "red splatter",       c: ["#f2c9c9", "#e01e1e"] },
  { k: "clear/red splatter", c: ["#f2c9c9", "#e01e1e"] },
  { k: "lavender split",     c: ["#cbb6f5", "#6a4fd0"] },
  { k: "split",              c: ["#cbb6f5", "#6a4fd0"] },
  { k: "clear/red",          c: ["#f2c9c9", "#e01e1e"] },
  { k: "red",                c: ["#d81e1e"] },
  { k: "orange",             c: ["#ff7a18"] },
  { k: "lavender",           c: ["#b79cf0"] },
  { k: "yellow",         c: ["#f4d11a"] },
  { k: "silver",         c: ["#c9ccd1"] },
  { k: "seafoam",        c: ["#73e0c4"] },
  { k: "coke bottle",    c: ["#78b89a"] },
  { k: "clear",          c: ["#dfeaf2"] },
  { k: "hologram",       c: ["#9df", "#f9d", "#9fd"] }, // iridescent-ish
  { k: "indie exclusive",c: ["#ff4fa3"] },
];

// Returns { colors:[...], label } describing the vinyl disc, or null for standard black
function vinylColorFor(album) {
  if (album.color) {
    const arr = Array.isArray(album.color) ? album.color : [album.color];
    return { colors: arr, label: album.colorLabel || "Colored vinyl" };
  }
  const hay = (album.tags || []).join(" ").toLowerCase();
  for (const { k, c } of VINYL_COLOR_MAP) {
    if (hay.includes(k)) {
      const match = (album.tags || []).find(t => t.toLowerCase().includes(k));
      return { colors: c, label: match || "Colored vinyl" };
    }
  }
  return { colors: ["#1a1a1a", "#333"], label: "Classic black vinyl" };
}

// expose globally for the plain-JS pages (the only thing this file leaks)
window.COLLECTION = { GENRES, ERA_THEMES, ARTISTS, vinylColorFor };

})();
