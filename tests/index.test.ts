import {describe,test,it,expect} from "vitest";
import { merge } from "../src/index";

describe("merge",()=>{
  test("equal sizes",()=>{
    expect(merge([2,4],[3,1],[5,6])).toEqual([1,2,3,4,5,6]);
  });
  test("unequal sizes",()=>{
    expect(merge([4],[3,1],[2,5,6,7])).toEqual([1,2,3,4,5,6,7]);
  });
  test("empty",()=>{
    expect(merge([],[],[])).toEqual([]);
  });
  test("duplicates",()=>{
    expect(merge([1,2],[2,1],[3])).toEqual([1,1,2,2,3]);
  });
  test("negative",()=>{
    expect(merge([-4,-2],[-1,-3],[-6,-5])).toEqual([-6,-5,-4,-3,-2,-1]);
  });
});