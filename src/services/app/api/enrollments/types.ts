import type * as Types from "@/lib/course";
import type { PageRequest, Pageable } from "@/server/repository/types";
export type * from "@/lib/course";
export interface EnrollmentsAPI {
  findAll(pageable: PageRequest): Promise<Pageable<Types.EnrollmentView>>;
  player(courseId: string): Promise<Types.PlayerView>;
  saveProgress(request: Types.ProgressInput): Promise<Types.ProgressResult>;
  /** 차시를 끝낸 날(한국 날짜 `2026-12-24`). 최근 5주. */
  stamps(): Promise<string[]>;
  certificates(): Promise<Types.CertificateView[]>;
  certificate(id: string): Promise<Types.CertificateView>;
}
