/**
 * ============================================================================
 *  MASTER CUSTOMIZATION FILE
 *  Edit anything in this file to customize names, dates, messages, and images.
 *  Replace image/audio/video files inside `public/` (keep filenames or update paths here).
 * ============================================================================
 */

export const SITE_CONFIG = {
  /** Browser tab title & description */
  meta: {
    title: "Happy Birthday!",
    description: "A special birthday celebration",
  },

  /** Main person & theme details */
  person: {
    name: "Chinna",
    nameUpper: "CHINNA",
    instagramHandle: "anusha_gopireddy",
    followersText: "24K FOLLOWERS",
    senderSignature: "Your Boyfriend ♡",
    /** Birth date in UTC milliseconds corresponding to local IST birthday */
    birthDateIsoIST: "2006-12-03T00:00:00+05:30",
    /** Target date for the curtain countdown (when past, curtain unlocks/opens) */
    curtainTargetDate: "2026-11-11T00:00:00+05:30",
  },

  /** Theatre Curtain Lock Screen (wraps the whole page) */
  curtain: {
    showPreviewButton: true,
    marqueeTitle: "Chinna's Birthday",
    marqueeSub: "forever yours, made with all my love for Chinna ❤️",
    countdownCaption: "countdown to curtain call",
    doorsText: "celebrating Chinna",
    /** Optional curtain background song URL (leave undefined for silence on curtain) */
    songSrc: undefined as string | undefined,
    songVolume: 0.6,
  },

  /** Section 1: Age Countdown & Burn Reveal (/birthday.html iframe) */
  section1Reveal: {
    backgroundImage: "/bg2.jpg",
    audioSrc: "/sounds/pipi-song.mp3",
    songTitle: "Chinna Song",
    songArtist: "Birthday Playlist",
    introLabel: "counting the years",
    balloonDesktopText: "Happy Birthday",
    balloonMobileLine1: "Happy",
    balloonMobileLine2: "Birthday",
    /** Number of /ref/girl1.jpg ... /ref/girl{N}.jpg images cycled in mini player */
    playerPhotoCount: 11,
  },

  /** Section 2: Hero Editorial + Curved Moving Photo Trail */
  section2Hero: {
    eyebrow: "Happy Birthday · Chinna",
    titleLine1: "Happy",
    titleLine2: "Birthday",
    titleLine3: "Chinna",
    message:
      "wishing you a day filled with love, laughter, and all the happiness your heart can hold. May this year bring you endless joy and unforgettable memories. Happy Birthday!",
    footerLabel: "Made for you",
    trailImages: [
      "/ref/heart.jpg",
      "/ref/girl.jpg",
      "/ref/girl2.jpg",
      "/ref/girl3.jpg",
      "/ref/girl4.jpg",
      "/ref/girl5.jpg",
      "/ref/girl6.jpg",
      "/ref/girl7.jpg",
      "/ref/girl8.jpg",
      "/ref/girl9.jpg",
      "/ref/girl10.jpg",
      "/ref/girl11.jpg",
    ],
  },

  /** Section 3: Flying Butterfly Love Notes + Draggable 3D Polaroids */
  section3MemoryBoard: {
    butterflies: [
      {
        id: "n1",
        title: "01",
        text: "Every butterfly escapes... except me. I've been happily in love with you, Chinna, since day one. 🤍",
        accent: "#D98E7E",
      },
      {
        id: "n2",
        title: "02",
        text: "Is butterfly ki tarah meri har khushi ka raasta bhi aakhir tum tak hi aakar rukta hai, Chinna. 🫶",
        accent: "#C9A15E",
      },
      {
        id: "n3",
        title: "03",
        text: "Tumne butterfly ko touch kiya... aur meri heartbeat phir se skip kar gayi, my beautiful girl. 😭❤️",
        accent: "#7E9C68",
      },
      {
        id: "n4",
        title: "04",
        text: "Looks like you're really good at catching butterflies... no wonder you caught my heart so effortlessly. ❤️",
        accent: "#B27A94",
      },
      {
        id: "n5",
        title: "05",
        text: "Happy Birthday to my favorite girl in the world! You own my whole heart forever, Chinna. 🦋✨",
        accent: "#7C8FA6",
      },
    ],
    polaroids: [
      { src: "/ref/girl2.jpg", isVideo: false, caption: "Cutie 🥹" },
      { src: "/ref/girl3.jpg", isVideo: false, caption: "Baddie 😎" },
      { src: "/ref/girl4.jpg", isVideo: false, caption: "Pretty ✨" },
      { src: "/ref/girl5.jpg", isVideo: false, caption: "My Love 🤍" },
      { src: "/ref/girl6.jpg", isVideo: false, caption: "Sunshine ☀️" },
      { src: "/ref/girl7.jpg", isVideo: false, caption: "Angel 🪽" },
      { src: "/ref/girl8.jpg", isVideo: false, caption: "Beautiful 🌸" },
      { src: "/ref/girl9.jpg", isVideo: false, caption: "Dream Girl 💫" },
      { src: "/ref/girl10.jpg", isVideo: false, caption: "Queen 👑" },
      { src: "/ref/girl11.jpg", isVideo: false, caption: "Always You 🫶" },
    ],
  },

  /** Section 4: Interactive Vogue-Style Flipbook Magazine */
  section4Magazine: {
    coverImage: "/ref/girl.jpg",
    masthead: "VOUGUE",
    issueLabel: "ISSUE NO.2026",
    coverSubhead: "THE STORY OF CHINNA",
    coverHeadline: "BIRTHDAY",
    coverEditionTop: "SPECIAL",
    coverEditionBottom: "EDITION",
    coverFeatureBottom: "THE GIRL WHO HAS MY WHOLE HEART",
    barcodeText: "CHINNA2026B",
    tocItems: [
      { num: "02", title: "EDITORIAL GALLERY", sub: "exclusive moments and fashion snapshots" },
      { num: "04", title: "WHO'S THAT GIRL?", sub: "an iconic profile of the birthday queen" },
      { num: "06", title: "THE INSTAGRAM QUEEN", sub: "curated aesthetic feed & golden hour glow" },
      { num: "08", title: "THINGS ABOUT CHINNA", sub: "fun facts, personality and little traits" },
      { num: "10", title: "12 THINGS I ADORE ABOUT YOU", sub: "the traits that make you my favourite person" },
      { num: "12", title: "5 REASONS YOU OWN MY HEART", sub: "why you are the love of my life" },
      { num: "14", title: "MY ONLY LOVE · HEART SPREAD", sub: "11-photo heart mosaic celebrating you" },
      { num: "16", title: "FAVOURITE MEMORY OF US", sub: "every moment with you is unforgettable" },
      { num: "18", title: "PHOTO DUMP & POLAROIDS", sub: "spontaneous laughs, smiles, and film rolls" },
      { num: "20", title: "MY MESSAGE TO YOU", sub: "a love letter celebrating your 20th chapter" },
    ],
    editorialImages: [
      "/ref/girl1.jpg",
      "/ref/girl2.jpg",
      "/ref/girl3.jpg",
      "/ref/girl4.jpg",
      "/ref/girl5.jpg",
      "/ref/girl6.jpg",
      "/ref/girl7.jpg",
    ],
    whosThatGirl: {
      image: "/ref/girl.jpg",
      paragraph1:
        "The girl with the sweetest smile, the most captivating eyes, and the gentlest soul in this whole world. She turns every simple second into pure magic, radiating warmth, innocence, and unmatched grace.",
      paragraph2:
        "My favourite person, my happy place, and the girl who has my whole heart. An angel was born—and I am the luckiest guy alive to call you mine. Happy Birthday, Chinna!",
      footerRight: "THE QUEEN OF MY HEART",
    },
    instagramPosts: [
      {
        img: "/ref/girl2.jpg",
        likes: 2410,
        comments: "520",
        time: "YESTERDAY",
        caption: "birthday celebrations begin ✨ with my favourite person ♡",
      },
      {
        img: "/ref/girl3.jpg",
        likes: 2890,
        comments: "642",
        time: "2 DAYS AGO",
        caption: "keeping each other smiling always 🤍",
      },
      {
        img: "/ref/girl4.jpg",
        likes: 3514,
        comments: "1,024",
        time: "3 DAYS AGO",
        caption: "birthday eve vibes 💫 my heart is full",
      },
      {
        img: "/ref/girl5.jpg",
        likes: 3120,
        comments: "815",
        time: "5 DAYS AGO",
        caption: "pure smiles & grace ♡ celebrating life",
      },
    ],
    thingsAboutHer: {
      subtitle: "GET TO KNOW MY SWEETEST GIRL & THE LOVE OF MY LIFE",
      heroImage: "/ref/girl8.jpg",
      miniImage: "/ref/girl.jpg",
      quote: "Being with you makes every ordinary day feel like the sweetest dream come true.",
    },
    twelveAdoredTraitsLeft: [
      { num: "01", t: "MESMERIZING EYES", d: "I could get lost in them forever" },
      { num: "02", t: "SWEETEST SMILE", d: "Melts away all my stress in a second" },
      { num: "03", t: "GRACEFUL DANCER", d: "Dancing to Maula Mere so beautifully" },
      { num: "04", t: "TRADITIONAL CHARM", d: "Looks like an angel in saree & lehenga" },
      { num: "05", t: "HER SILVER JHUMKAS", d: "The cute chime every time she turns" },
      { num: "06", t: "NOSE RING GLOW", d: "That tiny sparkle made just for her" },
    ],
    twelveAdoredTraitsRight: [
      { num: "07", t: "CUTE GIGGLES", d: "Her infectious laugh that makes my day" },
      { num: "08", t: "PUREST SOUL", d: "Caring, genuine, and so full of love" },
      { num: "09", t: "MY SAFE PLACE", d: "Her voice brings me instant peace" },
      { num: "10", t: "MY FOREVER CRUSH", d: "Falling more in love every single day" },
      { num: "11", t: "SWEET 20 MAGIC", d: "Growing more gorgeous year after year" },
      { num: "12", t: "FOREVER MINE", d: "Held in my heart today and always" },
    ],
    twelveAdoredThumbs: [
      "/ref/girl1.jpg",
      "/ref/girl2.jpg",
      "/ref/girl3.jpg",
      "/ref/girl4.jpg",
      "/ref/girl5.jpg",
      "/ref/girl6.jpg",
    ],
    fiveReasons: [
      {
        num: "01",
        title: "YOUR RADIANT SMILE",
        desc: "The way your face lights up whenever we talk, making my entire day brighter.",
        img: "/ref/girl1.jpg",
      },
      {
        num: "02",
        title: "YOUR PURE HEART",
        desc: "The sweetest, most caring soul who understands me better than anyone ever could.",
        img: "/ref/girl2.jpg",
      },
      {
        num: "03",
        title: "YOUR UNMATCHED GRACE",
        desc: "From your gorgeous looks to your sweet selfies, you leave me in awe.",
        img: "/ref/girl3.jpg",
      },
      {
        num: "04",
        title: "OUR SWEET TALKS",
        desc: "Late night laughs, whispering dreams, and all the silly moments only we share.",
        img: "/ref/girl4.jpg",
      },
      {
        num: "05",
        title: "JUST BEING MY CHINNA",
        desc: "No one in this world compares to you. You are my princess, my love, and my world.",
        img: "/ref/girl5.jpg",
      },
    ],
    portraitSpotlight: {
      image: "/ref/girl10.jpg",
      captionScript: "Meet my birthday princess",
      subCaption: "20 NEVER LOOKED SO BEAUTIFUL",
      footer: "SPECIAL DAY • SWEET 20 SPECIAL EDITION",
    },
    favouriteMemory: {
      playerImage: "/ref/girl.jpg",
      playerSubtitle: "Our Love Story • Chinna's Birthday",
      description:
        "From our late night talks to every sweet laugh we share, every single second with you is etched into my heart. Being with you is the greatest blessing of my life. Happy Birthday to the girl who holds my entire world!",
    },
    photoGridImages: ["/ref/girl3.jpg", "/ref/girl4.jpg", "/ref/girl5.jpg", "/ref/girl6.jpg"],
    heartSpread: {
      bottomLine1: "To the girl who holds my whole heart,",
      bottomLine2: "Happy Birthday Chinna. Forever yours.",
      images: [
        "/ref/girl1.jpg",
        "/ref/girl2.jpg",
        "/ref/girl3.jpg",
        "/ref/girl.jpg",
        "/ref/girl4.jpg",
        "/ref/girl5.jpg",
        "/ref/girl6.jpg",
        "/ref/girl7.jpg",
        "/ref/girl8.jpg",
        "/ref/girl9.jpg",
        "/ref/girl10.jpg",
      ],
    },
    photoDumpImages: [
      "/ref/girl3.jpg",
      "/ref/girl4.jpg",
      "/ref/girl5.jpg",
      "/ref/girl6.jpg",
      "/ref/girl7.jpg",
      "/ref/girl8.jpg",
    ],
    polaroidArchive: [
      { src: "/ref/girl1.jpg", caption: "candid laughs" },
      { src: "/ref/girl2.jpg", caption: "golden times" },
      { src: "/ref/girl3.jpg", caption: "unforgettable moments" },
      { src: "/ref/girl4.jpg", caption: "best vibes only" },
      { src: "/ref/girl5.jpg", caption: "forever & always" },
    ],
    loveLetter: {
      subtitle: "To my sweet Chinna on her birthday",
      salutation: "Dearest Chinna,",
      paragraph1:
        "Happy Birthday to the prettiest, sweetest girl in the universe! Watching you step into this new chapter makes me realize just how lucky I am to have you by my side. You bring so much peace, pure joy, and warmth into my world.",
      paragraph2:
        "Every time you smile, every time you laugh, and every time I look into your eyes, I fall in love with you all over again. I promise to always protect that beautiful smile, support your dreams, and cherish you through every single chapter ahead.",
      signOffImage: "/ref/girl6.jpg",
    },
    filmstrip: {
      topStrip: ["/ref/girl7.jpg", "/ref/girl8.jpg", "/ref/girl9.jpg"],
      bottomStrip: ["/ref/girl2.jpg", "/ref/girl3.jpg", "/ref/girl4.jpg"],
      centerImage: "/ref/girl10.jpg",
      centerCaption: "Golden reel",
    },
    backCover: {
      image: "/ref/girl.jpg",
      headlineTop: "HAPPY",
      headlineBottom: "BIRTHDAY CHINNA",
      scriptLine: "Cheers to forever with you",
      closingScript: "This is our story",
      closingSub: "WRITTEN WITH LOVE, FOR CHINNA",
    },
    videoModal: {
      mp4Src: "/videos/magazine-flip.mp4",
      webmSrc: "/videos/magazine-flip.webm",
      songBadge: "Playing: Chinna Song",
      shareCaption:
        "Happy Birthday Chinna !! 👑✨ The prettiest girl and the love of my life 💖🎂 #BirthdayQueen #Chinna",
    },
  },

  /** Section 5: Scroll-Zoom 3-Column Photo Wall */
  section5Gallery: {
    leftColumn: ["/ref/girl1.jpg", "/ref/girl2.jpg", "/ref/girl3.jpg", "/ref/girl4.jpg"],
    centerColumn: ["/ref/girl.jpg", "/ref/girl5.jpg", "/ref/girl6.jpg", "/ref/girl7.jpg"],
    rightColumn: ["/ref/girl8.jpg", "/ref/girl9.jpg", "/ref/girl10.jpg", "/ref/girl11.jpg"],
  },

  /** Section 6: Interactive Brush-Reveal Calligraphy Greeting */
  section6Scratch: {
    backgroundImage: "/ref/girl.jpg",
    topScript: "Wishing you the best day",
    mainTitle: "Happy Birthday",
    bottomDesktop:
      "To the most beautiful soul, may your year ahead shine as brightly as your smile.",
    bottomMobileLines: [
      "To the most beautiful soul,",
      "may your year ahead shine",
      "as brightly as your smile.",
    ],
  },

  /** Section 7: Interactive 3D Physics VIP Birthday Badge */
  section7Badge: {
    title: "Happy Birthday",
    subtitle: "Special Birthday Edition",
    name: "Chinna",
    role: "Birthday Girl · VIP",
    photoUrl: "/ref/girl.jpg",
    strapText: "happy birthday chinna !!!",
    strapLabel: "VIP PASS",
    doodleMonth: "DEC 03",
    doodleYear: "2026",
  },

  /** Section 8: Animated iMessage Finale (/last.html iframe) */
  section8Messages: {
    pageTitle: "Happy Birthday Chinna ♥️",
    avatarImage: "/ref/girl3.jpg",
    contactName: "Chinna ♥️",
    statusSub: "iMessage · online now",
    footerLabel: "for Chinna · with all my love",
    messages: [
      "Happppyeee birthday Chinna ❤️",
      "I Love Youuuuuuuuuuuuuuuuuu ,",
      "Hope Our Relation Lasts FOrever Untill We Die !!,",
      "Uuuuummmmmmmmmmmmmmmmmmaaaaaaaaaaaaaaaaaaahhhhhhhhhhh",
      "Happppyeee birthday Maaaaaaaaa 💗🧿✨🫂",
    ],
  },
};
