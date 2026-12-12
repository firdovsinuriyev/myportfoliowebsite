export const stops = [
  {
    id: "home",
    x: 260,
    label: "HOME",
    game: false,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" }
  },
  {
    id: "school",
    x: 470,
    label: "SCHOOL",
    game: true,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" },
    pairs: [
      { icon: "✎", text: { en: "Test fact 1", az: "Test fact 1" } },
      { icon: "A", text: { en: "Test fact 2", az: "Test fact 2" } },
      { icon: "∑", text: { en: "Test fact 3", az: "Test fact 3" } },
      { icon: "★", text: { en: "Test fact 4", az: "Test fact 4" } }
    ]
  },
  {
    id: "university",
    x: 1389,
    label: "UNIVERSITY",
    game: true,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" },
    pairs: [
      { icon: "⌂", text: { en: "Test fact 1", az: "Test fact 1" } },
      { icon: "✦", text: { en: "Test fact 2", az: "Test fact 2" } },
      { icon: "∞", text: { en: "Test fact 3", az: "Test fact 3" } }
    ]
  },
  {
    id: "volunteering",
    x: 1950,
    label: "VOLUNTEERING",
    game: true,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" },
    pairs: [
      { icon: "♥", text: { en: "Test fact 1", az: "Test fact 1" } },
      { icon: "✿", text: { en: "Test fact 2", az: "Test fact 2" } },
      { icon: "☼", text: { en: "Test fact 3", az: "Test fact 3" } },
      { icon: "♫", text: { en: "Test fact 4", az: "Test fact 4" } }
    ]
  },
  {
    id: "hobbies",
    x: 2560,
    label: "HOBBIES",
    game: true,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" },
    pairs: [
      { icon: "♪", text: { en: "Test fact 1", az: "Test fact 1" } },
      { icon: "✿", text: { en: "Test fact 2", az: "Test fact 2" } },
      { icon: "♟", text: { en: "Test fact 3", az: "Test fact 3" } }
    ]
  },
  {
    id: "skills",
    x: 2830,
    label: "SKILLS",
    game: true,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" },
    pairs: [
      { icon: "⌘", text: { en: "Test fact 1", az: "Test fact 1" } },
      { icon: "⚙", text: { en: "Test fact 2", az: "Test fact 2" } },
      { icon: "➜", text: { en: "Test fact 3", az: "Test fact 3" } }
    ]
  },
  {
    id: "end",
    x: 3010,
    label: "END",
    game: false,
    text: { en: "", az: "" },
    bubble: { en: "", az: "" }
  }
];

export const taxiRideText = {
  en: {
    outbound: {
      title: "Taxi",
      text: "Off we go: next stop, the university."
    },
    return: {
      title: "Heading back",
      text: "Off we go: back to the start."
    }
  },
  az: {
    outbound: {
      title: "Taksi",
      text: "Yola düşürük: növbəti dayanacaq universitetdir."
    },
    return: {
      title: "Geri qayıdırıq",
      text: "Başlanğıca doğru yola düşürük."
    }
  }
};
