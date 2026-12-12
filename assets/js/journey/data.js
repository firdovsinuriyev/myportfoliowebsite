export const intro = {
  title: "My journey",
  text: "Follow me through my life: Saatly, school, university, volunteering and hobbies.",
  bubble: "Press GO to start!"
};

export const stops = [
  {
    id: "home",
    x: 260,
    label: "Home",
    game: false,
    text: "Born and raised in Saatly.",
    bubble: "Born and raised in Saatly!"
  },
  {
    id: "school",
    x: 470,
    label: "School",
    game: true,
    text: "Sarijalar Village School.",
    bubble: "My village school!",
    pairs: [
      { icon: "∑", text: "Strong at math and drawing" },
      { icon: "⚛", text: "Math & physics olympiads: not a winner, but great experience" },
      { icon: "✎", text: "Drawing contest: did not win, learned a lot" },
      { icon: "★", text: "DIM exam score: 671" }
    ]
  },
  {
    id: "university",
    x: 1389,
    label: "University",
    game: true,
    text: "I study IT at ADA University.",
    bubble: "Made it to the university!",
    pairs: [
      { icon: "⌂", text: "ADA University" },
      { icon: "☰", text: "Major: IT. Planning to minor in Business" },
      { icon: "✔", text: "Finished the EAPP program" }
    ]
  },
  {
    id: "volunteering",
    x: 1950,
    label: "Volunteering",
    game: true,
    text: "Four volunteering experiences so far.",
    bubble: "Helping others is the best.",
    pairs: [
      { icon: "♥", text: "ADA Volunteers Movement volunteer" },
      { icon: "⚑", text: "AIESEC volunteer" },
      { icon: "☀", text: "NAYORA volunteer" },
      { icon: "✦", text: "English Olympiad volunteer" }
    ]
  },
  {
    id: "hobbies",
    x: 2560,
    label: "Hobbies",
    game: true,
    text: "Drawing, music and creative projects.",
    bubble: "Time to draw something!",
    pairs: [
      { icon: "❀", text: "Drawing" },
      { icon: "♪", text: "Listening to music" },
      { icon: "✿", text: "Creative projects: check the Projects page later" }
    ]
  },
  {
    id: "skills",
    x: 2830,
    label: "Skills",
    game: true,
    text: "Languages, tech and teamwork.",
    bubble: "Level up!",
    pairs: [
      { icon: "☺", text: "Languages: Azerbaijani (native), Turkish (fluent), English (fluent)" },
      { icon: "⌨", text: "Technical: Python, HTML" },
      { icon: "♛", text: "Teamwork: leadership, critical thinking" }
    ]
  },
  {
    id: "end",
    x: 3010,
    label: "To be continued",
    game: false,
    text: "Thanks for visiting! See my Projects page for more.",
    bubble: "The journey goes on..."
  }
];

export const taxiRideText = {
  outbound: {
    title: "Taxi",
    text: "Off we go: next stop, the university."
  },
  return: {
    title: "Heading back",
    text: "Off we go: back to the start."
  }
};
