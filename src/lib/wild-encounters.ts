import crocodile from "@/assets/wild-encounters/img_p1_1.png.asset.json";
import croc from "@/assets/wild-encounters/img_p2_1.png.asset.json";
import python from "@/assets/wild-encounters/img_p2_2.png.asset.json";
import hippo from "@/assets/wild-encounters/img_p2_3.png.asset.json";
import green from "@/assets/wild-encounters/img_p2_4.png.asset.json";
import monitor from "@/assets/wild-encounters/img_p2_5.png.asset.json";
import tortoise from "@/assets/wild-encounters/img_p2_6.png.asset.json";
import chimp from "@/assets/wild-encounters/img_p3_1.png.asset.json";
import colobus from "@/assets/wild-encounters/img_p3_2.png.asset.json";
import patas from "@/assets/wild-encounters/img_p3_3.png.asset.json";
import manatee from "@/assets/wild-encounters/img_p3_4.png.asset.json";
import hyena from "@/assets/wild-encounters/img_p3_5.png.asset.json";
import warthog from "@/assets/wild-encounters/img_p3_6.png.asset.json";
import chameleon from "@/assets/wild-encounters/img_p4_1.png.asset.json";
import camel from "@/assets/wild-encounters/img_p4_2.png.asset.json";
import keepers from "@/assets/wild-encounters/img_p4_3.png.asset.json";
export const wildlifeCover = crocodile.url;
export const reptileCover = keepers.url;
export const wildlifeGroups = ["All animals", "Sacred & sanctuary", "River & wetlands", "Primates", "Reptiles & savanna", "Domestic animals"];
export const wildlifeSafety = "Wild animals remain unpredictable. Contact is never guaranteed; follow local rules and expert guidance, and never approach wildlife on your own.";
export const animals = [
 {id:"crocodiles",name:"Sacred Crocodiles",place:"Kachikally Sacred Pool, Bakau",group:"Sacred & sanctuary",mode:"Guided encounter",image:croc.url,key:"NATAA-ID-G111",note:"Discover a living cultural tradition with the custodians. Keep a safe distance; do not independently touch or feed crocodiles."},
 {id:"python",name:"African Rock Python",place:"Gambia Reptile Farm, Kartong",group:"Sacred & sanctuary",mode:"Guided encounter",image:python.url,key:"NATAA-ID-G043",note:"Learn why snakes matter with trained keepers. Never handle a large python; any permitted encounter is optional and subject to current rules."},
 {id:"hippo",name:"Hippopotamus",place:"River Gambia National Park",group:"River & wetlands",mode:"Safe-distance viewing",image:hippo.url,key:"NATAA-ID-G105",note:"Watch from a safe distance with an experienced river guide. Hippos are dangerous: never approach them, enter their water or block their route."},
 {id:"green-monkey",name:"Green Monkey",place:"Bijilo Forest Park & coastal woodlands",group:"Primates",mode:"Wild observation",image:green.url,key:"NATAA-ID-G019",note:"Enjoy forest trails without feeding, touching or enticing monkeys. Keep children close and secure food and belongings."},
 {id:"monitor",name:"Nile Monitor Lizard",place:"Wetlands, bolongs & forest edges",group:"Reptiles & savanna",mode:"Wild observation",image:monitor.url,note:"Look along water edges with a guide. Give lizards space and never corner or handle them."},
 {id:"tortoise",name:"Tortoises",place:"Gambia Reptile Farm, Kartong",group:"Sacred & sanctuary",mode:"Guided encounter",image:tortoise.url,key:"NATAA-ID-G043",note:"Meet the keepers and learn about reptiles. The image is illustrative, not an identification of a locally occurring tortoise species."},
 {id:"chimpanzees",name:"Chimpanzees",place:"Baboon Islands, River Gambia National Park",group:"Primates",mode:"Safe-distance viewing",image:chimp.url,key:"NATAA-ID-G105",note:"Observe only from authorised river viewing areas. The rehabilitation islands are not a place for direct visitor contact."},
 {id:"colobus",name:"Western Red Colobus",place:"Bijilo, Abuko & riverine forests",group:"Primates",mode:"Wild observation",image:colobus.url,key:"NATAA-ID-G012",note:"Search quietly in the canopy with local knowledge. Respect forest access rules and never chase animals for a photograph."},
 {id:"patas",name:"Patas Monkey",place:"Open woodlands & reserves",group:"Primates",mode:"Wild observation",image:patas.url,note:"A woodland and savanna discovery to ask a guide about; a listed species is not a promised sighting at any park."},
 {id:"manatee",name:"West African Manatee",place:"River Gambia & tidal mangrove creeks",group:"River & wetlands",mode:"Safe-distance viewing",image:manatee.url,note:"An elusive river species, rarely seen. Do not pursue, surround or disturb animals with boats."},
 {id:"hyena",name:"Spotted Hyena",place:"Protected savanna habitats · rare encounter",group:"Reptiles & savanna",mode:"Safe-distance viewing",image:hyena.url,note:"Rare and elusive; ask conservation staff about current records. This is not an advertised hyena tour or a sighting guarantee."},
 {id:"warthog",name:"Common Warthog",place:"Kiang West & open woodlands",group:"Reptiles & savanna",mode:"Wild observation",image:warthog.url,key:"NATAA-ID-G083",note:"Explore woodland with a guide and allow animals to move freely. Do not approach or feed them."},
 {id:"chameleon",name:"Senegal Chameleon",place:"Reptile education & woodland habitats",group:"Sacred & sanctuary",mode:"Guided encounter",image:chameleon.url,key:"NATAA-ID-G043",note:"Discover camouflage and adaptation through keeper-led education. Do not collect or handle free-ranging reptiles."},
 {id:"camels",name:"Camels",place:"Tanji coastal area · managed encounters",group:"Domestic animals",mode:"Guided encounter",image:camel.url,note:"Camels are domesticated, not Gambian wild fauna. Check animal welfare, the operator and current availability before participating."},
];
export type WildlifeFilters = {q?:string;group?:string};
export function wildlifeSearch(raw:Record<string,unknown>): WildlifeFilters {return {...(typeof raw["q"] === "string" && raw["q"] ? {q:raw["q"]} : {}),...(typeof raw["group"] === "string" && wildlifeGroups.includes(raw["group"]) && raw["group"] !== "All animals" ? {group:raw["group"]} : {})};}
export function filterAnimals(filters:WildlifeFilters) {const q=(filters.q??"").toLowerCase().trim();return animals.filter(a=>(!filters.group||a.group===filters.group)&&(!q||`${a.name} ${a.place} ${a.mode}`.toLowerCase().includes(q)));}
