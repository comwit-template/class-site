"use server";
import { createAction } from "@/lib/utils";
import { kstDay } from "@/lib/course";
import { courseAction } from "@/server/course";
import { enrollmentRepository } from "@/server/repository";
import { requireCustomer } from "@/server/auth";
const FIVE_WEEKS = 35 * 24 * 60 * 60 * 1000;
async function _stamps(): Promise<string[]> {
  return courseAction(async () => {
    const actor = await requireCustomer();
    const times = await enrollmentRepository.findCompletionTimes(
      actor.id,
      new Date(Date.now() - FIVE_WEEKS),
    );
    return [...new Set(times.map(kstDay))].sort();
  });
}
export const stamps = createAction(_stamps);
