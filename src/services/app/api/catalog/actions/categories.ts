"use server";
import { createAction } from "@/lib/utils";
import type * as Types from "../types";
import { courseAction, presentCategory } from "@/server/course";
import { catalogRepository } from "@/server/repository";
async function _categories(): Promise<Types.CategoryView[]> {
  return courseAction(async () => {
    return (await catalogRepository.findCategories()).map(presentCategory);
  });
}
export const categories = createAction(_categories);
