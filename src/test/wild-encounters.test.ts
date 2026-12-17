import { describe, expect, it } from "vitest";
import { animals, filterAnimals, wildlifeSearch } from "@/lib/wild-encounters";
import { findSite } from "@/lib/tourism";
describe("Wild Encounters",()=>{
 it("keeps fourteen distinct animal discoveries with camels separate as domestic",()=>{expect(animals).toHaveLength(14);expect(new Set(animals.map(a=>a.id)).size).toBe(14);expect(filterAnimals({group:"Domestic animals"}).map(a=>a.name)).toEqual(["Camels"]);});
 it("filters river animals and supports animal name search",()=>{expect(filterAnimals({group:"River & wetlands"}).map(a=>a.name)).toEqual(["Hippopotamus","West African Manatee"]);expect(filterAnimals({q:"hippo"}).map(a=>a.id)).toEqual(["hippo"]);});
 it("only links existing registered places",()=>{for(const a of animals)if("key" in a&&a.key)expect(findSite(a.key),a.name).toBeDefined();});
 it("rejects unknown habitat filters without hiding the collection",()=>{expect(wildlifeSearch({group:"invented"})).toEqual({});});
});
