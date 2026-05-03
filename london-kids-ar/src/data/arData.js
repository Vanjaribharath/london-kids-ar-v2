// src/data/arData.js
// ═══════════════════════════════════════════════════════════════════════════
// All 3D models use Google's public AR model CDN — the same models that
// appear when you search "tiger" on Google and tap "View in 3D".
// Base URL: https://storage.googleapis.com/ar-answers-in-search-models/static/
// ═══════════════════════════════════════════════════════════════════════════

export const BASE_CDN = "https://storage.googleapis.com/ar-answers-in-search-models/static";

// Helper — full model URL
export const modelUrl  = (path) => path ? `${BASE_CDN}/${path}` : null;
export const soundUrl  = (path) => path ? `${BASE_CDN}/${path}` : null;

// ── CATEGORY DEFINITIONS ────────────────────────────────────────────────────
export const CATEGORIES = [
  { id:"animals",    label:"Animals",    emoji:"🦁", color:"#FF6B35", bg:"#1A0D08" },
  { id:"birds",      label:"Birds",      emoji:"🦜", color:"#00C896", bg:"#081A12" },
  { id:"sea",        label:"Sea Life",   emoji:"🐬", color:"#00A8FF", bg:"#08121A" },
  { id:"insects",    label:"Insects",    emoji:"🦋", color:"#FFD700", bg:"#1A1708" },
  { id:"fruits",     label:"Fruits",     emoji:"🍎", color:"#FF4D6D", bg:"#1A080C" },
  { id:"vegetables", label:"Veggies",    emoji:"🥕", color:"#56CF6F", bg:"#091A0C" },
  { id:"space",      label:"Space",      emoji:"🚀", color:"#A78BFA", bg:"#0C0818" },
  { id:"vehicles",   label:"Vehicles",   emoji:"🚗", color:"#FFB347", bg:"#1A1208" },
  { id:"numbers",    label:"Numbers",    emoji:"🔢", color:"#38BDF8", bg:"#080E1A" },
  { id:"shapes",     label:"Shapes",     emoji:"⭐", color:"#FCD34D", bg:"#1A1708" },
  { id:"alphabet",   label:"A B C",      emoji:"🔤", color:"#F472B6", bg:"#1A0812" },
  { id:"dinosaurs",  label:"Dinosaurs",  emoji:"🦕", color:"#84CC16", bg:"#0C1A08" },
];

// ═══════════════════════════════════════════════════════════════════════════
// AR ITEM CATALOGUE
// glbPath  → path under BASE_CDN for the .glb model file
// soundPath → path under BASE_CDN for the audio file
// usdzPath → path for iOS Quick Look (if available)
// has3D    → true = real PBR 3D model, false = procedural Three.js shape
// ═══════════════════════════════════════════════════════════════════════════
export const AR_ITEMS = {

  // ── LAND ANIMALS ─────────────────────────────────────────────────────────
  animals: [
    {
      id:"tiger", name:"Bengal Tiger", emoji:"🐯", color:"#FF8C00",
      glbPath:"Tiger/model.glb", soundPath:"Tiger/Tiger.mp3",
      fact:"Tigers are the largest wild cats! They love swimming and can leap 30 feet!", sound:"ROARRR!", age:"2+", has3D:true,
      size:1.4, // relative display size hint
    },
    {
      id:"elephant", name:"African Elephant", emoji:"🐘", color:"#8A9BA8",
      glbPath:"Elephant/model.glb", soundPath:"Elephant/Elephant.mp3",
      fact:"Elephants are the largest land animals and never forget! They use trunks to drink.", sound:"TRUMPET!", age:"1+", has3D:true, size:1.8,
    },
    {
      id:"lion", name:"Lion", emoji:"🦁", color:"#E8A838",
      glbPath:"Lion/model.glb", soundPath:"Lion/Lion.mp3",
      fact:"A lion's roar can be heard 5 miles away! They are the King of the Jungle.", sound:"ROARRR!", age:"2+", has3D:true, size:1.4,
    },
    {
      id:"giraffe", name:"Giraffe", emoji:"🦒", color:"#D4A843",
      glbPath:"Giraffe/model.glb", soundPath:"Giraffe/Giraffe.mp3",
      fact:"Giraffes are the tallest animals on Earth — up to 18 feet tall!", sound:"HUMMMM!", age:"1+", has3D:true, size:2.2,
    },
    {
      id:"zebra", name:"Zebra", emoji:"🦓", color:"#555",
      glbPath:"Zebra/model.glb", soundPath:"Zebra/Zebra.mp3",
      fact:"No two zebras have the same stripe pattern — just like your fingerprints!", sound:"BRAY!", age:"2+", has3D:true, size:1.3,
    },
    {
      id:"gorilla", name:"Gorilla", emoji:"🦍", color:"#4A4A4A",
      glbPath:"Gorilla/model.glb", soundPath:"Gorilla/Gorilla.mp3",
      fact:"Gorillas share 98% of our DNA! They are gentle giants.", sound:"OOH OOH!", age:"3+", has3D:true, size:1.5,
    },
    {
      id:"bear", name:"Brown Bear", emoji:"🐻", color:"#8B5E3C",
      glbPath:"Bear/model.glb", soundPath:"Bear/Bear.mp3",
      fact:"Brown bears can run up to 35 mph and love eating salmon and honey!", sound:"GROWLLL!", age:"2+", has3D:true, size:1.5,
    },
    {
      id:"hippo", name:"Hippo", emoji:"🦛", color:"#9B9B9B",
      glbPath:"Hippo/model.glb", soundPath:"Hippo/Hippo.mp3",
      fact:"Hippos can hold their breath underwater for 5 full minutes!", sound:"GRUNT!", age:"2+", has3D:true, size:1.6,
    },
    {
      id:"cheetah", name:"Cheetah", emoji:"🐆", color:"#C8962E",
      glbPath:"Cheetah/model.glb", soundPath:"Cheetah/Cheetah.mp3",
      fact:"Cheetahs are the fastest land animals — they sprint at 70 mph!", sound:"CHIRP!", age:"3+", has3D:true, size:1.2,
    },
    {
      id:"panda", name:"Giant Panda", emoji:"🐼", color:"#555",
      glbPath:"GiantPanda/model.glb", soundPath:"GiantPanda/GiantPanda.mp3",
      fact:"Giant Pandas eat bamboo for up to 16 hours every single day!", sound:"BLEAT!", age:"1+", has3D:true, size:1.3,
    },
    {
      id:"wolf", name:"Wolf", emoji:"🐺", color:"#888",
      glbPath:"Wolf/model.glb", soundPath:"Wolf/Wolf.mp3",
      fact:"Wolves howl to communicate across long distances. They live in family packs!", sound:"AWOOOO!", age:"3+", has3D:true, size:1.2,
    },
    {
      id:"frog", name:"Tree Frog", emoji:"🐸", color:"#2ECC71",
      glbPath:"Frog/model.glb", soundPath:"Frog/Frog.mp3",
      fact:"Frogs can jump 20 times their own body length — amazing leapers!", sound:"RIBBIT!", age:"1+", has3D:true, size:0.6,
    },
    {
      id:"horse", name:"Horse", emoji:"🐴", color:"#8B6340",
      glbPath:"Horse/model.glb", soundPath:"Horse/Horse.mp3",
      fact:"Horses sleep standing up! They can run at 55 mph.", sound:"NEIGH!", age:"1+", has3D:true, size:1.6,
    },
    {
      id:"cow", name:"Cow", emoji:"🐄", color:"#F5F5F5",
      glbPath:"Cow/model.glb", soundPath:"Cow/Cow.mp3",
      fact:"Cows have four stomachs and can produce 6 gallons of milk every day!", sound:"MOOOO!", age:"1+", has3D:true, size:1.5,
    },
    {
      id:"dog", name:"Dog", emoji:"🐕", color:"#C8962E",
      glbPath:"Dog/model.glb", soundPath:"Dog/Dog.mp3",
      fact:"Dogs can smell 100,000 times better than humans! They are loyal friends.", sound:"WOOF WOOF!", age:"1+", has3D:true, size:1.0,
    },
    {
      id:"cat", name:"Cat", emoji:"🐈", color:"#C0A882",
      glbPath:"Cat/model.glb", soundPath:"Cat/Cat.mp3",
      fact:"Cats sleep 12-16 hours a day and can rotate their ears 180 degrees!", sound:"MEOWW!", age:"1+", has3D:true, size:0.8,
    },
  ],

  // ── BIRDS ────────────────────────────────────────────────────────────────
  birds: [
    {
      id:"parrot", name:"Macaw Parrot", emoji:"🦜", color:"#E74C3C",
      glbPath:"Parrot/model.glb", soundPath:"Parrot/Parrot.mp3",
      fact:"Parrots can learn hundreds of words and mimic human voices perfectly!", sound:"HELLO!", age:"1+", has3D:true, size:1.0,
    },
    {
      id:"penguin", name:"Penguin", emoji:"🐧", color:"#2C3E50",
      glbPath:"Penguin/model.glb", soundPath:"Penguin/Penguin.mp3",
      fact:"Penguins cannot fly but they are incredible swimmers — up to 15 mph!", sound:"SQUAWK!", age:"1+", has3D:true, size:1.0,
    },
    {
      id:"owl", name:"Great Horned Owl", emoji:"🦉", color:"#C8962E",
      glbPath:"Owl/model.glb", soundPath:"Owl/Owl.mp3",
      fact:"Owls can turn their heads 270 degrees! They hunt silently at night.", sound:"HOOO HOO!", age:"2+", has3D:true, size:1.0,
    },
    {
      id:"eagle", name:"Bald Eagle", emoji:"🦅", color:"#8B5E3C",
      glbPath:"Eagle/model.glb", soundPath:"Eagle/Eagle.mp3",
      fact:"Eagles have eyesight 4–8 times more powerful than humans! They can spot a rabbit from 2 miles away.", sound:"SCREECH!", age:"3+", has3D:true, size:1.2,
    },
    {
      id:"flamingo", name:"Flamingo", emoji:"🦩", color:"#FF85C2",
      glbPath:"Flamingo/model.glb", soundPath:"Flamingo/Flamingo.mp3",
      fact:"Flamingos are pink because of the shrimp they eat! Baby flamingos are white.", sound:"HONK!", age:"2+", has3D:true, size:1.4,
    },
  ],

  // ── SEA LIFE ────────────────────────────────────────────────────────────
  sea: [
    {
      id:"dolphin", name:"Bottlenose Dolphin", emoji:"🐬", color:"#00A8FF",
      glbPath:"Dolphin/model.glb", soundPath:"Dolphin/Dolphin.mp3",
      fact:"Dolphins are one of the smartest animals! They use clicks to talk to each other.", sound:"EEE-CLICK!", age:"1+", has3D:true, size:1.5,
    },
    {
      id:"shark", name:"Great White Shark", emoji:"🦈", color:"#2980B9",
      glbPath:"Shark/model.glb", soundPath:"Shark/Shark.mp3",
      fact:"Great white sharks have 300 serrated teeth arranged in 5 rows!", sound:"SPLASH!", age:"3+", has3D:true, size:2.0,
    },
    {
      id:"turtle", name:"Sea Turtle", emoji:"🐢", color:"#27AE60",
      glbPath:"Turtle/model.glb", soundPath:null,
      fact:"Sea turtles can live for over 100 years and travel thousands of miles!", sound:"SPLASH!", age:"1+", has3D:true, size:1.0,
    },
    {
      id:"octopus", name:"Octopus", emoji:"🐙", color:"#E74C3C",
      glbPath:"Octopus/model.glb", soundPath:null,
      fact:"Octopuses have 3 hearts, blue blood, and 8 arms with suction cups!", sound:"SQUIRT!", age:"3+", has3D:true, size:1.0,
    },
    {
      id:"whale", name:"Blue Whale", emoji:"🐋", color:"#3498DB",
      glbPath:"BlueWhale/model.glb", soundPath:"BlueWhale/BlueWhale.mp3",
      fact:"The blue whale is the largest animal ever — its heart is the size of a car!", sound:"WHOOOOO!", age:"2+", has3D:true, size:3.0,
    },
  ],

  // ── INSECTS ────────────────────────────────────────────────────────────
  insects: [
    {
      id:"butterfly", name:"Monarch Butterfly", emoji:"🦋", color:"#FF8C00",
      glbPath:"Butterfly/model.glb", soundPath:"Butterfly/Butterfly.mp3",
      fact:"Butterflies taste with their feet! They have 6 legs and 4 wings.", sound:"FLUTTER!", age:"1+", has3D:true, size:0.6,
    },
    {
      id:"spider", name:"Spider", emoji:"🕷️", color:"#E74C3C",
      glbPath:"Spider/model.glb", soundPath:null,
      fact:"Spider silk is 5 times stronger than steel of the same thickness!", sound:"...", age:"4+", has3D:true, size:0.5,
    },
    {
      id:"bee", name:"Honeybee", emoji:"🐝", color:"#FFD700",
      glbPath:"Bee/model.glb", soundPath:"Bee/Bee.mp3",
      fact:"A honeybee visits 50-100 flowers on one trip! They make honey to eat.", sound:"BZZZZZ!", age:"1+", has3D:true, size:0.4,
    },
    {
      id:"ladybug", name:"Ladybug", emoji:"🐞", color:"#E74C3C",
      glbPath:"Ladybug/model.glb", soundPath:null,
      fact:"Ladybugs eat up to 5,000 aphids in their lifetime — they are farmers' best friends!", sound:"BUZZ!", age:"1+", has3D:true, size:0.3,
    },
  ],

  // ── FRUITS ───────────────────────────────────────────────────────────────
  fruits: [
    { id:"apple",      name:"Apple",       emoji:"🍎", color:"#E74C3C", glbPath:"Apple/model.glb",       soundPath:null, fact:"There are over 7,500 varieties of apples grown around the world!", sound:"Apple!", age:"1+", has3D:true, size:0.6 },
    { id:"banana",     name:"Banana",      emoji:"🍌", color:"#F1C40F", glbPath:"Banana/model.glb",      soundPath:null, fact:"Bananas are curved because they grow towards the sun!", sound:"Banana!", age:"1+", has3D:true, size:0.6 },
    { id:"orange",     name:"Orange",      emoji:"🍊", color:"#E67E22", glbPath:"Orange/model.glb",      soundPath:null, fact:"Oranges are packed with vitamin C — great for keeping you healthy!", sound:"Orange!", age:"1+", has3D:true, size:0.6 },
    { id:"strawberry", name:"Strawberry",  emoji:"🍓", color:"#E74C3C", glbPath:"Strawberry/model.glb",  soundPath:null, fact:"Strawberries are the only fruit with seeds on the outside — 200 seeds!", sound:"Strawberry!", age:"1+", has3D:true, size:0.5 },
    { id:"grapes",     name:"Grapes",      emoji:"🍇", color:"#8E44AD", glbPath:"Grapes/model.glb",      soundPath:null, fact:"Grapes grow in big bunches on climbing vines — each bunch can have 100 grapes!", sound:"Grapes!", age:"1+", has3D:true, size:0.7 },
    { id:"watermelon", name:"Watermelon",  emoji:"🍉", color:"#2ECC71", glbPath:"Watermelon/model.glb",  soundPath:null, fact:"A watermelon is 92% water and helps keep you cool on hot days!", sound:"Watermelon!", age:"1+", has3D:true, size:0.9 },
    { id:"pineapple",  name:"Pineapple",   emoji:"🍍", color:"#F1C40F", glbPath:"Pineapple/model.glb",   soundPath:null, fact:"A pineapple takes 2 full years to grow! It is the only fruit in the bromeliad family.", sound:"Pineapple!", age:"2+", has3D:true, size:0.8 },
    { id:"mango",      name:"Mango",       emoji:"🥭", color:"#F39C12", glbPath:"Mango/model.glb",       soundPath:null, fact:"Mango is called the King of Fruits! Over 1 billion people eat it every day.", sound:"Mango!", age:"1+", has3D:true, size:0.7 },
    { id:"cherry",     name:"Cherry",      emoji:"🍒", color:"#C0392B", glbPath:"Cherry/model.glb",      soundPath:null, fact:"Cherries always come in pairs on one stalk! They are full of vitamins.", sound:"Cherry!", age:"1+", has3D:true, size:0.4 },
    { id:"lemon",      name:"Lemon",       emoji:"🍋", color:"#F9CA24", glbPath:"Lemon/model.glb",       soundPath:null, fact:"Lemons float in water because they are less dense than water!", sound:"Lemon!", age:"2+", has3D:true, size:0.5 },
  ],

  // ── VEGETABLES ───────────────────────────────────────────────────────────
  vegetables: [
    { id:"carrot",   name:"Carrot",      emoji:"🥕", color:"#E67E22", glbPath:"Carrot/model.glb",   soundPath:null, fact:"Carrots were originally purple! Orange carrots were bred in Holland 400 years ago.", sound:"Crunch!", age:"1+", has3D:true, size:0.6 },
    { id:"broccoli", name:"Broccoli",    emoji:"🥦", color:"#27AE60", glbPath:"Broccoli/model.glb", soundPath:null, fact:"Broccoli looks like tiny trees! It is packed with vitamins A, C and iron.", sound:"Crunch!", age:"1+", has3D:true, size:0.7 },
    { id:"corn",     name:"Sweet Corn",  emoji:"🌽", color:"#F1C40F", glbPath:"Corn/model.glb",     soundPath:null, fact:"Each ear of corn has exactly 800 kernels arranged in 16 rows!", sound:"Corn!", age:"1+", has3D:true, size:0.9 },
    { id:"tomato",   name:"Tomato",      emoji:"🍅", color:"#E74C3C", glbPath:"Tomato/model.glb",   soundPath:null, fact:"Tomatoes are actually fruits! There are 10,000 varieties worldwide.", sound:"Tomato!", age:"2+", has3D:true, size:0.6 },
    { id:"cucumber", name:"Cucumber",    emoji:"🥒", color:"#2ECC71", glbPath:"Cucumber/model.glb", soundPath:null, fact:"Cucumbers are 96% water — one of the most hydrating foods you can eat!", sound:"Cool!", age:"1+", has3D:true, size:0.7 },
    { id:"potato",   name:"Potato",      emoji:"🥔", color:"#C8A26B", glbPath:"Potato/model.glb",   soundPath:null, fact:"Potatoes are the world's most popular vegetable! They grow underground.", sound:"Potato!", age:"1+", has3D:true, size:0.7 },
    { id:"pepper",   name:"Bell Pepper", emoji:"🫑", color:"#27AE60", glbPath:"Pepper/model.glb",   soundPath:null, fact:"Green, yellow and red bell peppers are all the same — just different ages!", sound:"Crunch!", age:"2+", has3D:true, size:0.6 },
    { id:"onion",    name:"Onion",       emoji:"🧅", color:"#E8A838", glbPath:"Onion/model.glb",    soundPath:null, fact:"Onions make your eyes water because they release a natural chemical when cut!", sound:"Onion!", age:"3+", has3D:true, size:0.6 },
  ],

  // ── SPACE ────────────────────────────────────────────────────────────────
  space: [
    { id:"earth",   name:"Planet Earth",  emoji:"🌍", color:"#3498DB", glbPath:null, soundPath:null, fact:"Earth is the only known planet with liquid water and life — we are so lucky!", sound:"Earth!", age:"3+", has3D:false },
    { id:"moon",    name:"The Moon",      emoji:"🌙", color:"#BDC3C7", glbPath:null, soundPath:null, fact:"The Moon is 238,855 miles from Earth and takes 27 days to orbit us!", sound:"Moon!", age:"2+", has3D:false },
    { id:"sun",     name:"The Sun",       emoji:"☀️", color:"#F39C12", glbPath:null, soundPath:null, fact:"1 million planet Earths could fit inside the Sun! It is 93 million miles away.", sound:"Sun!", age:"2+", has3D:false },
    { id:"rocket",  name:"Space Rocket",  emoji:"🚀", color:"#E74C3C", glbPath:null, soundPath:null, fact:"Rockets reach 17,500 mph to escape Earth's gravity and reach space!", sound:"WHOOSH!", age:"3+", has3D:false },
    { id:"saturn",  name:"Saturn",        emoji:"🪐", color:"#C8962E", glbPath:null, soundPath:null, fact:"Saturn's rings are made of billions of pieces of ice and rock!", sound:"Saturn!", age:"3+", has3D:false },
    { id:"star_s",  name:"Star",          emoji:"⭐", color:"#F1C40F", glbPath:null, soundPath:null, fact:"Stars are giant balls of hot gas like our Sun — there are more stars than grains of sand on all beaches!", sound:"Twinkle!", age:"2+", has3D:false },
  ],

  // ── VEHICLES ─────────────────────────────────────────────────────────────
  vehicles: [
    { id:"car",        name:"Racing Car",    emoji:"🚗", color:"#E74C3C", glbPath:null, soundPath:null, fact:"Racing cars can go over 200 mph — faster than any bird can fly!", sound:"VROOM!", age:"1+", has3D:false },
    { id:"bus",        name:"Double-Decker", emoji:"🚌", color:"#F1C40F", glbPath:null, soundPath:null, fact:"London's famous red double-decker buses have carried passengers since 1956!", sound:"BEEP BEEP!", age:"1+", has3D:false },
    { id:"train",      name:"Train",         emoji:"🚂", color:"#E67E22", glbPath:null, soundPath:null, fact:"The fastest train in the world reaches 374 mph — faster than a sports car!", sound:"CHOO CHOO!", age:"1+", has3D:false },
    { id:"airplane",   name:"Aeroplane",     emoji:"✈️", color:"#3498DB", glbPath:null, soundPath:null, fact:"Aeroplanes fly 35,000 feet up in the sky — that's 7 miles above the ground!", sound:"WOOSH!", age:"2+", has3D:false },
    { id:"helicopter", name:"Helicopter",    emoji:"🚁", color:"#27AE60", glbPath:null, soundPath:null, fact:"Helicopter blades spin 450 times per minute to create lift and fly!", sound:"WHIRR!", age:"2+", has3D:false },
    { id:"firetruck",  name:"Fire Truck",    emoji:"🚒", color:"#E74C3C", glbPath:null, soundPath:null, fact:"Fire truck ladders can extend to 100 feet — as tall as a 10-storey building!", sound:"WEE WOO!", age:"1+", has3D:false },
    { id:"boat",       name:"Sailing Boat",  emoji:"⛵", color:"#2980B9", glbPath:null, soundPath:null, fact:"Sailing boats use the wind to move — no engine needed! They have sailed for 6,000 years.", sound:"TOOT!", age:"1+", has3D:false },
    { id:"bicycle",    name:"Bicycle",       emoji:"🚲", color:"#2ECC71", glbPath:null, soundPath:null, fact:"Bicycles are the most energy-efficient vehicle ever made!", sound:"Ring ring!", age:"1+", has3D:false },
  ],

  // ── DINOSAURS ────────────────────────────────────────────────────────────
  dinosaurs: [
    { id:"trex",       name:"T-Rex",          emoji:"🦖", color:"#84CC16", glbPath:null, soundPath:null, fact:"T-Rex had teeth as long as bananas and could eat 500 pounds of meat in one bite!", sound:"ROARRR!", age:"3+", has3D:false },
    { id:"triceratops",name:"Triceratops",    emoji:"🦕", color:"#65A30D", glbPath:null, soundPath:null, fact:"Triceratops had 3 horns and a huge bony frill to protect its neck!", sound:"GRUNT!", age:"3+", has3D:false },
    { id:"brachiosaurus",name:"Brachiosaurus",emoji:"🦕", color:"#4D7C0F", glbPath:null, soundPath:null, fact:"Brachiosaurus was as tall as a 5-storey building and weighed 80 tonnes!", sound:"BOOM!", age:"3+", has3D:false },
    { id:"pterodactyl",name:"Pterodactyl",    emoji:"🦅", color:"#713F12", glbPath:null, soundPath:null, fact:"Pterodactyls had wingspans of up to 33 feet — bigger than any bird alive today!", sound:"SCREECH!", age:"3+", has3D:false },
  ],

  // ── NUMBERS ──────────────────────────────────────────────────────────────
  numbers: [
    { id:"n1",  name:"One",   emoji:"1️⃣",  color:"#F87171", glbPath:null, soundPath:null, fact:"1 nose on your face! 👃", sound:"ONE!",   age:"1+", has3D:false, numeral:"1" },
    { id:"n2",  name:"Two",   emoji:"2️⃣",  color:"#FB923C", glbPath:null, soundPath:null, fact:"2 eyes to see the world! 👀", sound:"TWO!",   age:"1+", has3D:false, numeral:"2" },
    { id:"n3",  name:"Three", emoji:"3️⃣",  color:"#FBBF24", glbPath:null, soundPath:null, fact:"3 sides on a triangle! 🔺", sound:"THREE!", age:"1+", has3D:false, numeral:"3" },
    { id:"n4",  name:"Four",  emoji:"4️⃣",  color:"#4ADE80", glbPath:null, soundPath:null, fact:"4 legs on a lion! 🦁", sound:"FOUR!",  age:"1+", has3D:false, numeral:"4" },
    { id:"n5",  name:"Five",  emoji:"5️⃣",  color:"#38BDF8", glbPath:null, soundPath:null, fact:"5 fingers on one hand! ✋", sound:"FIVE!",  age:"1+", has3D:false, numeral:"5" },
    { id:"n6",  name:"Six",   emoji:"6️⃣",  color:"#818CF8", glbPath:null, soundPath:null, fact:"6 legs on an insect! 🐝", sound:"SIX!",   age:"2+", has3D:false, numeral:"6" },
    { id:"n7",  name:"Seven", emoji:"7️⃣",  color:"#F472B6", glbPath:null, soundPath:null, fact:"7 days in a week! 📅", sound:"SEVEN!", age:"2+", has3D:false, numeral:"7" },
    { id:"n8",  name:"Eight", emoji:"8️⃣",  color:"#2DD4BF", glbPath:null, soundPath:null, fact:"8 arms on an octopus! 🐙", sound:"EIGHT!", age:"2+", has3D:false, numeral:"8" },
    { id:"n9",  name:"Nine",  emoji:"9️⃣",  color:"#A78BFA", glbPath:null, soundPath:null, fact:"9 planets visited by space probes! 🚀", sound:"NINE!",  age:"3+", has3D:false, numeral:"9" },
    { id:"n10", name:"Ten",   emoji:"🔟",   color:"#60A5FA", glbPath:null, soundPath:null, fact:"10 fingers on two hands! 🙌", sound:"TEN!",   age:"2+", has3D:false, numeral:"10" },
  ],

  // ── SHAPES ───────────────────────────────────────────────────────────────
  shapes: [
    { id:"circle",    name:"Circle",    emoji:"⭕", color:"#F87171", glbPath:null, soundPath:null, fact:"A perfect circle has no corners or edges — it goes round forever!", sound:"Circle!",    age:"1+", has3D:false, shape:"circle" },
    { id:"square",    name:"Square",    emoji:"🟥", color:"#FB923C", glbPath:null, soundPath:null, fact:"A square has 4 equal sides and 4 right angles!", sound:"Square!",    age:"1+", has3D:false, shape:"square" },
    { id:"triangle",  name:"Triangle",  emoji:"🔺", color:"#FBBF24", glbPath:null, soundPath:null, fact:"A triangle has 3 sides and 3 corners — it is the strongest shape!", sound:"Triangle!",  age:"1+", has3D:false, shape:"triangle" },
    { id:"star",      name:"Star",      emoji:"⭐", color:"#FCD34D", glbPath:null, soundPath:null, fact:"Stars in the sky are so far away their light takes years to reach us!", sound:"Star!",      age:"1+", has3D:false, shape:"star" },
    { id:"heart",     name:"Heart",     emoji:"❤️", color:"#F472B6", glbPath:null, soundPath:null, fact:"Hearts are the symbol of love! Your heart beats 100,000 times every day.", sound:"Heart!",     age:"1+", has3D:false, shape:"heart" },
    { id:"diamond",   name:"Diamond",   emoji:"💎", color:"#38BDF8", glbPath:null, soundPath:null, fact:"Diamonds are the hardest natural material on Earth!", sound:"Diamond!",   age:"2+", has3D:false, shape:"diamond" },
    { id:"rectangle", name:"Rectangle", emoji:"▬",  color:"#818CF8", glbPath:null, soundPath:null, fact:"A rectangle has 4 sides — 2 long sides and 2 short sides!", sound:"Rectangle!", age:"2+", has3D:false, shape:"rectangle" },
    { id:"oval",      name:"Oval",      emoji:"🥚", color:"#4ADE80", glbPath:null, soundPath:null, fact:"An oval is like a squished circle! Eggs are oval shaped.", sound:"Oval!",      age:"2+", has3D:false, shape:"oval" },
  ],

  // ── ALPHABET ─────────────────────────────────────────────────────────────
  alphabet: "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l, i) => {
    const facts = {
      A:"A is for Apple 🍎",  B:"B is for Bear 🐻",     C:"C is for Cat 🐱",
      D:"D is for Dog 🐕",    E:"E is for Elephant 🐘",  F:"F is for Frog 🐸",
      G:"G is for Giraffe 🦒",H:"H is for Horse 🐴",    I:"I is for Ice Cream 🍦",
      J:"J is for Jaguar 🐆", K:"K is for Kite 🪁",     L:"L is for Lion 🦁",
      M:"M is for Mango 🥭",  N:"N is for Nest 🪺",     O:"O is for Orange 🍊",
      P:"P is for Parrot 🦜", Q:"Q is for Queen 👑",    R:"R is for Rainbow 🌈",
      S:"S is for Sun ☀️",    T:"T is for Tiger 🐯",    U:"U is for Umbrella ☂️",
      V:"V is for Volcano 🌋",W:"W is for Whale 🐋",    X:"X is for Xylophone 🎶",
      Y:"Y is for Yellow 💛", Z:"Z is for Zebra 🦓"
    };
    const cols = ["#F87171","#FB923C","#FBBF24","#4ADE80","#38BDF8","#818CF8","#F472B6","#2DD4BF"];
    return {
      id:`ltr_${l.toLowerCase()}`, name:`Letter ${l}`, emoji:l,
      color: cols[i % cols.length], glbPath:null, soundPath:null,
      fact: facts[l] || `${l} is a letter!`, sound:`${l}!`, age:"1+", has3D:false, letter:l,
    };
  }),
};

export function getAllItems() {
  return Object.values(AR_ITEMS).flat();
}

// Build the exact Google AR Intent URL
export function buildAndroidARUrl(item) {
  if (!item.glbPath) return null;
  const glb   = encodeURIComponent(`${BASE_CDN}/${item.glbPath}`);
  const title = encodeURIComponent(item.name);
  const snd   = item.soundPath ? `&sound=${encodeURIComponent(`${BASE_CDN}/${item.soundPath}`)}` : "";
  const fb    = `https://arvr.google.com/scene-viewer?file=${glb}&title=${title}${snd}`;
  return `intent://arvr.google.com/scene-viewer/1.2?file=${glb}&title=${title}&referrer=google.com${snd}#Intent;package=com.google.android.googlequicksearchbox;scheme=https;S.browser_fallback_url=${encodeURIComponent(fb)};end`;
}
