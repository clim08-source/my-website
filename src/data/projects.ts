/** How a project shows up on the home and projects pages. */
export type ProjectCard = {
  /** The question the project answers, under the left of the cover. */
  question: string;
  /** How it was made (or what it won), under the right. */
  method: string;
  image: string;
  alt: string;
  /** Tailwind object-position class, when the centre crop isn't right. */
  position?: string;
};

export type Project = {
  /** Used in the link to this project: /projects#<slug> opens its popup. */
  slug: string;
  title: string;
  /** The line under the popup's title. */
  tagline?: string;
  /** Role, type, year, award… in the panel at the top of the popup. */
  facts?: { label: string; value: string }[];
  /** One or two lines describing the project. */
  summary: string;
  /** Leave out to keep a project off the projects page (its link still works). */
  card?: ProjectCard;
  /** Fuller write-up shown in the popup, one string per paragraph. */
  description: string[];
  /** "Technical stack" list after the write-up: each tool and its use. */
  stack?: { name: string; use: string }[];
  image: string;
  alt: string;
  /** "contain" shows the whole image (charts); the default crops to fill. */
  fit?: "contain";
  /**
   * A case study told mostly through a slide deck. When set, the popup shows
   * the write-up, then the slides, then the demo video, instead of the usual
   * video-first layout.
   */
  caseStudy?: {
    contribution: string;
    /** Slide images (all the same size), one per slide, in order. */
    slides: { src: string; alt: string }[];
    slideWidth: number;
    slideHeight: number;
    /** The deck as a PDF, as a path under /public. */
    deckPdf: string;
    videoCaption: string;
  };
  /** Extra charts or screenshots shown under the write-up in the popup. */
  figures?: { src: string; alt: string; width: number; height: number }[];
  /**
   * Demo video, as a path under /public. The popup shows a placeholder until
   * the file exists, so it's safe to list it before the video is added.
   */
  video?: string;
  /** Shown as logo tiles; an empty icon shows the name instead. */
  /** The images are charts: serve them untouched (recompressing softens their
   * text) and give the figures one matching shape. */
  chartImages?: boolean;
  /** Size each pair of figures so the two are the same height. */
  matchFigureHeights?: boolean;
  tech: { name: string; icon: string }[];
  links: { label: string; href: string }[];
};

/**
 * In reading order down the projects page, alternating right and left.
 */
export const PROJECTS: Project[] = [
  {
    slug: "homebuddy",
    card: {
      question: "how can we help seniors age at home?",
      method: "homeBuddy - hackathon win",
      image: "/home/project-homebuddy.png",
      alt: "HomeBuddy voice assistant greeting a patient",
    },
    title: "homeBuddy",
    tagline: "AI voice companion with three way usage",
    facts: [
      { label: "Role", value: "Frontend & AI Integration Developer" },
      { label: "Type", value: "Full-stack AI Web App" },
      { label: "Year", value: "November 2026" },
      { label: "Award", value: "WiE Hackathon - 3rd Overall" },
    ],
    summary:
      "A daily voice check-in that helps seniors age at home instead of in a care facility.",
    description: [
      "Built in 6 hours at the Waterloo Women in Engineering hackathon, homeBuddy brings the reassurance of a nursing home’s daily check-in to older adults living at home. Health problems like missed meals, dehydration and skipped medications build slowly, and often nobody notices until they end in an emergency room visit. We eventually won third place overall out of 20+ teams, while competing in the PointClickCare stream.",
      "The older adult taps one big button and Rosie, an AI voice companion, starts a friendly conversation about sleep, meals, drinks, pain, mood, falls and medications, followed by any questions their doctor has added. Nothing needs to be typed. At the end they can ask their care team a question, and Rosie brings back the answer on the next call.",
      "After each call the day is marked green, yellow or red. The AI doesn’t choose the colour: it only reports what was said, and a fixed set of rules decides, so the same answers always give the same result and every flag can explain why it was raised. A yellow that keeps coming back turns red, and urgent words like “I fell” alert the care team and family straight away.",
      "Doctors see every patient on a dashboard, red first, and record how each alert was handled. Family members get a read-only view of today’s colour, the latest summary and each alert’s progress.",
    ],
    stack: [
      { name: "TanStack Start (React, TypeScript, Tailwind CSS)", use: "Full-stack framework" },
      { name: "Gemini Live", use: "Two-way voice agent" },
      { name: "Gemini Flash", use: "Turn each transcript into answers" },
      { name: "Supabase", use: "Database and sign-in" },
      { name: "Figma", use: "Design, focusing on large text and high contrast for older eyes" },
    ],
    image: "/home/project-homebuddy.png",
    alt: "HomeBuddy voice assistant interface greeting a patient",
    video: "/projects/homebuddy.mp4",
    figures: [
      {
        src: "/projects/homebuddy-care.png",
        alt: "HomeBuddy doctor’s dashboard listing patients by colour, with open alerts below",
        width: 1504,
        height: 1600,
      },
      {
        src: "/projects/homebuddy-family.png",
        alt: "HomeBuddy family view showing a patient who needs attention and the care team’s follow-up",
        width: 1600,
        height: 1112,
      },
    ],
    tech: [
      { name: "React", icon: "/home/react.svg" },
      { name: "TypeScript", icon: "/home/typescript.svg" },
      { name: "Gemini Live API", icon: "/home/gemini.svg" },
      { name: "Supabase", icon: "/home/supabase.svg" },
      { name: "Figma", icon: "/home/figma.svg" },
    ],
    links: [
      {
        label: "Live site",
        href: "https://codebase-launchpad-studio.lovable.app/",
      },
      { label: "GitHub", href: "https://github.com/winnie-c8/homeBuddy" },
    ],
  },
  {
    slug: "haptic-navigation",
    card: {
      question: "how can you find your way by touch alone?",
      method: "published research paper",
      image: "/projects/covers/haptic-navigation.png",
      alt: "Labelled drawing of the device: a motor in a wristband on each wrist, wired to a microcontroller and batteries on the upper arm, which connects to a phone app",
    },
    title: "Haptic Navigation Prototype",
    tagline: "research project for future science leaders @ TELUS science world",
    facts: [
      { label: "Type", value: "Physical Prototype and Android App" },
      { label: "Year", value: "May 2026" },
      { label: "Award", value: "Best Presentation - Applied Science" },
    ],
    summary:
      "A pair of vibrating wristbands that give walking directions by touch, for people with visual impairments.",
    description: [
      "On foot, navigation apps ask you to look down at your phone or listen through headphones, and both take attention away from the street. That matters especially for people with visual impairments. I designed and built a wearable that gives directions by touch instead: a wristband on each arm, where a buzz on the left means turn left and a buzz on the right means turn right.",
      "When Google Maps sends a turn notification, an Android app reads it, picks out “left” or “right”, and sends it over Bluetooth to an ESP32 microcontroller worn on the upper arm, which runs the motor on that wrist. Using Maps for the directions keeps the device itself simple and inexpensive.",
      "I wired the circuit, wrote the ESP32 code in C++, and made the app in Kotlin by combining and modifying two open-source projects, Simple Bluetooth Terminal and Notification Forwarder.",
      "The paper is a research protocol: it reviews earlier haptic devices, documents the prototype, and sets out how to test it. The first phase measures accuracy and delay on walks of about 100, 300 and 500 metres, and the second rates ease of use, comfort and perceived success. The next version would replace the wires and breadboards with something wireless and pocket-sized.",
      "Published in the Future Science Leaders 2026 eSTEAMed Journal as “Investigating the Efficacy of Haptic Sensations in Assisting Navigation for Visually Impaired Individuals: A Plausibility Protocol.”",
    ],
    stack: [
      { name: "ESP32", use: "Receives wireless commands, distributes power, drives haptic motors" },
      { name: "Arduino", use: "Compiles firmware, controls ESP32" },
      { name: "C++", use: "Programming Arduino" },
      { name: "Kotlin", use: "App parsing Google Maps notifications" },
    ],
    matchFigureHeights: true,
    image: "/projects/haptic-navigation.png",
    alt: "Labelled drawing of the device on a model: a motor in a wristband on each wrist, wired to a microcontroller and batteries on the upper arm, which connects to a phone app that receives direction notifications",
    figures: [
      {
        src: "/projects/haptic-navigation-prototype.jpg",
        alt: "Early prototype on a table: an ESP32 on two breadboards, wired to a battery pack and two coin motors",
        width: 1280,
        height: 792,
      },
      {
        src: "/projects/haptic-navigation-code.jpg",
        alt: "Flowchart of the ESP32 code: it reads a character and turns on the right motor, turns on the left motor, or turns both off",
        width: 1248,
        height: 799,
      },
      {
        src: "/projects/haptic-navigation-circuit.jpg",
        alt: "Circuit diagram of the ESP32, two vibration motors and three AAA batteries",
        width: 1108,
        height: 895,
      },
      {
        src: "/projects/haptic-navigation-system.jpg",
        alt: "System diagram: Google Maps sends a notification, the Android app reads left or right from it and signals the ESP32 over Bluetooth, and the ESP32 runs the matching motor",
        width: 1082,
        height: 928,
      },
    ],
    tech: [
      { name: "ESP32", icon: "" },
      { name: "Arduino", icon: "/home/arduino.svg" },
      { name: "C++", icon: "/home/cplusplus.svg" },
      { name: "Kotlin", icon: "/home/kotlin.svg" },
    ],
    links: [
      {
        label: "Read the paper",
        href: "https://futurescienceleaders.com/blog/2026/06/investigating-the-efficacy-of-haptic-sensations-in-assisting-navigation-for-visually-impaired-individuals-a-plausibility-protocol/",
      },
    ],
  },
  {
    slug: "pwhl-vs-nhl",
    card: {
      question: "how do the pwhl and nhl differ?",
      method: "comparisons and shot maps in R",
      image: "/home/project-pwhl.png",
      alt: "Hex-bin maps of where shots are taken from in the NHL and PWHL, both clustered in front of the net",
    },
    title: "PWHL vs NHL",
    tagline: "statistical analysis of PWHL versus NHL play using open source data",
    facts: [
      { label: "Type", value: "Data Analysis" },
      { label: "Year", value: "November 2026" },
    ],
    summary:
      "A statistical look at how play in the Professional Women’s Hockey League differs from the NHL.",
    description: [
      "How different is the game in the Professional Women’s Hockey League from the NHL? This analysis compares the two across scoring, league-wide rates, shot locations, shot types and angles, and goaltending, using every regular-season game from 2023-24 (the PWHL’s first season) to 2025-26.",
      "PWHL games are lower scoring and tighter: 4.7 goals a game against 6.1 in the NHL, with half of PWHL games decided by a single goal. Teams in both leagues get about the same number of shots on goal, so the gap comes from what happens to those shots: 7.8% of PWHL shots go in, compared with 9.9% in the NHL.",
      "It isn’t shot selection. PWHL teams shoot from just as close and from slightly more central angles, and if their shots went in as often as similar NHL shots, they would score slightly more than the NHL does. The whole gap is in finishing or goaltending, and it sits in close and mid-range wrist shots and backhands.",
      "Within each league, who takes the shot matters far more than who stops it. After adjusting for shot quality, the typical difference between shooters is about 1.9 percentage points of shooting %, against 0.5 (NHL) and 0.6 (PWHL) between goalies. That compares players within a league, so it can’t say how much of the gap between the leagues comes from shooting versus goaltending.",
      "Built in R with the tidyverse, using play-by-play data from the PWHL and NHL through fastRhockey and rinks drawn with sportyR. Shot quality and goals saved above expected come from logistic regressions on shot distance, angle and type, and the shooter and goalie comparison adds a random effect for each player with lme4.",
    ],
    chartImages: true,
    image: "/home/project-pwhl.png",
    alt: "Hex-bin maps of where shots are taken from in the NHL and PWHL, both clustered in front of the net",
    fit: "contain",
    figures: [
      {
        src: "/projects/pwhl-01_goals_per_game.png",
        alt: "Chart of goals per game in the PWHL and NHL",
        width: 2700,
        height: 1650,
      },
      {
        src: "/projects/pwhl-14_shot_quality_gap.png",
        alt: "Chart of PWHL shooting percentage if shots were scored at NHL rates",
        width: 2700,
        height: 1500,
      },
      {
        src: "/projects/pwhl-12_shooting_by_type.png",
        alt: "Chart of shooting percentage by shot type in the PWHL and NHL",
        width: 2700,
        height: 1650,
      },
      {
        src: "/projects/pwhl-15_shooters_vs_goalies.png",
        alt: "Chart of the typical difference in shooting percentage between shooters and between goalies: 1.9 points for shooters in both leagues, against 0.5 for NHL goalies and 0.6 for PWHL goalies",
        width: 2400,
        height: 1650,
      },
    ],
    tech: [{ name: "R", icon: "/home/r.svg" }],
    links: [
      {
        label: "Live site",
        href: "https://clim08-source.github.io/pwhl-vs-nhl/",
      },
    ],
  },
  {
    slug: "boxtalgia",
    card: {
      question: "how can you relive memories?",
      method: "rekindle designathon winner",
      image: "/projects/covers/boxtalgia.png",
      alt: "Boxtalgia home page: “Nostalgia in a box” drawn on the side of a box",
    },
    title: "Boxtalgia",
    tagline: "online prototype of subscription box allowing reliving of nostalgic memories",
    facts: [
      { label: "Role", value: "Product and UI/UX Designer" },
      { label: "Type", value: "Product and Case Study" },
      { label: "Year", value: "November 2026" },
      { label: "Award", value: "rekindle designathon 3rd overall" },
    ],
    summary: "Personalized nostalgia kits for people far from home.",
    description: [],
    image: "/projects/boxtalgia.png",
    alt: "Boxtalgia home page: “Nostalgia in a box” drawn on the side of a box, with a Begin button",
    video: "/projects/boxtalgia.mp4",
    caseStudy: {
      contribution:
        "I led product ideation and design research, focusing on the intended user experience. To start, I directed the team through ideations to answer the competition’s open-ended prompt. In discovery, I ran observations with the AEIOU framework (activities, environments, interactions, objects and users) and pulled them into shared themes. To define the problem, I turned those themes into problem statements and proto-personas, including Amina. To ideate, I storyboarded the journey of ordering a box, which we cut down to the prototype’s three user tasks. During development, I made sure to keep designs cohesive with the theme, and ensure accessibility standards were followed. I created the overall pitch and the following case study, leading to a third place finish out of 30+ teams from across the GTA.",
      slideWidth: 1920,
      slideHeight: 1080,
      slides: [
        {
          src: "/projects/boxtalgia-slide-01.jpg",
          alt: "Slide 1, cover: “Bring home here. Boxtalgia.” Personalized nostalgia kits for the homesick. 3rd place of 30 teams, 1-day designathon, Rekindle 2026. Team: Caitlin Lim, Kaitlyn Chan, Valavan Marakathalingasivam, Umayeer Ahsan.",
        },
        {
          src: "/projects/boxtalgia-slide-02.jpg",
          alt: "Slide 2, The Challenge: a child leaning on a rainy train window. Prompt: how might we use design and technology to help people preserve, revisit, or share the moments, places, and rituals that shaped them? We focused on people far from home: about two in three international students feel homesick at least sometimes, and recent immigrants report more loneliness than people born in Canada.",
        },
        {
          src: "/projects/boxtalgia-slide-03.jpg",
          alt: "Slide 3, Meet Amina: an illustrated persona, a composite built from newcomer interviews in the press — 34, moved from Syria to Toronto, lives alone. Quotes we heard: “How badly I would miss my mother’s dishes,” “When I think about Syria, I don’t think about possessions, but of specific feelings and the memories attached to them,” and “That one familiar thing made me feel much less homesick.” Pain points: homesickness arrives unpredictably, she longs to remember what home is like, and feels unconnected from her family.",
        },
        {
          src: "/projects/boxtalgia-slide-04.jpg",
          alt: "Slide 4, Research to Insights. What we learned, and what it changed: smell beats sight at triggering memory, so every box ships a scented candle; food from home is one of the strongest triggers, so a family-style recipe and spices; identity travels with possessions, so real objects like stamps from home; remembering past resilience helps people cope, so each item tells its story. Beside it, handwritten AEIOU observation charts that feed into shared themes such as sense anchors, loneliness and social connection, and identity.",
        },
        {
          src: "/projects/boxtalgia-slide-05.jpg",
          alt: "Slide 5, From Sketch to Flow: a six-panel hand-drawn storyboard of ordering the box, from feeling homesick to checking out. We cut the journey down to three user tasks: 1. Tell us about home — five questions about your hometown, the foods and places you miss, and one memory, answered in any language, typed or spoken. 2. Unbox and understand — items reveal one at a time, each explaining why it was chosen. 3. Order, gift, or send something back home.",
        },
        {
          src: "/projects/boxtalgia-slide-06.jpg",
          alt: "Slide 6, Wireframes in Figma: four greyscale desktop wireframes — a home page headed “Every scent, song and place still remembers you,” a how-it-works page “Two homes. One story.”, a newcomers page “For everyone who carried home with them,” and a returning-user page “Welcome back, [First name].”",
        },
        {
          src: "/projects/boxtalgia-slide-07.jpg",
          alt: "Slide 7, Exploring the Film Reel: design explorations of the how-it-works section as a strip of film, with frames numbered 00 to 04 — Two homes, Tell us about home, We bring home back to you, Find home here, and Pass it on.",
        },
        {
          src: "/projects/boxtalgia-slide-08.jpg",
          alt: "Slide 8, The Prototype: four screens of the final design — the home page hero, the film-reel how-it-works section, an open 3D cardboard box reading “Welcome home” surrounded by a recipe card, spices, stamps and a candle, and a checkout page for “A box from Toronto, Canada” listing the items inside.",
        },
        {
          src: "/projects/boxtalgia-slide-09.jpg",
          alt: "Slide 9, Design from Memory: the open Boxtalgia box with stamps, framed by four principles. Engagement: the site moves like memory, with photos scrolling by and items unboxing one at a time. Visual design: a clean white canvas and vintage film keep the focus on the memory. Accessibility: voice answers, a home-language picker including right-to-left scripts, a reduced-motion toggle, keyboard navigation and high-contrast text. Intelligence: the AI doesn’t invent your memory, it researches the restaurants and places you mention and finds real stamps from your home.",
        },
        {
          src: "/projects/boxtalgia-slide-10.jpg",
          alt: "Slide 10, What’s Next: an illustration of a smiling person hugging a gift box. Reach: pilot with settlement agencies and university international-student offices. Test: price per box, food customs rules, and privacy of people’s memories. Learned: we leaned on secondary research and our own lived experience; next time we’d interview real newcomers early and test the survey with them.",
        },
        {
          src: "/projects/boxtalgia-slide-11.jpg",
          alt: "Slide 11, 3rd of 30: third place out of 30 teams at Rekindle, the Fall 2026 Designathon by UW/UX and UW Blueprint, done in one day.",
        },
        {
          src: "/projects/boxtalgia-slide-12.jpg",
          alt: "Slide 12, AI Use and Sources: the prototype’s code was written with Claude Code and its AI runs through Google AI Studio, while the visual design was created in Figma. Followed by 14 numbered sources on loneliness among immigrants, homesickness, scent- and food-evoked nostalgia, and how possessions carry identity.",
        },
        {
          src: "/projects/boxtalgia-slide-13.jpg",
          alt: "Slide 13, Thank you: a QR code with “Try it live: boxtalgia.vercel.app.”",
        },
      ],
      deckPdf: "/projects/boxtalgia-case-study.pdf",
      videoCaption:
        "Walkthrough of the live prototype: survey, AI-researched box, and checkout.",
    },
    tech: [
      { name: "Figma", icon: "/home/figma.svg" },
      { name: "Next.js", icon: "/home/nextjs.svg" },
      { name: "Three.js", icon: "/home/threejs.svg" },
      { name: "Gemini API", icon: "/home/gemini.svg" },
    ],
    links: [{ label: "Live prototype", href: "https://boxtalgia.vercel.app" }],
  },
  {
    slug: "uw-hiring-radar",
    card: {
      question: "how can we stay up to date with uw?",
      method: "full-stack web app",
      image: "/projects/covers/uw-hiring-radar.png",
      alt: "UW Hiring Radar showing a live feed of open club and design team applications",
      position: "object-top",
    },
    title: "UW Hiring Radar",
    tagline: "scraping data to track open applications at uWaterloo organizations",
    facts: [
      { label: "Type", value: "Full-stack Web App" },
      { label: "Year", value: "in progress" },
    ],
    summary:
      "A live feed of uWaterloo club and design team applications, with a tracker for your own.",
    description: [
      "Every term, hundreds of Waterloo clubs and design teams open exec, director and subteam applications for just a few weeks — each one tucked away in a different Instagram bio or Linktree. UW Hiring Radar pulls them all into one live feed.",
      "It scrapes the WUSA Clubs Directory and Sedra Student Design Centre for over 250 clubs and teams, then follows each one’s Instagram bio links, link-in-bio pages, Notion sites and websites to work out which links are real applications for the current or upcoming term. Every form is checked to see whether it is still accepting responses, so each card is marked Open, Unverified or Closed.",
      "Alongside the feed is a model of an application tracker, bento-grid style. You can bookmark an application, drag it between Saved, Applied, Interview, Offer and Not this term, keep notes, and watch upcoming deadlines.",
    ],
    stack: [
      { name: "Next.js, React, TypeScript, Tailwind CSS", use: "Full-stack framework" },
      { name: "Gemini", use: "Classifies using keywords to sort postings and check expiry" },
      { name: "PostgreSQL", use: "Back-end data system" },
    ],
    image: "/projects/uw-hiring-radar.png",
    alt: "UW Hiring Radar showing a live feed of open club and design team applications",
    video: "/projects/uw-hiring-radar.mp4",
    tech: [
      { name: "Next.js", icon: "/home/nextjs.svg" },
      { name: "React", icon: "/home/react.svg" },
      { name: "Tailwind CSS", icon: "/home/tailwindcss.svg" },
      { name: "TypeScript", icon: "/home/typescript.svg" },
      { name: "PostgreSQL", icon: "/home/postgresql.svg" },
      { name: "Gemini", icon: "/home/gemini.svg" },
    ],
    links: [
      { label: "Live site", href: "https://uw-hiring-radar.vercel.app/" },
      {
        label: "GitHub",
        href: "https://github.com/clim08-source/uw-hiring-radar",
      },
    ],
  },
  {
    slug: "wnba-home-court",
    card: {
      question: "how does home court advantage differ between teams?",
      method: "statistical analysis in R",
      image: "/projects/covers/wnba.png",
      alt: "Chart comparing home court advantage for WNBA and NBA teams that share an arena",
    },
    title: "W/NBA Home Court Advantages",
    tagline: "analyzing point differentials in home wins between wnba and nba teams sharing a stadium",
    facts: [
      { label: "Type", value: "Data Analysis" },
      { label: "Year", value: "October 2026" },
    ],
    summary:
      "Does the WNBA get the same home court advantage as the NBA? A comparison, including shared arenas.",
    description: [
      "Do WNBA teams get the same home-court advantage as their NBA neighbours? This analysis compares the two leagues over the 2021 to 2025 regular seasons, focusing on the point differential between teams that share an arena.",
      "Home teams win about 54–55% of games in both leagues. Once WNBA games are scaled to the NBA’s 48 minutes, the average home margin is about 1.5 points in the WNBA and 1.8 in the NBA. That difference isn’t statistically significant.",
      "Built in R with the tidyverse, using ESPN game results through the wehoop and hoopR packages.",
    ],
    image: "/projects/wnba-home-court.png",
    alt: "Chart comparing home court advantage for WNBA and NBA teams that share an arena",
    fit: "contain",
    tech: [{ name: "R", icon: "/home/r.svg" }],
    links: [
      {
        label: "GitHub",
        href: "https://github.com/clim08-source/w-nba-home-court-advantage",
      },
    ],
  },
  {
    slug: "my-website",
    title: "This Website",
    summary:
      "My portfolio, with a playable hand-drawn guitar for a menu. You’re looking at it.",
    description: [
      "The site you’re on right now. I wanted a portfolio that felt like me, so the home page is a hand-drawn guitar you can actually play: each string plays its own note and takes you to a different page.",
      "I designed it in Figma first, with my own illustrations and a font made from my handwriting, then built it to scale with the screen so the drawings stay lined up at any size. The string sounds are generated in the browser instead of played from recordings.",
      "Built with Next.js, React, TypeScript and Tailwind CSS, designed in Figma, and written with help from Claude Code.",
    ],
    image: "/projects/my-website.png",
    alt: "Home page of this website, with a hand-drawn guitar under the name Caitlin",
    tech: [
      { name: "Next.js", icon: "/home/nextjs.svg" },
      { name: "React", icon: "/home/react.svg" },
      { name: "TypeScript", icon: "/home/typescript.svg" },
      { name: "Tailwind CSS", icon: "/home/tailwindcss.svg" },
      { name: "Figma", icon: "/home/figma.svg" },
      { name: "Claude Code", icon: "/home/claude.svg" },
    ],
    links: [
      { label: "GitHub", href: "https://github.com/clim08-source/my-website" },
    ],
  },
];
