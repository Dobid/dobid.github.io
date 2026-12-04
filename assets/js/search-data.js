// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "news-together-with-my-team-dronera-we-have-won-the-3rd-challenge-of-the-drone-defence-hackathon-in-paris-we-developed-real-time-fusion-of-thermal-and-3d-data-to-instantly-identify-threats-and-victims",
          title: 'Together with my team “DRONERA”, we have won the 3rd Challenge of the...',
          description: "",
          section: "News",},{id: "news-i-have-succesfully-defended-my-phd-thesis-titled-reinforcement-learning-based-control-of-a-fixed-wing-uav-under-wind-disturbances-at-paris-saclay-university",
          title: 'I have succesfully defended my PhD thesis titled “Reinforcement learning based control of...',
          description: "",
          section: "News",},{id: "news-started-as-a-research-scientist-at-akkodis-research-working-on-the-aeris-project-a-vtol-quadplane-uav-with-a-ros-2-px4-flight-stack-gazebo-simulation-and-onboard-ai-navigation",
          title: 'Started as a research scientist at Akkodis Research, working on the AERIS project:...',
          description: "",
          section: "News",},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/CV_David_Olivares%20(ENG).pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%64%61.%6F%6C%69%76%61%72%65%73@%70%72%6F%74%6F%6E.%6D%65", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=N6ogADYAAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/david-olivares-2b7101193", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/Dobid", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
