export const stops = [
  {
    id: "home",
    x: 260,
    label: "HOME",
    game: false,
    text: "",
    bubble: ""
  },
  {
    id: "school",
    x: 470,
    label: "SCHOOL",
    game: true,
    text: "",
    bubble: "",
    pairs: [
      { icon: "✎", text: "Test fact 1" },
      { icon: "A", text: "Test fact 2" },
      { icon: "∑", text: "Test fact 3" },
      { icon: "★", text: "Test fact 4" }
    ]
  },
  {
    id: "university",
    x: 1389,
    label: "UNIVERSITY",
    game: true,
    text: "",
    bubble: "",
    pairs: [
      { icon: "⌂", text: "Test fact 1" },
      { icon: "✦", text: "Test fact 2" },
      { icon: "∞", text: "Test fact 3" }
    ]
  },
  {
    id: "volunteering",
    x: 1950,
    label: "VOLUNTEERING",
    game: true,
    text: "",
    bubble: "",
    pairs: [
      { icon: "♥", text: "Test fact 1" },
      { icon: "✿", text: "Test fact 2" },
      { icon: "☼", text: "Test fact 3" },
      { icon: "♫", text: "Test fact 4" }
    ]
  },
  {
    id: "hobbies",
    x: 2560,
    label: "HOBBIES",
    game: true,
    text: "",
    bubble: "",
    pairs: [
      { icon: "♪", text: "Test fact 1" },
      { icon: "✿", text: "Test fact 2" },
      { icon: "♟", text: "Test fact 3" }
    ]
  },
  {
    id: "skills",
    x: 2830,
    label: "SKILLS",
    game: true,
    text: "",
    bubble: "",
    pairs: [
      { icon: "⌘", text: "Test fact 1" },
      { icon: "⚙", text: "Test fact 2" },
      { icon: "➜", text: "Test fact 3" }
    ]
  },
  {
    id: "end",
    x: 3010,
    label: "END",
    game: false,
    text: "",
    bubble: ""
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
