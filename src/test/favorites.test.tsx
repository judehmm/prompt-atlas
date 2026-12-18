import { act, renderHook, cleanup } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { useFavorites } from "@/lib/favorites";
beforeEach(()=>localStorage.clear());afterEach(cleanup);
describe("Guest favorites",()=>{
  it("saves and restores a favorite without requiring an account",()=>{const hook=renderHook(()=>useFavorites());act(()=>hook.result.current.toggle("editorial-product-still-life"));expect(hook.result.current.has("editorial-product-still-life")).toBe(true);hook.unmount();const restored=renderHook(()=>useFavorites());expect(restored.result.current.has("editorial-product-still-life")).toBe(true);});
  it("removes saved prompts",()=>{const hook=renderHook(()=>useFavorites());act(()=>hook.result.current.toggle("landing-page-copy"));act(()=>hook.result.current.toggle("landing-page-copy"));expect(hook.result.current.ids).toEqual([]);expect(JSON.parse(localStorage.getItem("favorites")!)).toEqual([]);});
  it("ignores invalid stored favorites",()=>{localStorage.setItem("favorites","null");const hook=renderHook(()=>useFavorites());expect(hook.result.current.ids).toEqual([]);});
});
