const navLinks = [
    {
      name: "Work",
      link: "#work",
    },
    {
      name: "Experience",
      link: "#experience",
    },
    {
      name: "Skills",
      link: "#skills",
    },
    {
      name: "Reviews",
      link: "#testimonials",
    },
  ];
  
  const words = [
    { text: "Ideas", imgPath: "/images/ideas.svg" },
    { text: "Concepts", imgPath: "/images/concepts.svg" },
    { text: "Designs", imgPath: "/images/designs.svg" },
    { text: "Code", imgPath: "/images/code.svg" },
    { text: "Ideas", imgPath: "/images/ideas.svg" },
    { text: "Concepts", imgPath: "/images/concepts.svg" },
    { text: "Designs", imgPath: "/images/designs.svg" },
    { text: "Code", imgPath: "/images/code.svg" },
  ];
  
  const counterItems = [
    { value: 4, suffix: "+", label: "Years of Experience", desc: "Building enterprise apps since 2022" },
    { value: 40, suffix: "+", label: "Satisfied Clients", desc: "Clients across 5 countries" },
    { value: 50, suffix: "+", label: "Completed Projects", desc: "Shipped end to end" },
    { value: 90, suffix: "%", label: "Client Retention Rate", desc: "Clients who come back" },
  ];
  
  const logoIconsList = [
    {
      imgPath: "/images/logos/company-logo-1.png",
    },
    {
      imgPath: "/images/logos/company-logo-2.png",
    },
    {
      imgPath: "/images/logos/company-logo-3.png",
    },
    {
      imgPath: "/images/logos/company-logo-4.png",
    },
    {
      imgPath: "/images/logos/company-logo-5.png",
    },
    {
      imgPath: "/images/logos/company-logo-6.png",
    },
    {
      imgPath: "/images/logos/company-logo-7.png",
    },
    {
      imgPath: "/images/logos/company-logo-8.png",
    },
    {
      imgPath: "/images/logos/company-logo-9.png",
    },
    {
      imgPath: "/images/logos/company-logo-10.png",
    },
    {
      imgPath: "/images/logos/company-logo-11.png",
    },
  ];
  
  const abilities = [
    {
      imgPath: "/images/seo.png",
      title: "Quality Focus",
      desc: "Delivering high-quality results while maintaining attention to every detail.",
    },
    {
      imgPath: "/images/chat.png",
      title: "Reliable Communication",
      desc: "Keeping you updated at every step to ensure transparency and clarity.",
    },
    {
      imgPath: "/images/time.png",
      title: "On-Time Delivery",
      desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
    },
  ];
  
  const techStackImgs = [
    {
      name: "React Developer",
      imgPath: "/images/logos/react.png",
    },
    {
      name: "Python Developer",
      imgPath: "/images/logos/python.svg",
    },
    {
      name: "Backend Developer",
      imgPath: "/images/logos/node.png",
    },
    {
      name: "Interactive Developer",
      imgPath: "/images/logos/three.png",
    },
    {
      name: "Project Manager",
      imgPath: "/images/logos/git.svg",
    },
  ];
  
  const techStackIcons = [
    {
      name: "React Developer",
      modelPath: "/models/react_logo-transformed.glb",
      imgPath: "/images/logos/react.png",
      scale: 1,
      rotation: [0, 0, 0],
    },
    {
      name: "Python Developer",
      modelPath: "/models/python-transformed.glb",
      imgPath: "/images/logos/python.svg",
      scale: 0.8,
      rotation: [0, 0, 0],
    },
    {
      name: "Backend Developer",
      modelPath: "/models/node-transformed.glb",
      imgPath: "/images/logos/node.png",
      scale: 5,
      rotation: [0, -Math.PI / 2, 0],
    },
    {
      name: "Interactive Developer",
      modelPath: "/models/three.js-transformed.glb",
      imgPath: "/images/logos/three.png",
      scale: 0.05,
      rotation: [0, 0, 0],
    },
    {
      name: "Project Manager",
      modelPath: "/models/git-svg-transformed.glb",
      imgPath: "/images/logos/git.svg",
      scale: 0.05,
      rotation: [0, -Math.PI / 4, 0],
    },
  ];
  
  const expCards = [
    {
      review: "Saqlain brought creativity and technical expertise to the team, significantly improving our frontend performance. His work has been invaluable in delivering faster experiences.",
      imgPath: "/images/exp1.png",
      logoPath: "/images/logo1.png",
      title: "Senior Frontend Developer",
      date: "January 2024 - 2026 (Present)",
      responsibilities: [
        "Architected and maintained high-performance user-facing web applications with modern React and Next.js.",
        "Collaborated closely with UI/UX designers to translate Figma prototypes into pixel-perfect, interactive experiences.",
        "Optimized web applications for maximum speed, accessibility, and Core Web Vitals scalability.",
      ],
    },
    {
      review: "Saqlain’s contributions to modern web applications have been outstanding. He approaches complex engineering challenges with a scalable, problem-solving mindset.",
      imgPath: "/images/exp2.png",
      logoPath: "/images/logo2.png",
      title: "Full Stack Developer",
      date: "June 2022 - December 2023",
      responsibilities: [
        "Developed and deployed scalable web applications, integrating responsive frontends with secure backend APIs.",
        "Collaborated across engineering teams to streamline data flows, state management, and performance bottlenecks.",
        "Engineered reusable component libraries and optimized microservices for improved developer velocity.",
      ],
    },
    {
      review: "Saqlain's work on responsive web interfaces and mobile-friendly views brought a high level of quality. He delivered clean solutions that enhanced our product experience.",
      imgPath: "/images/exp3.png",
      logoPath: "/images/logo3.png",
      title: "Frontend & UI Developer",
      date: "January 2022 - May 2022",
      responsibilities: [
        "Built cross-platform user interfaces using React and modern JavaScript, integrating with backend services.",
        "Improved application performance and user engagement through code optimization and testing.",
        "Coordinated with product teams and senior engineers to rapidly implement features based on user feedback.",
      ],
    },
  ];

  const expLogos = [
    {
      name: "logo1",
      imgPath: "/images/logo1.png",
    },
    {
      name: "logo2",
      imgPath: "/images/logo2.png",
    },
    {
      name: "logo3",
      imgPath: "/images/logo3.png",
    },
  ];

  const testimonials = [
    {
      name: "Feroze Ahamed Muneer",
      mentions: "@ferozemuneer",
      review:
        "I can’t say enough good things about Saqlain. He took our complex 3D web requirements and turned them into a seamless, high-performance website. His Three.js and React expertise is truly world-class, and his problem-solving skills saved us weeks of work.",
      imgPath: "/images/client1.png",
    },
    {
      name: "Nina Santiago Wichert",
      mentions: "@ninasantiago",
      review:
        "Working with Saqlain was an absolute game-changer. He transformed our concept into a futuristic, ultra-responsive digital experience with silky-smooth GSAP animations. His commitment to speed, code quality, and on-time delivery is unmatched.",
      imgPath: "/images/client3.png",
    },
    {
      name: "Yves Ndanyuzwe",
      mentions: "@yvesndanyuzwe",
      review:
        "Collaborating with Saqlain was an extraordinary experience. His technical depth, clear communication, and eye for modern interactive design are exceptional. Saqlain delivered a product that genuinely elevated our brand and impressed all our stakeholders.",
      imgPath: "/images/client2.png",
    },
    {
      name: "Akbar Hussain",
      mentions: "@akbarhussain",
      review:
        "Saqlain is one of the most talented frontend and 3D developers I have had the pleasure to work with. He took our rough ideas and crafted an intuitive, visually stunning web app that runs flawlessly across both mobile and desktop.",
      imgPath: "/images/client5.png",
    },
    {
      name: "Todd Emanuel",
      mentions: "@toddemanuel",
      review:
        "Saqlain's mastery of React, Three.js, and modern UI design is remarkable. He built a scalable, interactive platform that doubled our user retention within weeks of launch. Reliable, creative, and highly professional!",
      imgPath: "/images/client4.png",
    },
    {
      name: "RChibana",
      mentions: "@rchibana",
      review:
        "Saqlain understood our exact vision right from our initial discussion and delivered results that exceeded our highest expectations. He writes clean, modular code and ensures every micro-interaction feels polished. 10/10 recommended!",
      imgPath: "/images/client6.png",
    },
  ];
  
  const socialImgs = [
    {
      name: "Instagram",
      url: "https://www.instagram.com/saqlain_stuff?igsh=YjlkeDBqZHV3Z2o4",
      imgPath: "/images/insta.png",
    },
    {
      name: "WhatsApp",
      url: "https://wa.me/919004772402",
      imgPath: "/images/whatsapp.svg",
    },
    {
      name: "Email",
      url: "mailto:usesaqlain05@gmail.com",
      imgPath: "/images/gmail.svg",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/saqlain-supariwala/",
      imgPath: "/images/linkedin.png",
    },
  ];
  
  export {
    words,
    abilities,
    logoIconsList,
    counterItems,
    expCards,
    expLogos,
    testimonials,
    socialImgs,
    techStackIcons,
    techStackImgs,
    navLinks,
  };