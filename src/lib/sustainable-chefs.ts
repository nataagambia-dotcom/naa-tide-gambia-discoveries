import hero from "@/assets/chefs/gambian-chefs-waffest.webp.asset.json";
import ida from "@/assets/chefs/ida-cham-njai.webp.asset.json";
import bakary from "@/assets/chefs/bakary-manneh.webp.asset.json";
import yep from "@/assets/chefs/youth-empowerment-project.webp.asset.json";
import team from "@/assets/chefs/team-gambia-jollof.webp.asset.json";
import cookbookCover from "@/assets/chefs/gambia-ecookbook-cover.webp.asset.json";
import type { Reading } from "@/lib/further-reading";

export type ChefPhoto = { url: string; alt: string; credit: string; source: string };
export type ChefStory = {
  id: string;
  name: string;
  title: string;
  standfirst: string;
  tags: string[];
  paragraphs: string[];
  photo: ChefPhoto;
  source: { publisher: string; date: string; url: string; label: string };
  quote?: { text: string; attribution: string };
  note?: string;
};

const sources = {
  ida: "https://gambianhomecooking.com/story",
  bakary: "https://www.my-gambia.com/article/bakary-manneh-the-culinary-maestro-of-bakadaji/",
  youth: "https://gambia.un.org/en/275980-cooking-change-empowering-youth-gambias-kitchens",
  mecs: "https://mecs.org.uk/newly-launched-ecookbook-showcases-benefits-of-ecooking-to-rural-communities-in-the-gambia/",
  waffest: "https://www.intracen.org/news-and-events/news/the-gambia-serves-up-its-food-heritage-at-waffest-2026",
} as const;

export const chefsHeroPhoto: ChefPhoto = {
  url: hero.url,
  alt: "Two Gambian chefs preparing ingredients during the WAFFEST 2026 Jollof Rice Competition",
  credit: "Photo: International Trade Centre (ITC), WAFFEST 2026",
  source: sources.waffest,
};

export const chefStories: ChefStory[] = [
  {
    id: "ida-cham-njai",
    name: "Ida Cham Njai · Yabouy Home Cooking",
    title: "Yabouy: preserving culture one shared meal at a time",
    standfirst: "A market basket, a home kitchen in Tujereng and a belief that tourism should sustain the people who welcome you.",
    tags: ["Local & seasonal", "Women-led tourism", "Cultural preservation"],
    paragraphs: [
      "Ida Cham Njai’s journey runs from hotel, tourism and catering management to community-based tourism. After returning to The Gambia in 1989, she worked in hotels, sales and marketing before deciding to create a more personal way for visitors to encounter her culture.",
      "She founded Yabouy Home Cooking in September 2008. ‘Yabouy’ means mother and honours her own mother. Guests visit Tanji fishing market for fresh fish and vegetables, then cook in Ida’s home in Tujereng while hearing about Gambian customs, family life and the stories behind each dish.",
      "Her wider work connects food with women’s enterprise. On her story page, Ida describes training more than 1,000 people, including 600 women in entrepreneurship, helping secure an interest-free revolving loan for over 700 women small-business owners, and establishing the Yabouy Charity in 2013. These are Ida’s own reported achievements, presented here as part of her first-person profile.",
    ],
    quote: { text: "I preserve my culture by promoting Sustainable Tourism.", attribution: "Ida Cham Njai" },
    photo: { url: ida.url, alt: "Ida Cham Njai, founder of Yabouy Home Cooking", credit: "Image: Yabouy Home Cooking, from Ida Cham Njai’s story", source: sources.ida },
    source: { publisher: "Yabouy Home Cooking", date: "First-person story · undated", url: sources.ida, label: "Read Ida’s full story" },
  },
  {
    id: "bakary-manneh",
    name: "Bakary Manneh · Bakadaji Hotel",
    title: "Gambian talent, fresh ingredients and a contemporary table",
    standfirst: "From cooking while his mother worked in the rice fields to leading a hotel kitchen, Bakary Manneh champions local skill and fresh produce.",
    tags: ["Fresh & local", "Culinary training", "Gambian leadership"],
    paragraphs: [
      "Bakary Manneh’s first kitchen was at home, where he cooked as a boy while his mother worked in the rice fields. Although he initially considered nursing, an opportunity at the Institute of Travel and Tourism of The Gambia brought him back to food and into professional culinary training.",
      "As executive chef at Bakadaji Hotel, he leads a team and presents Gambian flavours with a contemporary twist while retaining their traditional essence. His profile emphasises fresh ingredients, cleanliness, research and the care required for allergies and different dietary needs.",
      "His sustainability story is also about who gets to lead. Bakary argues for developing and trusting Gambian culinary talent, supported by local training schools. That investment in skills, alongside fresh ingredients and local dishes, helps keep knowledge, confidence and opportunity within the country’s food industry.",
    ],
    photo: { url: bakary.url, alt: "Chef Bakary Manneh in the Bakadaji Hotel kitchen", credit: "Image: My Gambia, accompanying its Bakary Manneh profile", source: sources.bakary },
    source: { publisher: "My Gambia", date: "Magazine profile · 20 June 2024", url: sources.bakary, label: "Read the original My Gambia profile" },
  },
  {
    id: "baboucar-saho",
    name: "Baboucar Saho · Youth Empowerment Project",
    title: "When culinary skill becomes opportunity",
    standfirst: "Baboucar’s story blends Gambian flavours with modern technique—and passes the opportunity on through mentorship.",
    tags: ["Youth livelihoods", "Mentorship", "Modern Gambian cuisine"],
    paragraphs: [
      "After attempting the dangerous ‘backway’ migration route in 2017 and returning to The Gambia, Baboucar Saho connected with the International Organization for Migration and the EU Youth Empowerment Project. He entered an 18-month culinary training journey that would change his direction.",
      "The UN’s 2024 account describes his domoda reimagined as a delicate soup with peanut foam: familiar Gambian flavour presented through a modern fine-dining technique. He graduated at the top of his class in December 2022 and was working as a sous chef in Banjul at the time of the report.",
      "Just as importantly, Baboucar began helping other trainees. The programme’s wider results were reported as more than 200 young Gambians trained since 2017 and an 80% employment rate among graduates. Those figures describe the position reported in August 2024, rather than a current total.",
    ],
    note: "The UN article states that every name except Baboucar Saho was anonymised. NaTAA therefore does not name his mentor or the other trainees. The image below is the Youth Empowerment Project graphic, not a portrait of Baboucar.",
    photo: { url: yep.url, alt: "Youth Empowerment Project logo used with the UN story about culinary training", credit: "Programme graphic: Youth Empowerment Project · UN in The Gambia", source: sources.youth },
    source: { publisher: "United Nations in The Gambia", date: "Story · 8 August 2024", url: sources.youth, label: "Read Cooking Up Change at the UN" },
  },
  {
    id: "fandema-cooks",
    name: "Five local cooks · Fandema Women Development Centre",
    title: "Familiar Gambian dishes, cleaner ways to cook them",
    standfirst: "Benachin, domoda and yassa keep their taste while local cooks test electric pressure cookers and induction stoves.",
    tags: ["Clean cooking", "Women & community", "Lower household pollution"],
    paragraphs: [
      "The Gambia eCookbook grew from practical testing, not from changing the country’s recipes. Five local cooks developed and tested familiar dishes using electric cooking devices, comparing time, energy and cost with traditional fuels. The project was developed by Mbolo Association through the SHINE project and co-funded by Modern Energy Cooking Services.",
      "The published research connects cleaner electric cooking with reduced household smoke and heat, potential household savings and less reliance on fuels associated with deforestation and harmful indoor air pollution. Its value lies in showing how an everyday cultural practice can evolve without losing its identity.",
      "Cooking trainer Adama Sanyang explains that the cooks began with doubts about electricity and taste, but later wanted to bring electric cooking into their own homes. Their experiences make the cookbook both a recipe collection and a record of community-led experimentation.",
    ],
    quote: { text: "Electric cooking does not change our recipes. But the smoke disappears, the heat leaves the kitchen.", attribution: "Adama Sanyang, cooking trainer, Fandema Women Development Centre" },
    photo: { url: cookbookCover.url, alt: "Cover of The Gambia eCookbook featuring five local cooks and traditional dishes", credit: "Cover: Mbolo Association · illustrations Michi Mathias · photos Emmanuel Adomako", source: sources.mecs },
    source: { publisher: "Modern Energy Cooking Services", date: "Research article · 16 October 2026", url: sources.mecs, label: "Read the eCookbook research story" },
  },
  {
    id: "team-gambia",
    name: "Team Gambia · WAFFEST 2026",
    title: "Food heritage takes its place on the world table",
    standfirst: "A continental festival, a retained Heritage Jollof title and a growing case for food as a sustainable tourism strength.",
    tags: ["Food heritage", "Skills & livelihoods", "Culinary tourism"],
    paragraphs: [
      "The Gambia hosted the eighth West Africa Food Festival from 15 to 21 October 2026, welcoming 30 international chefs and 350 delegates. National cuisine showcases, masterclasses, competitions, workshops and youth challenges put culinary knowledge and professional development at the centre of the programme.",
      "Team Gambia retained the Heritage Jollof title on home soil, following wins in Nigeria in 2023 and Ghana in 2025. Gambian chefs also won Chef of the Year and the Bread Bakery and Barbecue categories, while YMCA and Gambia Tourism and Hospitality Institute teams placed second and third in the Student Challenge.",
      "Beyond the celebration, the International Trade Centre connects food tourism with stronger local businesses and benefits that reach communities beyond established destinations. Presenting authentic dishes and skills to visitors can turn culinary heritage into livelihoods without separating food from the people and places that give it meaning.",
    ],
    photo: { url: team.url, alt: "Team Gambia chefs celebrating their Heritage Jollof title at WAFFEST 2026", credit: "Photo: International Trade Centre (ITC), WAFFEST 2026", source: sources.waffest },
    source: { publisher: "International Trade Centre", date: "News report · 2 December 2026", url: sources.waffest, label: "Read the WAFFEST 2026 report" },
  },
];

export const gambiaCookbook = {
  title: "The Gambia eCookbook — Cooking Our SHINE Future",
  description: "Traditional Gambian recipes tested with electric pressure cookers and induction stoves by local cooks, with comparisons of time, energy and cooking costs.",
  publication: "Launched 12 October 2026 · Mbolo Association / SHINE / MECS",
  pageUrl: sources.mecs,
  pdfUrl: "https://mecs.org.uk/wp-content/uploads/2026/10/The-Gambia-eCookbook.pdf",
  size: "5.8 MB PDF",
  photo: { url: cookbookCover.url, alt: "The Gambia eCookbook cover", credit: "Cover: Mbolo Association · illustrations Michi Mathias · photos Emmanuel Adomako", source: sources.mecs },
};

export const foodSustainabilityTips = [
  { title: "Choose local and seasonal", text: "Ask what is fresh today and explore dishes built around Gambian produce, grains and the day’s catch." },
  { title: "Meet the maker", text: "Choose home cooks, local restaurants, market vendors and food experiences that keep value within communities." },
  { title: "Waste less", text: "Order thoughtfully, ask about portion sizes and take only what you expect to eat at shared meals and buffets." },
  { title: "Respect food traditions", text: "Follow your host’s lead around the shared bowl, ask before photographing and listen to the story behind the dish." },
  { title: "Ask about your needs", text: "Confirm allergies, halal sourcing and plant-based preparation directly; a traditional recipe does not guarantee a particular diet." },
];

export const chefReadings: Reading[] = [
  { citation: "Cham Njai, I. (n.d.). ‘My Story’. Yabouy Home Cooking. First-person account of community-based tourism, home cooking and women’s enterprise.", medium: "First-person web profile", url: sources.ida },
  { citation: "My Gambia (2024). ‘Meet Bakary Manneh — The Culinary Maestro of Bakadaji’. My Magazine, 20 June 2024.", medium: "Magazine profile", year: 2024, url: sources.bakary },
  { citation: "Jammeh, Y., Badjie, A. and Trawally, B. (2024). ‘Cooking Up Change: Empowering Youth in The Gambia’s Kitchens’. United Nations in The Gambia, 8 August 2024.", medium: "UN development story", year: 2024, url: sources.youth },
  { citation: "Modern Energy Cooking Services (2026). ‘Newly launched eCookbook showcases benefits of eCooking to rural communities in The Gambia’. MECS, 16 October 2026.", medium: "Research programme article", year: 2026, url: sources.mecs },
  { citation: "International Trade Centre (2026). ‘The Gambia serves up its food heritage at WAFFEST 2026’. ITC News, 2 December 2026.", medium: "Institutional news report", year: 2026, url: sources.waffest },
];
