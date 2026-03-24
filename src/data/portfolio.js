// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO DATA  ← Edit this file to update your site content
//  No HTML knowledge required. Just update the values below.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Spencer Shadbolt",
  tagline: "Storytelling. One frame at a time.",
  bio: "I create visual stories through film and photography. Based in Sherwood, Oregon. Specializing in documentary film making, and short-form narrative work.",
  aboutBio: "With a Bachelor's degree in Cinematography and Film/Video Production from George Fox University, my journey has led me to Pacific Seafood where my passion for visual storytelling is put into practice. There, my focus is on crafting engaging content that ranges from engaging hype videos to comprehensive training materials, harnessing my expertise in the Adobe Creative Cloud and marketing automation. My role not only involves visualizing and capturing the narrative but also meticulously editing to ensure every piece resonates with its intended audience. This blend of creativity and technical skill underpins the marketing strategy, enhancing our brand's presence and driving our educational goals forward with visually compelling narratives.",
  headshot: "/images/Headshot.JPEG",
  email: "shadbolt.spencer@gmail.com",
  social: {
    instagram: "https://instagram.com/yourhandle",
    youtube:   "https://youtube.com/@yourchannel",
    vimeo:     "https://vimeo.com/yourprofile",
  },
};

// ─────────────────────────────────────────────────────────────────────────────
//  PORTFOLIO SECTIONS
//
//  Each section has:
//  - id:          unique slug (no spaces)
//  - title:       displayed in the nav and banner
//  - description: shown in the banner below the title
//  - bannerVideo: short looping video — place file at public/images/banners/[name].mp4
//  - projects:    array of video or photo items for this section
//
//  VIDEO project fields:
//  - id, type: "video", title, youtubeId
//  - cover (optional): custom thumbnail — place in public/images/
//
//  PHOTO project fields:
//  - id, type: "photo", title, cover, images (array of paths)
// ─────────────────────────────────────────────────────────────────────────────

export const categories = [
  {
    id: "documentary",
    title: "Documentary",
    description: "Authentic stories told with patience and purpose — from personal narratives to cultural explorations.",
    bannerVideo: "/images/banners/documentary.mp4",
    projects: [
      { id: "d1", type: "video", title: "Steelhead Overview", youtubeId: "hNuhtOkL8Xc" },
      { id: "d2", type: "video", title: "Shellfish Overview", youtubeId: "FLth0HUajE0" },
      { id: "d3", type: "video", title: "Gulf Shrimp Overview", youtubeId: "efs1Dz-RjtY" },
      { id: "d4", type: "video", title: "Cold Water Shrimp Overview", youtubeId: "PR2rCr7bbB8" },
      { id: "d5", type: "video", title: "Kodiak: Fishing In Alaska", youtubeId: "DDtyN0YwcOg" },
      { id: "d6", type: "video", title: "Miami: The East Fishing Gateway", youtubeId: "YtSvIm22TZU" },
      { id: "d7", type: "video", title: "Pacific Seafood Company Overview", youtubeId: "TBX8XcHGR8w" },
    ],
  },
  {
    id: "commercials",
    title: "Commercials & Brands",
    description: "Compelling brand films and commercial work that drives results and builds lasting identity.",
    bannerVideo: "/images/banners/commercials.mp4",
    projects: [
      { id: "c1", type: "video", title: "Fresh, Sustainable, Local :30", youtubeId: "D_Z2BuwBsbQ" },
      { id: "c2", type: "video", title: "Payton Pritchard & Bamboo Sushi :15", youtubeId: "57PG3Kqru0g" },
      { id: "c3", type: "video", title: "Pacific Seafood GFU Ignite Program", youtubeId: "6VFS7ZNyxv4" },
      { id: "c4", type: "video", title: "Pepper Program", youtubeId: "GZNwK0JCFVs" },
      { id: "c5", type: "video", title: "Payton Pritchard & Bamboo Sushi :60", youtubeId: "LXghBj6pSZs" },
      { id: "c6", type: "video", title: "Shop Seafood :30", youtubeId: "moAtdx6iLBQ" },
    ],
  },
  {
    id: "animation",
    title: "Animation & VFX",
    description: "Motion graphics, visual effects, and animation that elevate every frame.",
    bannerVideo: "/images/banners/animation.mp4",
    projects: [
      { id: "a1", type: "video", title: "Sustainability Saves Results 2025", youtubeId: "t0sXZGybO8E" },
      { id: "a2", type: "video", title: "Oyster Lifecycle", youtubeId: "2Np-6-x9Vas" },
      { id: "a3", type: "video", title: "LC25 Opener - Svein & Aaron", youtubeId: "0Ch7TIqf4hQ" },
      { id: "a4", type: "video", title: "LC25 Opener - James", youtubeId: "4QoF4D1rrfw" },
      { id: "a5", type: "video", title: "LC25 Opener - Dan", youtubeId: "RwoMV3EGers" },
      { id: "a6", type: "video", title: "LC25 Opener - Ashton", youtubeId: "ZmTueoBCbIU" },
      { id: "a7", type: "video", title: "2022 Christmas Card", youtubeId: "jygmAA08cTU" },
    ],
  },
  {
    id: "social",
    title: "Social Media",
    description: "Short-form content engineered for engagement — crafted for the scroll.",
    bannerVideo: "/images/banners/social.mp4",
    projects: [
      { id: "sm1", type: "video", title: "3 Pointers With Payton Pritchard - Steelhead", youtubeId: "phppeCQ0BPQ" },
      { id: "sm2", type: "video", title: "BBQ Shrimp", youtubeId: "I2_g6ynLvnw" },
      { id: "sm3", type: "video", title: "World Oceans Day", youtubeId: "Y0nKVXJ4zQk" },
      { id: "sm4", type: "video", title: "Steelhead Processing", youtubeId: "WBrw9PV3kAg" },
      { id: "sm5", type: "video", title: "Steelhead Feed", youtubeId: "_hgxX0TqkIY" },
      { id: "sm6", type: "video", title: "Steelhead Farm", youtubeId: "BC9zRg9eOJI" },
      { id: "sm7", type: "video", title: "Payton Pritchard Behind The Scenes", youtubeId: "QZ827eYEUS8" },
      { id: "sm8", type: "video", title: "3 Pointers With Payton Pritchard - Shrimp", youtubeId: "7CVpY8uG1Cw" },
    ],
  },
  {
    id: "sports",
    title: "Sports",
    description: "High-energy coverage that captures the speed, emotion, and drama of competition.",
    bannerVideo: "/images/banners/sports.mp4",
    projects: [
      { id: "s1", type: "video", title: "Season 10 Introduction", youtubeId: "7jtMcqsnd0Q" },
      { id: "s2", type: "video", title: "GFU VS Lewis & Clark", youtubeId: "J1ODeo8XHQI" },
      { id: "s3", type: "video", title: "GFU VS PLU", youtubeId: "TAqaUFIR_1g" },
      { id: "s4", type: "video", title: "GFU VS Willamette", youtubeId: "ydM-tIEBB9A" },
    ],
  },
];
