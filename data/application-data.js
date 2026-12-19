/**
 * Unofficial Alpine — Ski Blog Internship Application Data
 * Single source of truth for Oscar Medina ("Bear")'s interactive application.
 *
 * Update placeholder values (marked with TODO comments) and drop edited off-piste
 * MP4/WebM files into assets/videos/ (or paste YouTube/Vimeo/Google Drive URLs)
 * before publishing to GitHub Pages.
 */
window.UA_APPLICATION_DATA = {
  meta: {
    publication: "Unofficial Alpine",
    tagline: "The Unofficial Voice of Alpine Meadows",
    blogUrl: "https://unofficialalpine.com",
    recipientName: "Mark Fisher",
    // TODO: Add Mark Fisher's Unofficial Alpine email address before sending via mailto:
    recipientEmail: "",
    emailSubject: "UA Intern Application — Oscar Medina (Bear)",
    homeMountain: "Alpine Meadows",
    summitElevation: "8,637 FT",
    baseElevation: "6,835 FT",
    seasonLabel: "2026–27 Season"
  },

  intro: {
    headline: "Ski Blog Internship Application",
    lead: "Love skiing? Have something to say about it? Want to be part of the unofficial voice of Alpine Meadows and Palisades Tahoe? We’d like to hear from you.",
    body: "Unofficial Alpine is looking for enthusiastic ski-minded interns to contribute to our independent ski blog. We’re interested in people who love the mountains, have a sense of humor, enjoy telling stories, and want to share their perspective on skiing and mountain life."
  },

  aboutYou: {
    name: "Oscar Medina (Bear)",
    handles: "@DevOpsOscar · @sharepointoscar",
    // TODO: Fill in your preferred email address for Mark to reply to
    email: "",
    // TODO: Fill in your mobile number for mountain-day coordination
    phone: "",
    schoolCollege: "Academy of Art University, San Francisco (Digital Arts & Visual Foundation)",
    yearMajor: "Alumnus · Digital Arts, Visual Storytelling & Hands-On Principal Architect (34+ yrs)",
    homeBase: "Lake Tahoe & California",
    portrait: "assets/images/oscar-portrait.jpg",
    portraitAlt: "Oscar Medina on the chairlift wearing a white KASK helmet with mirrored visor reflecting the sunny snow slope and Sierra pines",
    aboutMeUrl: "https://sharepointoscar.github.io/about-me/#beyond",
    xUrl: "https://x.com/DevOpsOscar"
  },

  skiLife: {
    // TODO: Replace with your exact years skiing (e.g., "20+ seasons chasing Sierra snow")
    yearsSkiing: "",
    typicalSkiLocation:
      "Alpine Meadows is home mountain — Summit Six, Scott Chair, Sherwood, Lakeview, and steep chutes off the Alpine ridgeline.",
    // TODO: Replace with your typical days per season at Alpine Meadows (e.g., "35–45+ days per season out of our Tahoe home")
    alpineFrequency: "",
    loveMost:
      "Chasing steep Sierra chutes under a bluebird sky, linking high-speed Summit-to-Base laps before the crowds wake up, and the fiercely independent, zero-ego community on the Alpine Meadows deck. Walking through the door to Thanksgiving dinner after a 51.1 mph morning at Alpine — and still getting outrun by the Alpine Meadows patrol dog — sums up why there is nowhere else I’d rather ski.",
    telemetry: {
      headline: "Fastest Laps — Two Seasons, Two Lines at Alpine Meadows",
      summary:
        "Same summit, same base, two seasons apart, two different lines. 2023 wins on the clock (2:01). 2024 wins the drag race (28.8 s @ 65 mph).",
      posterImage: "assets/images/fastest-laps.jpg",
      posterAlt:
        "Fastest Laps GPS telemetry infographic comparing 2023 Strava and 2024 Slopes top-to-base ski runs at Alpine Meadows alongside Oscar's gated-manual Audi R8",
      stats: [
        { value: "64.7 mph", label: "2024 Slopes Top Speed" },
        { value: "2:01", label: "2023 Top-to-Base (1,561 ft)" },
        { value: "28.8 s", label: "2024 Quarter Mile @ 65 mph" },
        { value: "51.1 mph", label: "Nov 2026 Early-Season Lap" }
      ],
      note: "GPS tracks recorded on Strava (Feb 17, 2023) and Slopes (Jan 23, 2024) at Alpine Meadows."
    },
    gallery: [
      {
        id: "chute",
        image: "assets/images/skiing-chute.jpg",
        alt: "Oscar Medina carving a steep sunlit alpine chute in a rust-orange jacket and red skis under a deep cobalt Sierra sky",
        title: "Steep Chutes Under Bluebird Sierra Sky",
        caption: "Pointing them down steep sunlit chalk on the Alpine side — where high-altitude focus meets pure mountain flow.",
        location: "Alpine Meadows · Steep Pitch"
      },
      {
        id: "steeze",
        image: "assets/images/skiing-steeze.jpg",
        alt: "Oscar Medina catching mid-air on skis in cobalt blue pants above a snowy run framed by tall pines and a chairlift",
        title: "Working on the Steeze",
        caption: "Air under the chairlift with Sierra pines in the backdrop — proof that skiing is equal parts precision and not taking yourself too seriously.",
        location: "Sierra Winter · Under the Chairs"
      },
      {
        id: "lift",
        image: "assets/images/oscar-portrait.jpg",
        alt: "Oscar Medina riding an Alpine chairlift with the sunlit snow run reflected in his mirrored visor",
        title: "Chairlift Dispatch Ready",
        caption: "Phone out on the ride up, eyes on wind transport, snow quality, and lift lines — ready to send quick field notes straight to Unofficial Alpine.",
        location: "Alpine Meadows · Morning Lift"
      }
    ]
  },

  creativeSide: {
    interests: [
      {
        id: "writing",
        label: "Writing ski reports and blog posts",
        checked: true
      },
      {
        id: "photography",
        label: "Photography",
        checked: true
      },
      {
        id: "video",
        label: "Video production and editing",
        checked: true
      },
      {
        id: "social",
        label: "Social media",
        checked: true
      },
      {
        id: "culture",
        label: "Ski culture, humor and storytelling",
        checked: true
      },
      {
        id: "weather",
        label: "Weather, snow science and mountain conditions",
        checked: true
      },
      {
        id: "other",
        label: "Other",
        checked: true,
        isOther: true,
        otherValue: "GPS run telemetry graphics, trail-condition field notes & interactive web storytelling"
      }
    ],
    experience:
      "Visual storytelling has been part of my DNA since my art-school days at the Academy of Art University in San Francisco. I’ve written four published books, delivered 91+ live talks worldwide, designed custom GPS ski telemetry posters (like Fastest Laps), shot action stills and off-piste ski edits around Tahoe, and built interactive web experiences — including this application. Whether it’s a punchy storm-day photo dispatch, a 60-second off-piste clip, or a humorous mountain observation from the Summit lift line, I know how to ship stories people actually enjoy reading and sharing.",
    highlights: [
      {
        metric: "4 Books",
        detail: "Published author (Apress, Manning, Wrox) — comfortable turning complex observations into crisp, readable prose."
      },
      {
        metric: "Art School + Visual Craft",
        detail: "Trained in visual composition & digital arts in San Francisco; designs custom telemetry graphics and ski posters."
      },
      {
        metric: "Live Mountain Media",
        detail: "Regularly shoots on-mountain photography, POV/follow-cam off-piste video, and rapid Tahoe dispatches on X (@DevOpsOscar)."
      }
    ]
  },

  showUs: {
    requirementNote:
      "Mark’s requirement for UA Interns: real off-piste skiing footage alongside the 1–3 minute intro video. Drop finished MP4/WebM cuts into assets/videos/ or paste a shareable URL below.",
    offPisteClips: [
      {
        id: "offpiste-1",
        title: "Off-Piste Edit 01 — Steep Chutes & Alpine Terrain",
        terrain: "Alpine Meadows · Off-Piste / Steep Chutes",
        duration: "0:45 – 1:15",
        // TODO: Set to "assets/videos/offpiste-chutes.mp4" or a YouTube/Vimeo/Drive link once edited from Mac footage
        videoUrl: "",
        posterImage: "assets/images/skiing-chute.jpg",
        description:
          "Primary off-piste skiing reel cut from local Mac footage — showing steep pitch control, variable Sierra snow, and clean fall-line skiing on the Alpine side."
      },
      {
        id: "offpiste-2",
        title: "Off-Piste Edit 02 — Storm Cycle & Trees",
        terrain: "Alpine Meadows · Powder & Glades",
        duration: "0:30 – 1:00",
        // TODO: Set to "assets/videos/offpiste-storm.mp4" or a shareable link
        videoUrl: "",
        posterImage: "assets/images/skiing-steeze.jpg",
        description:
          "Off-piste storm-day turns, natural hits, and mountain atmosphere from early-morning laps."
      },
      {
        id: "offpiste-3",
        title: "Off-Piste Edit 03 — Spring Corn & Ridgeline Traverse",
        terrain: "Alpine Meadows · High Traverse & Bowls",
        duration: "0:30 – 1:00",
        // TODO: Set to "assets/videos/offpiste-bowls.mp4" or a shareable link
        videoUrl: "",
        posterImage: "assets/images/oscar-portrait.jpg",
        description:
          "High-elevation traverses, wide-open bowl turns, and the spring Alpine Meadows experience."
      }
    ],
    introVideo: {
      prompt:
        "Share a short video (1–3 minutes) introducing yourself, telling us why you love skiing, or showing us something you think belongs on Unofficial Alpine.",
      helper: "YouTube, Vimeo, Google Drive, or a local MP4 path (assets/videos/intro.mp4).",
      // TODO: Paste your 1–3 minute intro video URL or local path (e.g., "assets/videos/ua-intro.mp4")
      videoUrl: ""
    }
  },

  finalQuestion: {
    question: "Why should Unofficial Alpine pick you as an intern?",
    paragraphs: [
      "First: Alpine Meadows isn’t a weekend novelty for me — it’s my home mountain. I ski it early season through spring corn, pay close attention to wind, snowpack, and lift operations, and genuinely care about preserving the independent, laid-back Alpine Meadows culture that Unofficial Alpine has championed since 2008.",
      "Second: I actually follow through and ship. Between photography, off-piste video edits, custom GPS telemetry breakdowns, and plain-English storytelling with a healthy sense of humor, I can hand Mark clean, publish-ready photos, clips, and mountain reports straight from the hill — zero corporate PR speak, zero drama.",
      "Third: there’s a personal detail I love sharing with fellow Alpine regulars — the classic circular Alpine Meadows logo literally holds the first initials of my whole family: A for my daughter Adriana, M for my wife Marisa, and the O circle framing it all for Oscar. That mountain has our family’s initials baked right into its emblem.",
      "Finally: anyone willing to build an Alpine Meadows–branded interactive site instead of replying to a blank text form clearly has the right mix of enthusiasm, creativity, and appreciation for the glorious absurdities of ski life."
    ],
    logoStory: {
      title: "A Cool Detail for Mark: A · M · O",
      intro: "The classic Alpine Meadows circular logo carries the first initials of my daughter, my wife, and me — hidden right in plain sight.",
      initials: [
        {
          id: "a",
          letter: "A",
          name: "Adriana",
          role: "Daughter",
          note: "The bold A climbing toward the summit peak — for my daughter, Adriana."
        },
        {
          id: "m",
          letter: "M",
          name: "Marisa",
          role: "Wife",
          note: "The sweeping M mountain ridges anchoring the base — for my wife, Marisa."
        },
        {
          id: "o",
          letter: "O",
          name: "Oscar",
          role: "Me (Bear)",
          note: "The O circle holding the whole mountain together — for Oscar. A · M · O."
        }
      ]
    },
    closingNote:
      "We’re looking for enthusiasm, creativity, mountain knowledge, and a healthy appreciation for the absurdities of ski life. Previous professional experience is not required."
  }
};
