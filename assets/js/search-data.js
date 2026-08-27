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
  },{id: "nav-travel",
          title: "Travel",
          description: "I enjoy Travelling different places to explore food ,people and culture.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/travel/";
          },
        },{id: "nav-travel",
          title: "Travel",
          description: "I enjoy Travelling different places to explore food ,people and culture.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/travel/";
          },
        },{id: "nav-contact",
          title: "contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "nav-contact",
          title: "contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "art-achaari-zindagi",
          title: 'Achaari Zindagi',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/achar.html";
            },},{id: "art-the-world-is-your-canvas",
          title: 'The world is your canvas',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/bookpainting.html";
            },},{id: "art-dark-academia",
          title: 'Dark academia',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/librarygirl.html";
            },},{id: "art-saree-stories",
          title: 'Saree Stories',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/sareesketch.html";
            },},{id: "art-just-how-fast-the-night-changes",
          title: 'Just how fast the night changes',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/sunrise.html";
            },},{id: "art-miles-to-go-before-i-sleep",
          title: 'Miles to go before I sleep',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/sunrisephone.html";
            },},{id: "art-last-sunset-in-a-city",
          title: 'Last Sunset in a City',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/sunset.html";
            },},{id: "art-teary-eye",
          title: 'Teary Eye',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/tearyeyes.html";
            },},{id: "art-starry-night-by-van-gogh",
          title: 'Starry Night by Van Gogh',
          description: "",
          section: "Art",handler: () => {
              window.location.href = "/art/vangogh.html";
            },},{id: "news-received-the-ibm-star-award-for-outstanding-individual-performance",
          title: 'Received the IBM Star Award for outstanding individual performance.',
          description: "",
          section: "News",},{id: "news-received-the-ibm-star-award-for-outstanding-individual-performance",
          title: 'Received the IBM Star Award for outstanding individual performance. ⭐',
          description: "",
          section: "News",},{id: "news-published-my-ibm-developer-article-on-building-agentic-retrieval-augmented-generation-rag-pipelines",
          title: 'Published my IBM Developer article on building agentic Retrieval-Augmented Generation (RAG) pipelines.',
          description: "",
          section: "News",},{id: "news-started-my-m-s-in-artificial-intelligence-at-the-university-of-southern-california-usc-viterbi-school-of-engineering",
          title: 'Started my M.S. in Artificial Intelligence at the University of Southern California (USC)...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%70%6B%61%74%68%69%72%65@%75%73%63.%65%64%75", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/pkathire-ai", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/prasath-k-60138516a", "_blank");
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
