// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "About",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Peer-reviewed journal articles, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-research",
          title: "research",
          description: "Selected research from my postdoctoral and doctoral work.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "projects-impact-traffic-related-particle-emissions",
          title: 'IMPACT: traffic-related particle emissions',
          description: "Exhaust and non-exhaust emissions in Toronto",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_impact_study/";
            },},{id: "projects-swapit-winter-air-pollution-in-toronto",
          title: 'SWAPIT: winter air pollution in Toronto',
          description: "A government and university collaboration",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_swapit/";
            },},{id: "projects-aerosol-hygroscopicity-and-climate",
          title: 'Aerosol hygroscopicity and climate',
          description: "PhD research at IIT Madras",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_phd_hygroscopicity/";
            },},{id: "projects-land-use-regression-modelling",
          title: 'Land use regression modelling',
          description: "Mapping how pollutants vary across a city",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_lur_modeling/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%63%68%72%69%73%74%69.%6A%6F%73%65.%65%63%63%63@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0001-3325-7975", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=D82YIi0AAAAJ", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/christi-jose", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/christi-jose", "_blank");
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
