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
  },{id: "nav-people",
          title: "People",
          description: "People involved in AI Innovation in Markets and Governance",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-projects",
          title: "Projects",
          description: "Research projects by theme",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-publications",
          title: "Publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-conference",
          title: "Conference",
          description: "AI Innovation in Markets and Governance Conference, September 18, 2026",
          section: "Navigation",
          handler: () => {
            window.location.href = "/conference/";
          },
        },{id: "people-aloni-cohen",
          title: 'Aloni Cohen',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/aloni-cohen/";
            },},{id: "people-aziz-huq",
          title: 'Aziz Huq',
          description: "Law School",
          section: "People",handler: () => {
              window.location.href = "/people/aziz-huq/";
            },},{id: "people-bridget-fahey",
          title: 'Bridget Fahey',
          description: "Law School",
          section: "People",handler: () => {
              window.location.href = "/people/bridget-fahey/";
            },},{id: "people-chenhao-tan",
          title: 'Chenhao Tan',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/chenhao-tan/";
            },},{id: "people-ethan-bueno-de-mesquita",
          title: 'Ethan Bueno de Mesquita',
          description: "Harris School of Public Policy",
          section: "People",handler: () => {
              window.location.href = "/people/ethan-bueno-de-mesquita/";
            },},{id: "people-grant-ho",
          title: 'Grant Ho',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/grant-ho/";
            },},{id: "people-julia-lane",
          title: 'Julia Lane',
          description: "Data Science Institute",
          section: "People",handler: () => {
              window.location.href = "/people/julia-lane/";
            },},{id: "people-kemal-badur",
          title: 'Kemal Badur',
          description: "Chief Technology Officer and Head of AI Initiatives",
          section: "People",handler: () => {
              window.location.href = "/people/kemal-badur/";
            },},{id: "people-lior-j-strahilevitz",
          title: 'Lior J. Strahilevitz',
          description: "Law School",
          section: "People",handler: () => {
              window.location.href = "/people/lior-strahilevitz/";
            },},{id: "people-marshini-chetty",
          title: 'Marshini Chetty',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/marshini-chetty/";
            },},{id: "people-molly-offer-westort",
          title: 'Molly Offer-Westort',
          description: "Department of Political Science",
          section: "People",handler: () => {
              window.location.href = "/people/molly-offer-westort/";
            },},{id: "people-nick-feamster",
          title: 'Nick Feamster',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/nick-feamster/";
            },},{id: "people-nicole-p-marwell",
          title: 'Nicole P. Marwell',
          description: "Crown Family School of Social Work, Policy, and Practice; Sociology",
          section: "People",handler: () => {
              window.location.href = "/people/nicole-marwell/";
            },},{id: "people-raul-castro-fernandez",
          title: 'Raul Castro Fernandez',
          description: "Department of Computer Science",
          section: "People",handler: () => {
              window.location.href = "/people/raul-castro-fernandez/";
            },},{id: "projects-the-structural-law-of-data",
          title: 'The Structural Law of Data',
          description: "A new legal framework for the data that powers AI",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1-structural-law-of-data/";
            },},{id: "projects-the-value-of-data",
          title: 'The Value of Data',
          description: "Finding, representing and valuing data",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2-value-of-data/";
            },},{id: "projects-content-moderation-in-generative-ai-products",
          title: 'Content Moderation in Generative AI Products',
          description: "How generative AI products moderate what users ask for",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3-genai-content-moderation/";
            },},{id: "projects-privacy-dark-patterns-and-opt-out-compliance",
          title: 'Privacy Dark Patterns and Opt-Out Compliance',
          description: "Whether consumers can actually exercise their privacy rights",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4-privacy-dark-patterns/";
            },},{id: "projects-copyright-protection-for-generative-models",
          title: 'Copyright Protection for Generative Models',
          description: "A framework for copyright and generative AI",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5-copyright-generative-models/";
            },},{id: "projects-deep-canvassing-with-conversational-agents",
          title: 'Deep Canvassing with Conversational Agents',
          description: "Personalized messaging by automated agents and attitude change",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6-deep-canvassing/";
            },},{id: "projects-civicchats",
          title: 'CivicChats',
          description: "AI to support voting behavior",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7-civicchats/";
            },},{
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
