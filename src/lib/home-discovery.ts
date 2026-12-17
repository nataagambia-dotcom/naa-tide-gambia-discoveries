import type { SitePhoto } from "@/lib/tourism";
import townHeroes from "@/data/town-heroes.json";
import bintang_sunset from "@/assets/home-discovery/bintang-sunset.jpg.asset.json";
import bintang_lodge from "@/assets/home-discovery/bintang-lodge.jpg.asset.json";
import mandina_reflections from "@/assets/home-discovery/mandina-reflections.jpg.asset.json";
import little_bee_eater from "@/assets/home-discovery/little-bee-eater.jpg.asset.json";
import malachite_kingfisher from "@/assets/home-discovery/malachite-kingfisher.jpg.asset.json";
import beautiful_sunbird from "@/assets/home-discovery/beautiful-sunbird.jpg.asset.json";
import bijilo_monkeys from "@/assets/home-discovery/bijilo-monkeys.jpg.asset.json";
import marakissaRiverside from "@/assets/home-discovery/marakissa-riverside.png.asset.json";
import bijiloFamily from "@/assets/home-discovery/bijilo-family.png.asset.json";
export const bijiloFamilyImage = bijiloFamily.url;
export const discoveryPhotos: Record<string, SitePhoto> = {
"bintang-sunset": { url: bintang_sunset.url, alt: "Sun setting over the mangrove swamps along Bintang Bolong, The Gambia", credit: "Katim Seringe Touray \u00b7 CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Sun_setting_over_the_mangrove_swamps_along_Bintang_Bolong,_The_Gambia.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
"bintang-lodge": { url: bintang_lodge.url, alt: "Bintang bolong lod galleryfull", credit: "photo by: Sebastian Reinelt \u00b7 CC BY-SA 1.0", source: "https://commons.wikimedia.org/wiki/File:Bintang_bolong_lod_galleryfull.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/1.0" },
"mandina-reflections": { url: mandina_reflections.url, alt: "Four-way reflections at sunset - Mandina Lodge, Makasutu, The Gambia (6665404731)", credit: "Forbes Johnston from Winchester, UK \u00b7 CC BY 2.0", source: "https://commons.wikimedia.org/wiki/File:Four-way_reflections_at_sunset_-_Mandina_Lodge,_Makasutu,_The_Gambia_(6665404731).jpg", licenseUrl: "https://creativecommons.org/licenses/by/2.0" },
"little-bee-eater": { url: little_bee_eater.url, alt: "Little Bee-eater (Merops pusillus pusillus), Kotu Beach, Gambia", credit: "Charles J. Sharp \u00b7 CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Little_Bee-eater_(Merops_pusillus_pusillus),_Kotu_Beach,_Gambia.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
"malachite-kingfisher": { url: malachite_kingfisher.url, alt: "Malachite kingfisher (Corythornis cristatus galerita)", credit: "Charles J. Sharp \u00b7 CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Malachite_kingfisher_(Corythornis_cristatus_galerita).jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
"beautiful-sunbird": { url: beautiful_sunbird.url, alt: "Beautiful sunbird (Cinnyris pulchellus pulchellus) male", credit: "Charles J. Sharp \u00b7 CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Beautiful_sunbird_(Cinnyris_pulchellus_pulchellus)_male.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
"bijilo-monkeys": { url: bijilo_monkeys.url, alt: "Green monkey (Chlorocebus sabaeus) with baby", credit: "Charles J. Sharp \u00b7 CC BY-SA 4.0", source: "https://commons.wikimedia.org/wiki/File:Green_monkey_(Chlorocebus_sabaeus)_with_baby.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0" },
};
export const domesticSlides = [
{ label: "Marakissa · a riverside escape", photo: {url:marakissaRiverside.url, alt:"Aerial-style Marakissa riverside scene — artistic illustration", credit:"NaTAA Gambia · AI-generated artistic illustration, not an exact geographical photograph", source:"", licenseUrl:""} },
{ label: "Sunset over Bintang Bolong", photo: discoveryPhotos["bintang-sunset"]! },
{ label: "Bintang Bolong Lodge \u00b7 life on the water", photo: discoveryPhotos["bintang-lodge"]! },
{ label: "Makasutu \u00b7 Mandina\u2019s river reflections", photo: discoveryPhotos["mandina-reflections"]! },
{ label: "Kartong \u00b7 where the coast slows down", photo: {url:townHeroes["kartong"].src, alt:townHeroes["kartong"].alt, credit:townHeroes["kartong"].credit, source:townHeroes["kartong"].source, licenseUrl:"https://creativecommons.org/licenses/by/2.0/"} },
{ label: "Janjanbureh \u00b7 the river calls", photo: {url:townHeroes["janjanbureh"].src, alt:townHeroes["janjanbureh"].alt, credit:townHeroes["janjanbureh"].credit, source:townHeroes["janjanbureh"].source, licenseUrl:"https://creativecommons.org/licenses/by-sa/4.0/"} },
{ label: "Tendaba \u00b7 discover the peaceful riverside", photo: {url:townHeroes["tendaba"].src, alt:townHeroes["tendaba"].alt, credit:townHeroes["tendaba"].credit, source:townHeroes["tendaba"].source, licenseUrl:"https://creativecommons.org/licenses/by-sa/3.0/"} },
];
export const featuredBirds = [
{name:"Little Bee-eater",photo:discoveryPhotos["little-bee-eater"]!,note:"A jewel of green and gold beside Kotu\u2019s waterways."},
{name:"Malachite Kingfisher",photo:discoveryPhotos["malachite-kingfisher"]!,note:"Electric blue, fiery orange and a moment of stillness."},
{name:"Beautiful Sunbird",photo:discoveryPhotos["beautiful-sunbird"]!,note:"Iridescent colour that makes you look twice."},
];
