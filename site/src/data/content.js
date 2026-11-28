import littleDancer from "../images/little_dancerD.jpg";
import dancerOnRock from "../images/Dancer_on_rock-min.png";
import landingSunset from "../images/landingSunset.png";

export const menu = [
  { label: "Home", to: "/" },
  { label: "Blog", to: null },
  { label: "Pages", to: "/about" },
  { label: "Portfolio", to: "/gallery" },
  { label: "Elements", to: null },
  { label: "Shop", to: null },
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
    to: "/gallery",
  },
  {
    image: landingSunset,
    small: "Imagine where dance can take you",
    title: "Your stage. Your story.",
    text: "From the first plié to the joy of performing, discover a world where confidence, creativity and dreams flourish.",
    button: "Join our dance family",
    to: "/contact",
  },
];

export const intro = {
  small: "dance with us",
  title: "ballet is my dream",
  lead: "Lorem ipsum dolor sit amet, consectetur adipis cinelit, sed do eiusmod tempor incididunt labore et dolore ali.",
  body: "Lorem ipsum dolor sit amet, consectetur adipis cingelit, sed do eiusmod tempor incidi. dunt u labore et dolore magna aliqua. Ut enim ad minim. veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet consectetur adipis",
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

export const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

// Hour slots are not stored in the theme export. These match the live Main Home grid.
export const timetable = [
  ["09 - 10", "Ballet", "Modern", "History", "", "", "Modern", ""],
  ["10 - 11", "", "Ballet", "Music", "Ballet", "Theory", "", "Music"],
  ["15 - 16", "Music", "Modern", "", "Ballet", "", "Modern", "Music"],
  ["18 - 19", "Modern", "", "Ballet", "History", "Theory", "", ""],
];

export const counters = [
  { digit: 41, title: "Shows on ice" },
  { digit: 219, title: "Students" },
  { digit: 17, title: "Musicians" },
  { digit: 35, title: "Teachers" },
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
    text: "“Lorem ipsum dolor sit amet, consec tetur adi scing elit, sed do eiusmod tempor incidi dunt ut consec aenean.”",
    author: "Melisa Bill, parent",
  },
  {
    text: "Duis scelerisque purus massa, eu mattis massa accu san sed. Fusce commodo ante sit aenean ante nunc.",
    author: "Carol Wood, ballerina",
  },
  {
    text: "Phasellus sed cursus tellus. Interdum et malesuada faes ante ipsum primis in faucibus proin dignissim aliquam.",
    author: "Charles Reeve, teacher",
  },
];

export const team = [
  { name: "Carrie Jameson", role: "Scene professor", image: "/demo/h1-team-1.jpg" },
  { name: "Pier Luis", role: "Dance professor", image: "/demo/h1-team-2.jpg" },
  { name: "Melisa Ford", role: "Theory professor", image: "/demo/h1-team-3.jpg" },
  { name: "Adèle Luis", role: "Ballet professor", image: "/demo/h1-team-4.jpg" },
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

export const news = [
  { title: "Charming body language", date: "14. 01. 2019." },
  { title: "Today may be just like", date: "14. 01. 2019." },
  { title: "Rhythm, mind & footsteps", date: "14. 01. 2019." },
];
