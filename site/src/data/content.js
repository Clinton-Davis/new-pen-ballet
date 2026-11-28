import littleDancer from "../images/little_dancerD.jpg";
import dancerOnRock from "../images/Dancer_on_rock-min.png";
import landingSunset from "../images/landingSunset.png";
import tracy from "../images/tracy500x500.png";
import leilani from "../images/Leilani500x500.png";
import nicolene from "../images/Nicolene500.png";
import toteBag from "../images/murch/Totbag.jpeg";
import waterBottle from "../images/murch/waterbottle.jpeg";
import coffeeCup from "../images/murch/coffeCup.jpeg";
import keyring from "../images/murch/keyrng.jpeg";
import fridgeMagnets from "../images/murch/Fridge_magents.jpeg";

export const menu = [
  { label: "Home", to: "/" },
  // About is hidden until that page is ready.
  // { label: "About", to: "/about" },
  { label: "Schedule", to: "/#schedule" },
  { label: "Teachers", to: "/teachers" },
  { label: "Testimonials", to: "/#testimonials" },
  { label: "Merch", to: "/#merch" },
];

export const footerMenu = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Schedule", to: "/#schedule" },
  { label: "Teachers", to: "/teachers" },
];

export const slides = [
  {
    image: littleDancer,
    light: true,
    small: "Every little girl has a dream",
    title: "Let yours take flight",
    text: "Discover the magic of ballet, where little dreams begin and a lifelong love of dance takes shape.",
    button: "Start dreaming",
    to: "/about",
  },
  {
    image: dancerOnRock,
    small: "Grace begins with a single step",
    title: "Dance. Grow. Shine.",
    text: "Every step builds confidence, every movement tells a story, and every class brings new possibilities.",
    button: "Explore the journey",
    to: "/#schedule",
  },
  {
    image: landingSunset,
    small: "Imagine where dance can take you",
    title: "Your stage. Your story.",
    text: "From the first plié to the joy of performing, discover a world where confidence, creativity and dreams flourish.",
    button: "Join our dance family",
    to: "/about",
  },
];

export const intro = {
  small: "dance with us",
  title: "ballet is our dream",
  lead: "At Peninsula Ballet, we believe ballet is about so much more than dance. It's about discovering confidence, developing creativity and giving every child the opportunity to express themselves through movement.",
  body: "Through every class, children build friendships, learn the value of perseverance and teamwork, and develop skills that extend far beyond the ballet studio. With 15 years of passion and dedication to teaching, we're proud to help nurture each child's love of dance, one step at a time.",
  image: "/demo/h1-img-1.jpg",
};

const danceBlurb =
  "Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean commodo ligula eget dolor. Aenean massa.";

export const danceItems = [
  { title: "Rhythm of life", image: "/demo/port-1-img-1.jpg", text: danceBlurb },
  { title: "External rotation", image: "/demo/port-1-img-2.jpg", text: danceBlurb },
  { title: "Movements", image: "/demo/port-1-img-3.jpg", text: danceBlurb },
  { title: "Classic ballet", image: "/demo/port-1-img-5.jpg", text: danceBlurb },
  { title: "Body moves", image: "/demo/port-1-img-6.jpg", text: danceBlurb },
  { title: "Ballerina", image: "/demo/port-1-img-7.jpg", text: danceBlurb },
  { title: "Cinderella", image: "/demo/port-img-4.jpg", text: danceBlurb },
  { title: "Ballet school", image: "/demo/port-img-6.jpg", text: danceBlurb },
  { title: "Dance & smile", image: "/demo/port-gallery-m-11.jpg", text: danceBlurb },
];

export const counters = [
  { digit: 41, title: "Shows on ice" },
  { digit: 219, title: "Students" },
  { digit: 17, title: "Musicians" },
  { digit: 35, title: "Teachers" },
];

export const merch = [
  { title: "Tote bag", image: toteBag, price: "R180" },
  { title: "Water bottle", image: waterBottle, price: "R120" },
  { title: "Coffee cup", image: coffeeCup, price: "R60" },
  { title: "Keyring", image: keyring, focus: "center 85%", price: "R30" },
  { title: "Fridge magnets", image: fridgeMagnets, price: "R40" },
];

export const homeEvents = [
  { title: "Black swan", image: "/demo/h1-event-img-1.jpg", day: "14", month: "Sep", when: "September 14 @ 8:00 pm" },
  { title: "Beauty and beast", image: "/demo/h1-event-img-2.jpg", day: "15", month: "Sep", when: "September 15 @ 8:00 pm" },
  { title: "Cinderella", image: "/demo/h1-event-img-3.jpg", day: "16", month: "Sep", when: "September 16 @ 8:00 pm" },
];

export const moreEvents = [
  { title: "Black swan", image: "/demo/p6-img-1.jpg", day: "13", month: "Sep", when: "September 13 @ 8:00 pm" },
  { title: "The Nutcracker", image: "/demo/p6-img-2.jpg", day: "14", month: "Sep", when: "September 14 @ 9:00 pm" },
  { title: "Swan Lake", image: "/demo/p6-img-3.jpg", day: "15", month: "Sep", when: "September 15 @ 8:00 pm" },
  { title: "Beauty and beast", image: "/demo/p6-img-4.jpg", day: "15", month: "Sep", when: "September 15 @ 8:00 pm" },
  { title: "Cinderella", image: "/demo/p6-img-5.jpg", day: "16", month: "Sep", when: "September 16 @ 8:00 pm" },
  { title: "Giselle", image: "/demo/p6-img-6.jpg", day: "16", month: "Sep", when: "September 16 @ 8:00 pm" },
];

export const quotes = [
  {
    text: "My daughter absolutely loves her ballet classes at Peninsula Ballet. Her confidence has grown so much, and she looks forward to every lesson. The teachers are wonderful, patient and genuinely passionate about what they do. We couldn't be happier!",
    author: "Sarah Mitchell",
    role: "Parent of a young ballet student",
  },
  {
    text: "What makes Peninsula Ballet special is the lovely atmosphere. The children are encouraged to learn at their own pace while developing discipline, grace and confidence. It's been such a positive experience for our family.",
    author: "Michelle Adams",
    role: "Parent of a ballet student",
  },
  {
    text: "From the very first class, we knew we'd found the right place. My little girl has made lovely friends, developed a real love for dancing and is always so proud of what she achieves. Thank you to the teachers for making every class special.",
    author: "Rebecca Williams",
    role: "Parent of a young dancer",
  },
  {
    text: "The dedication and care shown by the teachers is exceptional. It's lovely to see how much attention is given to each child's development, not just their dancing ability. Peninsula Ballet has given my daughter something wonderful to look forward to every week.",
    author: "Lauren Peterson",
    role: "Parent of a ballet student",
  },
  {
    text: "A beautiful dance school with fantastic teachers. My daughter has grown in confidence, improved her technique and developed friendships that she really treasures. The annual performances are always a highlight for our family!",
    author: "Amanda Roberts",
    role: "Parent of a ballet student",
  },
];

export const team = [
  {
    name: "Tracy Chaston",
    role: "Co-Owner/Teacher",
    note: "The Royal Academy of Dance registered teacher",
    image: tracy,
  },
  {
    name: "Leilani Beer",
    role: "Co-Owner/Teacher",
    note: "The Royal Academy of Dance registered teacher",
    image: leilani,
  },
  {
    name: "Nicolene Van Der Poll",
    role: "Teacher",
    note: "Cape Academy of Dramatic Arts (CADA)",
    image: nicolene,
    // Her photo fills the frame. The other two already have black space under the person.
    insetBottom: true,
  },
];

export const socials = [
  { icon: "ion-social-facebook", href: "https://www.facebook.com/Mikado-Themes-884182241781117" },
  { icon: "ion-social-instagram-outline", href: "https://www.instagram.com/mikadothemes/" },
  { icon: "ion-social-linkedin", href: "https://www.linkedin.com" },
  { icon: "ion-social-pinterest", href: "https://www.pinterest.com/mikadothemes/" },
];

export const aboutItems = [
  {
    title: "cinderella",
    text: "Lorem ipsum dolor sit amet, consectetur adipis cingelit, sed do eiusmod tempor incidi dunt u labore dolore magna aliqua enim.",
  },
  {
    title: "the nutcracker",
    text: "Lorem ipsum dolor sit amet, consectetur adipis cingelit, sed do eiusmod tempor incidi dunt u labore dolore magna aliqua enim.",
  },
  {
    title: "Swan Lake",
    text: "Lorem ipsum dolor sit amet, consectetur adipis cingelit, sed do eiusmod tempor incidi dunt u labore dolore magna aliqua enim.",
  },
  {
    title: "Ballerina school monthly",
    text: "callendar",
  },
];

export const termsPage = {
  script: "Peninsula Ballet School",
  title: "Terms and Conditions",
  subtitle: "Guidelines for Participation, Payments, Attendance, and Conduct",
  sections: [
    {
      number: "1",
      title: "Payment Terms",
      items: [
        "Ballet fees may be paid <strong>per month</strong> on the 1st of the month, or <strong>per term in advance</strong> within the first two weeks of the ballet term.",
        "Ballet terms follow the <strong>Western Cape Education Department (WCED)</strong> School terms and may commence in the second week of the WCED school term.",
        "<strong>EFT payments</strong> may be made: Payment details will follow after successful enrolment.",
        "<strong>Cash payments</strong> are also accepted.",
        "<strong>A written term's notice is required</strong> to terminate classes, or a term's fees will be charged in lieu thereof.",
        "<strong>No refunds</strong> will be given under any circumstances.",
      ],
    },
    {
      number: "2",
      title: "Attendance & Conduct",
      items: [
        "Regular and committed attendance is encouraged and is important for progress. A formal watching day is held at the end of each term to view student progress.",
        "Students must arrive on time for classes and be prepared with the appropriate dancewear and footwear.",
        "Respect must be shown to teachers, fellow students, and staff at all times.",
        "Disruptive behavior will not be tolerated, and students may be asked to leave a class if they do not follow instructions.",
        "Parents should refrain from interrupting classes and should communicate concerns with teachers privately at an appropriate time.",
        "Personal belongings must be kept in designated areas, and the school is not responsible for lost or stolen items.",
      ],
    },
    {
      number: "3",
      title: "Class Cancellation Policy",
      text: "In the event of class cancellations due to unforeseen circumstances, Peninsula Ballet School will notify students and parents as soon as possible. By default, <strong>no make-up classes will be offered</strong>. However, in special circumstances, the school may choose to offer a make-up session at their discretion.",
    },
    {
      number: "4",
      title: "Liability & Safety",
      items: [
        "RAD registered teachers are trained in <strong>Safe Dance Practice</strong>. While upholding this ethic, the Peninsula Ballet School and its teachers will <strong>not be held responsible</strong> for any losses or injuries sustained on the premises or any venue occupied by the studio.",
        {
          text: "The teachers of Peninsula Ballet have the right to refuse entry to anyone they feel:",
          children: ["Endangers the health and safety of themselves or other students."],
        },
        "The parent/guardian is responsible for informing the teacher of any limitation (physical or emotional) which may prevent full participation in class.",
      ],
    },
    {
      number: "5",
      title: "Children's Privacy and Parental Consent",
      text: "As Peninsula Ballet School provides services to children, we are committed to protecting minors' privacy.",
      items: [
        "If you are under 18 years old, you may only provide personal information with parental or guardian consent.",
        "Parents or guardians may request access to, modification of, or deletion of their child's personal data at any time.",
      ],
    },
  ],
};

export const privacyPage = {
  script: "Peninsula Ballet School",
  title: "Privacy Policy",
  subtitle: "Effective Date: 14/02/2025",
  lead: [
    "Peninsula Ballet School (\"we\", \"our\", or \"us\") is committed to protecting your personal information and ensuring that your privacy is safeguarded.",
    "This Privacy Policy explains how we collect, use, store, share, and protect your personal information in accordance with the Protection of Personal Information Act (POPIA) of South Africa.",
  ],
  sections: [
    {
      number: "1",
      title: "Collection of Personal Information",
      text: "We collect and process personal information to provide our services, improve our offerings, and comply with legal obligations. The types of personal information we collect include, but are not limited to:",
      items: [
        "Full name",
        "Email address",
        "Phone number",
        "Residential address",
        "Emergency contact details",
        "Child's name and age (for student enrolment)",
        "Payment and billing details (if applicable)",
      ],
      closing: "We collect this information directly from you when you register, contact us, or use our website.",
    },
    {
      number: "2",
      title: "Legal Basis for Processing",
      text: "We process your personal information based on:",
      items: [
        "Your <strong>consent</strong> (e.g., when signing up for a class).",
        "<strong>Performance of a contract</strong> (e.g., enrolment).",
        "<strong>Legal obligations</strong> and compliance.",
      ],
    },
    {
      number: "3",
      title: "Storage & Retention",
      text: "Your data is securely stored on cloud servers within South Africa or compliant jurisdictions and retained only as necessary.",
    },
    {
      number: "4",
      title: "Children's Privacy and Parental Consent",
      text: "As Peninsula Ballet School provides services to children, we are committed to protecting minors' privacy.",
      items: [
        "If you are under 18 years old, you may only provide personal information with parental or guardian consent.",
        "Parents or guardians may request access to, modification of, or deletion of their child's personal data at any time.",
      ],
    },
    {
      number: "5",
      title: "How We Use Your Personal Information",
      items: [
        "Enrolment and administration of ballet and dance classes",
        "Communication regarding schedules, events, and important updates",
        "Billing and invoicing (if applicable)",
        "Ensuring student safety and emergency contact purposes",
        "Marketing and promotions, but only with your explicit consent",
        "Compliance with legal and regulatory obligations",
      ],
    },
    {
      number: "6",
      title: "Disclosure of Personal Information",
      text: "We do not sell or share your personal information with third parties for marketing purposes. However, we may disclose your information:",
      items: [
        "To service providers assisting us with operations (e.g., payment processors, IT support)",
        "If required by law, court order, or government regulation",
        "To protect our rights, safety, and security",
      ],
    },
    {
      number: "7",
      title: "Use of Cookies and Tracking Technologies",
      paragraphs: [
        "We use cookies to enhance your browsing experience. Cookies help us remember user preferences and improve website functionality.",
        "You can disable cookies in your browser settings, but some features of our website may not function properly without them.",
        "We do not use cookies for intrusive tracking or third-party marketing.",
      ],
    },
    {
      number: "8",
      title: "Your Rights Under POPIA",
      items: [
        "<strong>Access</strong> – Request a copy of the personal information we hold about you.",
        "<strong>Correction</strong> – Request corrections to inaccurate or incomplete personal data.",
        "<strong>Deletion</strong> – Request the deletion of personal information when it is no longer necessary.",
        "<strong>Objection</strong> – Object to the processing of your personal data for legitimate reasons.",
        "<strong>Withdraw Consent</strong> – Revoke your consent at any time where processing is based on consent.",
        "<strong>Lodge a Complaint</strong> – If you believe your data is misused, you may lodge a complaint with the <a href=\"mailto:complaints.IR@justice.gov.za\">Information Regulator of South Africa</a>.",
      ],
    },
    {
      number: "9",
      title: "Security Measures",
      text: "We employ industry-standard security, but no system is 100% secure.",
    },
    {
      number: "10",
      title: "Third-Party Links",
      text: "We are not responsible for external sites linked from our website.",
    },
    {
      number: "11",
      title: "Policy Updates",
      text: "We may update this policy. Continued use constitutes acceptance of changes.",
    },
    {
      number: "12",
      title: "Contact Us",
      paragraphs: [
        "If you have any privacy-related inquiries:",
        "Email: <a href=\"mailto:tracychaston@gmail.com\">tracychaston@gmail.com</a>",
      ],
    },
  ],
};
