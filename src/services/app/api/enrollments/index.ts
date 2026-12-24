import { resolveActions } from "@/lib/utils";
export * from "./types";
import { findAll } from "./actions/find-all";
import { player } from "./actions/player";
import { saveProgress } from "./actions/save-progress";
import { stamps } from "./actions/stamps";
import { certificates } from "./actions/certificates";
import { certificate } from "./actions/certificate";
export const enrollments = resolveActions({ findAll, player, saveProgress, stamps, certificates, certificate });
