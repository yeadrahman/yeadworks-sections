/* Everything you are likely to edit lives in this file. */
const YW = {
  site: "https://www.yeadworks.com",
  /* key: [label, page file, address on your Google Site] */
  pages: {
    about: ["About", "about.html", "/about"],
    architecture: ["Architecture & Urbanism", "architecture.html", "/architecture"],
    arts: ["Visual Arts", "visual-arts.html", "/visual-arts"],
    media: ["Writings & Media", "media.html", "/media"],
    achievements: ["Achievements", null, "/explore-me/achievements"],
    contact: ["Contact", "contact.html", "/contact"]
  },
  social: {
    LinkedIn: "https://bd.linkedin.com/in/yead-rahman-nirzhar-0905b4b3",
    YouTube: "https://www.youtube.com/@YeadTime",
    Instagram: "https://www.instagram.com/yeadnir/",
    Facebook: "https://www.facebook.com/Yeadnir"
  },
  /* Contact form. Fill in ONE of these; until then the form tells visitors it isn't connected. */
  formEndpoint: "",   // a form service address that accepts POST, e.g. from Formspree
  contactEmail: "",   // or an email address: the visitor's mail app opens with the message filled in

  personas: [
    ["architect", "Architect", "Public buildings, housing and civic space.", "architecture"],
    ["photographer", "Photographer", "Streets, people and wide water.", "arts"],
    ["cartoonist", "Cartoonist", "Characters, cartoons and ambigrams.", "arts"],
    ["traveler", "Traveler", "Bangladesh, India and China so far.", "arts"],
    ["thinker", "Thinker", "Research on how Dhaka moves.", "media"],
    ["creator", "Creator", "Cinema, sport and travel on YouTube.", "media"]
  ],

  /* cats: urban | civic | home | comp. figs: [asset, caption]. art: drawn cover used until a photo is added. */
  projects: [
    { id: "varendra", wide: 1, cats: ["civic"], title: "The Varendra Heritage Research & Expo Center", sub: "Enlightening through a heritage exploratory environment",
      year: "2017", place: "Rajshahi, Bangladesh", type: "Cultural hub", role: "Academic studio project, Khulna University", cover: "varendra-gallery",
      story: [["Why here", "People of the Rajshahi and Rangpur divisions trace their culture to the ancient Pundravardhana Kingdom. The Varendra Research Society was founded in 1910 to study it, yet the heritage is fading from daily life. A museum and a private archive alone cannot hold it."],
        ["The idea", "One place where research, exhibition and trade support each other. Historians and archaeologists get dedicated research space, the public gets flexible exhibition halls and classrooms, and local artisans get a marketplace."],
        ["From settlement to form", "The massing starts from the enclosed rural homestead. A closed block protects but turns people away; opening it invites them in. The final form keeps both, wrapping an amphitheater so that tradition and culture sit at the centre."]],
      figs: [["varendra-form", "Form analysis, from rural settlement to final massing"], ["varendra-massing", "Program distribution"], ["varendra-ground", "Ground floor plan"], ["varendra-first", "First floor plan"], ["varendra-sections", "Sections AA' and BB'"]] },

    { id: "urban-voids", cats: ["urban"], title: "Reclaiming Transport-Induced Urban Voids", sub: "A modular play space for young people beneath Dhaka's flyovers",
      year: "", place: "Dhaka, Bangladesh", type: "Tactical urbanism", role: "", art: "cube",
      story: [["The leftover city", "Flyovers carry traffic over Dhaka and leave dead ground beneath. This project treats those voids as public land waiting for a use."],
        ["The module", "A 10m³ play structure borrows the logic of a Rubik's Cube: a kit of repeating units that can be turned and recombined into places to climb, sit and gather."],
        ["Tactical by design", "Small, modular pieces let a neighbourhood test an idea on the ground before anyone commits to something permanent."]], figs: [] },

    { id: "third-place", cats: ["urban", "comp"], title: "An Inseparable “Third Place”", sub: "Inspiriting elderly people and children within a public space",
      year: "2018", place: "Khulna, Dhaka and Noakhali, Bangladesh", type: "Intergenerational park", role: "Solo entry, IFA International Finsa Award", cover: "third-place",
      story: [["Two generations, one place", "Family structures in urban Bangladesh are changing. Older people look for health, income and dignity; children need room to create and learn. The proposal pairs them as guardian and child, instructor and learner, producer and explorer."],
        ["Set in a park", "Parks are accessible, easily watched over and ecologically rich. Three were studied as possible sites: Solar Park in Khulna, Niketan Park in Dhaka and Maijdee Park in Noakhali."],
        ["Low cost, all seasons", "Bamboo, straw thatch and Jutex board modules give outdoor, semi-outdoor and indoor space. In the rains the taller boxes stack to shade the edge. The estimated total is 73,400 BDT, about 716 euros at the time."]],
      figs: [["third-pavilion", "The pavilion in use"], ["third-modules", "Materials, furniture modules and cost"], ["third-inside", "Between the modules"]] },

    { id: "expo-pavilion", wide: 1, cats: ["civic", "comp"], title: "Bangladesh Pavilion Proposal, Expo 2020 Dubai", sub: "A hospitable invitation to beautiful Bangladesh",
      year: "2016", place: "Dubai, U.A.E.", type: "Civic exhibition", role: "Team leader, group competition entry", cover: "pavilion-view",
      story: [["The flag as a building", "A green canopy stands for the country's lush landscape. The red amphitheater at its heart stands for the history of sacrifice."],
        ["Past, present, future", "Visitors rise through three levels. The Revolution Gallery and the Achievement Gallery tell the nation's story, and a central void carries the celebration up to the sky."],
        ["Alive all day", "Folk and contemporary performances fill the amphitheater, surrounded by handicrafts, handloom and traditional food."],
        ["The competition", "Organized by the Department of Architecture, AIUB, in association with the Institute of Architects Bangladesh."]],
      figs: [["pavilion-front", "Front view at night"], ["pavilion-section", "Section through the central amphitheater"], ["pavilion-axon", "The green canopy around the red court"]] },

    { id: "rupsha", wide: 1, cats: ["home"], title: "Apartment Group Project, Rupsha", sub: "Enhancing residents' quality of life through social spaces",
      year: "2016", place: "Rupsha, Khulna", type: "Residential community", role: "Team leader, team of two", cover: "apartment-court",
      story: [["The question", "Khulna needs compact living, but vertical housing often costs people their neighbours. The study looked at quality of life in apartments through social, economic, environmental and political factors."],
        ["Three scales of meeting", "Social space is planned at every level: active circulation and shared landings on each floor, a common ground between the blocks, and an open edge toward the city."],
        ["The homes", "Units of 1,850 and 1,250 sq ft surround a playground, with shops, an indoor play zone, a mosque and a small restaurant at ground level."]],
      figs: [["apartment-site", "Proposed ground floor plan and program"], ["apartment-units", "Unit layouts and axonometric views"], ["apartment-concept", "Conceptual diagram"], ["apartment-wards", "Constraints and possibilities of the catchment area"]] },

    { id: "wood", cats: ["home"], title: "Bespoke Organic Wood Furniture & Residential Interiors", sub: "Pieces and rooms shaped around the grain",
      year: "", place: "Bangladesh", type: "Furniture and interiors", role: "", art: "rings",
      story: [["The work", "Made-to-order furniture in organic wood, designed together with the residential interiors it belongs to."]], figs: [] }
  ],

  /* [asset, caption, location, width/height]. The last value is optional; it keeps the page from jumping while images load. */
  photos: [
    ["photo-street-wall", "Every street has something to say", "Street", "1800/1200"],
    ["photo-haor-tree", "Roots in the water", "Tanguar Haor, Sunamganj", "1509/1476"],
    ["photo-stmartin-dusk", "Sunset", "Saint Martin's Island", "1800/1350"],
    ["photo-fire", "A light", "Lifestyle", "960/689"],
    ["photo-corridor", "Corridor", "Architecture", "648/972"],
    ["photo-haor-boat", "Boat and drowned trees", "Tanguar Haor, Sunamganj", "1800/1184"],
    ["photo-instruments", "Two instruments", "Conceptual", "734/960"],
    ["photo-stmartin-walker", "Walking the tide line", "Saint Martin's Island", "1800/1356"],
    ["photo-camels", "Waiting", "India", "1800/946"],
    ["photo-haor-still", "Still water", "Tanguar Haor, Sunamganj", "1368/1536"],
    ["photo-cat", "Window light", "Animals", "1800/1201"],
    ["photo-manali", "Above the clouds", "Manali, India", "1800/1011"],
    ["photo-haor-ferry", "Crossing", "Tanguar Haor, Sunamganj", "1800/1419"],
    ["photo-haor-fields", "Fields under the hills", "Sunamganj", "1800/1235"]
  ],
  art: [
    ["art-parrot", "Self-portrait with parrot", "Illustration", "1400/1012"],
    ["art-2125", "2125", "First-phase winning entry, National AI Art-A-Thon", "1600/1131"],
    ["art-roots", "Final-phase entry", "Honorable Mention, National AI Art-A-Thon", "1600/1600"]
  ],

  /* Add film reviews and essays here: { shelf: "film" | "culture" | "bangla", title, text, url } */
  essays: [],

  /* latest: [YouTube video id, title]. Leave it out until a video is public. */
  channels: [
    { name: "Yead's Cut", about: "Cinema criticism: psychological twists and grand illusions, taken apart until the credits roll.", url: "https://www.youtube.com/@YeadsCut" },
    { name: "Yead's Dugout", about: "Sports analysis, from world football tactics to Bangladesh cricket.", url: "https://www.youtube.com/@YeadsDugout", latest: ["-MmCgCiki5A", "হামজা নাকি রোনান? কার Panenka Kick সেরা?"] },
    { name: "Yead Time", about: "Travel and whatever hits me along the way.", url: "https://www.youtube.com/@YeadTime", latest: ["LuFDRgBVRUM", "চীনের জাতীয় স্টেডিয়াম ও অলিম্পিক পার্কে চমকপ্রদ ভ্রমণ !"] },
    { name: "Yead Talks", about: "Conversations and ideas.", url: "" }
  ]
};
