/**
 * Unofficial Alpine — Ski Blog Internship Application Data
 * Single source of truth for Oscar Medina ("Ski Bear")'s living application site.
 *
 * The site itself IS the application — drop edited off-piste MP4/WebM cuts
 * and your 1–3 minute intro video into assets/videos/ (or paste YouTube/Vimeo URLs)
 * and update any personal fields below before publishing to GitHub Pages.
 */
window.UA_APPLICATION_DATA = {
  meta: {
    publication: "Unofficial Alpine",
    tagline: "The Unofficial Voice of Alpine Meadows",
    blogUrl: "https://unofficialalpine.com",
    homeMountain: "Alpine Meadows",
    founded: "Est. 1961",
    summitElevation: "8,637 FT",
    baseElevation: "6,835 FT",
    seasonLabel: "2026–27 Season"
  },

  hero: {
    notchLabel: "Unofficial Alpine Internship",
    title: "Oscar Medina (“Ski Bear”)",
    subtitle: "Home Mountain: Alpine Meadows · 8,637 FT · Summit Six, Scott & Sherwood",
    lead: "Love skiing? Have something to say about it? Want to be part of the unofficial voice of Alpine Meadows? Here is my living application, straight from the mountain.",
    ctaLabel: "Watch Off-Piste Reel",
    ctaHref: "#show-us",
    backdropImage: "assets/images/alpine-hero-plate.jpg",
    backdropAlt: "Oscar Medina (Ski Bear) carving a steep sunlit chute at Alpine Meadows beneath Ward Peak and Sierra pines under a bluebird Tahoe sky"
  },

  aboutYou: {
    sectionTitle: "About You",
    sectionSubtitle: "The human behind the goggles, known around the lifts as Ski Bear.",
    name: "Oscar Medina",
    skiName: "Ski Bear",
    handles: "@DevOpsOscar · @sharepointoscar",
    homeBase: "Lake Tahoe & California",
    schoolCollege: "Academy of Art University, San Francisco (Digital Arts & Visual Foundation)",
    background: "Alumnus · Visual Storytelling, Photography, Published Author & Hands-On Principal Architect (34+ yrs)",
    bioLead:
      "Around the lifts and in my ski life, people know me as Ski Bear. I started out studying digital arts and visual storytelling in San Francisco before spending three-plus decades building complex systems, publishing four books, and chasing Sierra storm cycles every chance I get.",
    bioBody:
      "Unofficial Alpine has been my go-to morning read for real Alpine Meadows conditions since long before corporate rebrands arrived. I’m not applying to pad a resume; I’m applying because Alpine Meadows is where my head clears, my family skis, and where the best mountain stories still live.",
    portrait: "assets/images/oscar-portrait.jpg",
    portraitAlt: "Oscar Medina (Ski Bear) riding an Alpine Meadows chairlift wearing a white KASK helmet with mirrored visor reflecting the sunny snow slope and Sierra pines",
    links: [
      { label: "About Me (Beyond Tech)", url: "https://sharepointoscar.github.io/about-me/#beyond" },
      { label: "X · @DevOpsOscar", url: "https://x.com/DevOpsOscar" },
      { label: "Unofficial Alpine", url: "https://unofficialalpine.com" }
    ]
  },

  skiLife: {
    sectionTitle: "Your Ski Life",
    sectionSubtitle: "Home mountain, favorite lifts, and why Alpine Meadows still has no equal in Tahoe.",
    questions: [
      {
        prompt: "How long have you been skiing?",
        answer:
          "Over two decades of chasing Sierra snow, from crisp bluebird corn days in April to waist-deep Pacific storm cycles when the road up Alpine Meadows Road feels like its own expedition."
      },
      {
        prompt: "Where do you typically ski?",
        answer:
          "Alpine Meadows is home mountain: Summit Six, Scott Chair, Roundhouse, Lakeview, Sherwood Bowl, and the steep off-piste chutes and traverses across the Alpine ridgeline."
      },
      {
        prompt: "How often do you ski at Alpine Meadows?",
        answer:
          "All season long out of our Tahoe ski home, from early-season first turns in November through late-spring corn laps, prioritizing mid-week storm mornings and bell-to-bell weekends on the Alpine side."
      }
    ],
    loveMostPrompt: "What do you love most about skiing?",
    loveMost:
      "Stepping onto the snow early under a deep Sierra bluebird sky, reading wind transport and chalk along the upper ridgelines, dropping quiet off-piste chutes with good rhythm, and soaking in the fiercely independent, zero-ego community on the Alpine Meadows deck. Walking through the door to Thanksgiving dinner after an early-season morning at Alpine, and watching the Alpine Meadows patrol dog steal the show in the base area, sums up why there is nowhere else I’d rather spend winter.",
    trailMap: {
      title: "Ski Bear’s Alpine Meadows Map",
      subtitle: "Click any zone on Alpine Meadows to read my real on-hill notes from Ward Peak down to the Base Lodge.",
      image: "assets/images/alpine-meadows-trail-map.jpg",
      alt: "Vintage hand-painted trail map of Alpine Meadows showing Ward Peak, Summit Six, Alpine Bowl, Roundhouse, Scott Peak, Scott Chair, Lakeview, Sherwood Bowl, and the Base Lodge",
      zones: [
        {
          id: "ward-peak",
          label: "Ward Peak · 8,637 FT",
          lift: "Summit Six & High Traverse",
          x: 64,
          y: 22,
          terrain: "Steep Bowls, Cornices & Off-Piste Chutes",
          note: "The heartbeat of Alpine Meadows. Watching patrol work the upper ridge after a storm cycle and stepping out onto the High Traverse into Wolverine, Beaver, or Estelle Bowl is pure Sierra magic."
        },
        {
          id: "alpine-bowl",
          label: "Alpine Bowl & Roundhouse",
          lift: "Summit Six / Roundhouse Express",
          x: 50,
          y: 46,
          terrain: "Classic Frontside Amphitheater",
          note: "My daily barometer for snow quality, wind loading, and visibility. Great place to shoot crisp morning storm stills and check how the surface is setting up before heading deeper off-piste."
        },
        {
          id: "scott-peak",
          label: "Scott Peak · 8,289 FT",
          lift: "Scott Chair",
          x: 20,
          y: 40,
          terrain: "Chutes, Glades & Quiet Ridgelines",
          note: "Old-school Alpine soul. Tighter chutes, tree pockets that hold soft snow long after the frontside gets tracked, and some of the best candid chairlift conversations on the hill."
        },
        {
          id: "sherwood",
          label: "Sherwood & Lakeview",
          lift: "Lakeview / Sherwood Express",
          x: 33,
          y: 21,
          terrain: "South-Facing Bowls & Spring Corn",
          note: "When the sun warms the backside in March and April, dropping over Lakeview into Sherwood Bowl for velvet spring corn feels like having a private Sierra valley to yourself."
        },
        {
          id: "base-lodge",
          label: "Alpine Base Lodge · 6,835 FT",
          lift: "The Deck & Morning Roll Call",
          x: 56,
          y: 79,
          terrain: "Independent Alpine Culture",
          note: "Zero velvet ropes and zero resort pretension: just locals comparing snow notes on the sun deck, boots clacking on the stairs, and the spirit Unofficial Alpine has captured since 2008."
        }
      ]
    },
    gallery: [
      {
        id: "chute",
        image: "assets/images/skiing-chute.jpg",
        alt: "Ski Bear carving a steep sunlit alpine chute in a rust-orange jacket and red skis under a deep bluebird Sierra sky",
        title: "Steep Chutes Under Bluebird Sierra Sky",
        caption: "Pointing them down steep sunlit chalk on the Alpine side — high-altitude focus, clean fall-line rhythm, and pure Sierra joy.",
        location: "Alpine Meadows · Steep Off-Piste"
      },
      {
        id: "steeze",
        image: "assets/images/skiing-steeze.jpg",
        alt: "Ski Bear catching mid-air on skis in cobalt blue pants above a snowy run framed by tall Sierra pines and a classic chairlift",
        title: "Working on the Steeze",
        caption: "Air under the chairlift with Sierra pines in the backdrop — proof that skiing is equal parts craft and never taking yourself too seriously.",
        location: "Sierra Winter · Under the Chairs"
      },
      {
        id: "lift",
        image: "assets/images/oscar-portrait.jpg",
        alt: "Ski Bear riding an Alpine Meadows chairlift with the sunlit snow run reflected in his mirrored visor",
        title: "Chairlift Dispatch Ready",
        caption: "Eyes on wind transport, snow quality, and lift lines on the ride up — ready to file quick, honest mountain notes straight for Unofficial Alpine.",
        location: "Alpine Meadows · Morning Lift"
      }
    ]
  },

  creativeSide: {
    sectionTitle: "Your Creative Side",
    sectionSubtitle: "Every box Mark listed fits how I already explore, photograph, film, and write about mountain life.",
    interestsHeading: "Which areas interest you?",
    interests: [
      { id: "writing", label: "Writing ski reports and blog posts" },
      { id: "photography", label: "Photography" },
      { id: "video", label: "Video production and editing" },
      { id: "social", label: "Social media" },
      { id: "culture", label: "Ski culture, humor and storytelling" },
      { id: "weather", label: "Weather, snow science and mountain conditions" },
      {
        id: "other",
        label: "Other — Illustrated trail stories, snowpack field notes & interactive web storytelling"
      }
    ],
    experienceHeading: "Have you written, photographed, filmed, or created content before? Tell us about it.",
    experience:
      "Visual storytelling has been part of my DNA since my art-school days at the Academy of Art University in San Francisco. I’ve written four published books, delivered 91+ live talks worldwide, shot on-mountain photography and off-piste ski edits around Tahoe, and built bespoke web storytelling experiences — including this application. Whether it’s an honest storm-day photo report, a tight off-piste clip from the Alpine ridge, or a funny observation from the Summit Six line, I love crafting stories skiers actually enjoy reading and sharing.",
    highlights: [
      {
        metric: "4 Published Books",
        detail: "Author with Apress, Manning, and Wrox — comfortable turning technical or weather/snow observations into crisp, readable plain English."
      },
      {
        metric: "Art School Visual Craft",
        detail: "Trained in digital arts & composition in San Francisco — bringing vintage ski-editorial taste to photography, graphics, and layouts."
      },
      {
        metric: "On-Hill Photo & Video",
        detail: "Shoots real on-mountain stills, POV and follow-cam off-piste skiing clips, and live Tahoe mountain dispatches on X (@DevOpsOscar)."
      }
    ]
  },

  showUs: {
    sectionTitle: "Show Us What You’ve Got!",
    sectionSubtitle: "My off-piste skiing video reel and 1–3 minute Unofficial Alpine intro, embedded right here inside the application.",
    requirementNote:
      "Mark’s requirement for UA Interns: real off-piste skiing footage alongside the 1–3 minute intro video. All clips play directly inside this page.",
    offPisteClips: [
      {
        id: "offpiste-1",
        title: "Off-Piste Edit 01 — Steep Chutes & Alpine Terrain",
        terrain: "Alpine Meadows · Off-Piste / Steep Chutes",
        duration: "0:45 – 1:15",
        // Drop MP4/WebM in assets/videos/ (e.g. "assets/videos/offpiste-chutes.mp4") or set a YouTube/Vimeo URL
        videoUrl: "",
        posterImage: "assets/images/skiing-chute.jpg",
        description:
          "Primary off-piste reel cut from my Alpine Meadows footage — steep pitch control, variable Sierra snow, and clean fall-line skiing on the Alpine side."
      },
      {
        id: "offpiste-2",
        title: "Off-Piste Edit 02 — Storm Cycle & Trees",
        terrain: "Alpine Meadows · Powder & Glades",
        duration: "0:30 – 1:00",
        videoUrl: "",
        posterImage: "assets/images/skiing-steeze.jpg",
        description:
          "Storm-day turns, tree pockets off Scott Chair, natural hits, and the joy of early-morning Sierra snow."
      },
      {
        id: "offpiste-3",
        title: "Off-Piste Edit 03 — Spring Corn & Ridgeline Traverse",
        terrain: "Alpine Meadows · High Traverse & Sherwood",
        duration: "0:30 – 1:00",
        videoUrl: "",
        posterImage: "assets/images/oscar-portrait.jpg",
        description:
          "High-elevation traverses, wide-open bowl turns, and the unmistakable spring Alpine Meadows experience."
      }
    ],
    introVideo: {
      title: "1–3 Minute Intro Video — Meet Ski Bear",
      prompt:
        "Share a short video (1–3 minutes) introducing yourself, telling us why you love skiing, or showing us something you think belongs on Unofficial Alpine.",
      posterImage: "assets/images/oscar-portrait.jpg",
      // Drop local MP4 in assets/videos/ua-intro.mp4 or paste YouTube/Vimeo embed link
      videoUrl: "",
      standbyNote:
        "Intro video slot wired directly into this page — drop assets/videos/ua-intro.mp4 (or paste a YouTube/Vimeo URL in data/application-data.js) for instant inline playback."
    }
  },

  finalQuestion: {
    sectionTitle: "The Final Question",
    question: "Why should Unofficial Alpine pick you as an intern?",
    paragraphs: [
      "First, Alpine Meadows isn’t a weekend novelty for me; it is home. I ski it from early-season turns through spring corn, pay close attention to wind, snowpack, and lift operations, and genuinely care about preserving the independent, laid-back Alpine Meadows culture Unofficial Alpine has championed since 2008.",
      "Second, I show up, follow through, and ship. Between mountain photography, off-piste video edits, weather and terrain field notes, and plain-English storytelling with a healthy sense of humor, I can hand Mark clean, publish-ready photos, clips, and reports straight from the hill with zero corporate resort PR speak.",
      "Finally, anyone who builds a custom vintage Alpine Meadows website just to apply for an independent ski blog clearly brings the right blend of obsession, creativity, and appreciation for the glorious absurdities of ski life."
    ],
    logoStory: {
      title: "The A\u00A0·\u00A0M\u00A0·\u00A0O Cryptogram",
      summary:
        "Look closely at the classic circular Alpine Meadows logo and it reads like a hidden family cryptogram: the summit peak forms A for my daughter Adriana, the mountain ridge forms M for my wife Marisa, and the O circle framing the whole mark stands for Oscar.",
      cipherNote: "Decoded from the logo geometry: A (peak) · M (ridges) · O (circle).",
      initials: [
        { letter: "A", name: "Adriana", clue: "Summit Peak · Daughter" },
        { letter: "M", name: "Marisa", clue: "Twin Ridges · Wife" },
        { letter: "O", name: "Oscar", clue: "Outer Circle · Ski Bear" }
      ]
    },
    closingQuote:
      "“We’re looking for enthusiasm, creativity, mountain knowledge, and a healthy appreciation for the absurdities of ski life. Previous professional experience is not required.”",
    signoff: "— Oscar Medina (“Ski Bear”) · Alpine Meadows, Lake Tahoe"
  }
};
