# myportfoliowebsite

**Author:** Firdovsi Nuriyev  
**Course:** SITE 1101 – Principles of Information Systems  
**University:** ADA University

## About the Project

This is my personal portfolio website, created as an individual project for the SITE 1101 – Principles of Information Systems course at ADA University.

The site is designed as a retro Windows 7 desktop with pixel-game touches. It introduces who I am, what I do, and the projects I have worked on, both inside and outside the course. My goal was to build a playful personal space and to learn how a static website is built with HTML, CSS, and JavaScript, versioned with Git, and hosted on GitHub Pages.

## Website Pages

The website consists of four pages:

- **Home:** A welcome window with a pixel-art companion and speech bubble, a short introduction, and "Who am I / What do I do / What are my goals" boxes.
- **About Me:** My background, education, and activities.
- **Projects:** Technical, educational, and art projects, each with a title, description, image, and video or social media link.
- **Contact:** Links to my LinkedIn, Instagram, YouTube, and GitHub.

## Main Features

- Retro Windows 7 desktop style with window title bars (`.exe` windows) and pixel-game details.
- Pixel-art companion character with a speech bubble on the home page.
- Layout adapted for both desktop and mobile screens.
- Navigation menu and the same footer, with a GitHub link, on every page.
- Interactive "Journey" game, built with modular JavaScript (separate files for data, scene, game logic, and startup in `assets/js/journey/`) and its own stylesheet (`assets/css/journey.css`).
- Project images and links to project videos.

## Projects

### Project 1 – Logic Gates

A project for the Infosystems course in which we built NOT, AND, and OR gates using a breadboard and other components.

[Watch the project video](https://youtu.be/ZUbLoW-O3JI)

### Project 2 – Hour of AI

For this project, we visited the Children's Shelter and Reintegration Centre of the Azerbaijan Children's Union. We explored BugArena on Microsoft MakeCode to introduce the children to coding through fun and creative activities.

[Watch the project video](https://youtu.be/yKE3ACr9y38)

### Project 3 – Robotics

A team project in which we wrote line-follower code for a Lego Mindstorms EV3 robot. We also created songs for the robot.

[Watch the project video](https://youtu.be/KFPruHo1As0)

### Additional Projects

- **Talk&Thrive – English Camp:** A low-cost online English speaking program I created as a summer project to help learners improve their fluency through discussions and speaking activities.
- **More than Labels:** An animated film made only with paper for the Plural + Youth Video Festival. It tells the story of a migrant girl facing discrimination in her classroom.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Git
- GitHub
- GitHub Pages

## Project Structure

```text
myportfoliowebsite/
│
├── index.html
├── about.html
├── projects.html
├── ask.html
├── README.md
│
├── css/
│   └── styles.css
│
├── js/
│   └── main.js
│
└── assets/
    ├── css/
    │   └── journey.css
    ├── js/
    │   └── journey/
    │       ├── data.js
    │       ├── game.js
    │       ├── main.js
    │       └── scene.js
    ├── icons/
    │   └── favicon.svg
    └── images/
        ├── firdovsi.jpg
        ├── pixel-firdovsi.png
        ├── pixel-firdovsi-small.png
        └── projects/
            ├── logic-gates.jpg
            ├── robotics.jpg
            ├── hour-of-ai.jpg
            ├── talk-and-thrive.jpg
            └── more-than-labels.jpg
```

The HTML pages are kept at the root, while styles, scripts, and images are separated into their own folders to keep the code organized and easier to maintain.

## How I Used AI

The whole project was generated with AI (Claude). I used it for coding, design tips, and fixing bugs. Design tips were the main use. The full AI conversation is submitted separately as a Markdown file, as required by the course.

## Live Website

[Visit my portfolio website](https://firdovsinuriyev.github.io/myportfoliowebsite/)

## Repository

[View the GitHub repository](https://github.com/firdovsinuriyev/myportfoliowebsite)

## Author

**Firdovsi Nuriyev**  
Student at ADA University

[GitHub](https://github.com/firdovsinuriyev) · [LinkedIn](https://www.linkedin.com/in/firdovsi-nuriyev-96a797395) · [YouTube](https://www.youtube.com/@firdovsinuri) · [Instagram](https://www.instagram.com/itsfirdovsi)
