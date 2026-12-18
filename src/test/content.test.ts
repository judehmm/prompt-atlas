import { describe, expect, it } from "vitest";
import { prompts, searchPrompts, countByCategory, getPrompt, getSkill, skills } from "@/data/content";
describe("Free library discovery",()=>{
  it("searches titles and descriptions",()=>expect(searchPrompts({q:"casual desk photo"}).map(p=>p.id)).toContain("editorial-product-still-life"));
  it("searches keywords",()=>expect(searchPrompts({q:"perfume"}).map(p=>p.id)).toContain("editorial-product-still-life"));
  it("searches Arabic text",()=>expect(searchPrompts({q:"عطر"}).map(p=>p.id)).toContain("editorial-product-still-life"));
  it("searches category names",()=>expect(searchPrompts({q:"Websites & Apps"}).map(p=>p.id)).toEqual(["landing-page-copy"]));
  it("searches tool names",()=>expect(searchPrompts({q:"Veo"}).map(p=>p.id)).toEqual(["cinematic-dawn-shot"]));
  it("searches skill names",()=>expect(searchPrompts({q:"AI Website Planning"}).map(p=>p.id)).toEqual(["landing-page-copy"]));
  it("combines category, tool and skill filters",()=>expect(searchPrompts({category:"image",tool:"Gemini",skill:"product-photography"}).map(p=>p.id)).toContain("ecommerce-hero-shot"));
  it("shows no fake results for an unsupported tool",()=>expect(searchPrompts({tool:"Runway"})).toEqual([]));
  it("sorts newest first without mutating the collection",()=>{const ids=prompts.map(p=>p.id); const found=searchPrompts({});expect(found[0]?.id).toBe("market-validation-sprint");expect(prompts.map(p=>p.id)).toEqual(ids);});
  it("uses real category counts",()=>expect(countByCategory("business")).toBe(1));
  it("rejects unknown prompt and skill IDs",()=>{expect(getPrompt("missing")).toBeUndefined();expect(getSkill("missing")).toBeUndefined();});
  it("keeps every related skill prompt reachable",()=>{for(const skill of skills)for(const id of skill.promptIds)expect(getPrompt(id)).toBeDefined();});
});
