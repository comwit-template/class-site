import "server-only";
import { samplePhotos, seedCatalog, SEED_OWNER } from "./catalog";
import { uploadImage, uploadImageSet } from "./images";

const ATTEMPTS = 6;
const run = {};

/** 사진과 내용을 옮긴다. 끊긴 자리부터 이어지므로 몇 번을 불러도 결과가 같다. */
async function move() {
  const photos = samplePhotos();
  // 올린 사진은 기록해 두고 다시 실행할 때 건너뛴다.
  const uploaded = await uploadImageSet(
    Object.fromEntries(
      Object.entries(photos).map(([key, { file }]) => [key, file]),
    ),
    ".agents/state/seed-photos.json",
    (file, key) => uploadImage(SEED_OWNER, photos[key].folder, file),
  );
  return seedCatalog(uploaded, run);
}

for (let attempt = 1; ; attempt++) {
  try {
    const { added, bannersKept, noticesKept } = await move();
    console.log(
      `강의 ${added}개를 새로 등록했습니다. ` +
        (bannersKept
          ? "배너가 있어 그대로 두었습니다. "
          : "배너도 등록했습니다. ") +
        (noticesKept
          ? "공지가 있어 그대로 두었습니다."
          : "공지도 등록했습니다."),
    );
    break;
  } catch (error) {
    // DB 오류에는 연결 정보가 섞일 수 있어 종류만 남긴다.
    const kind = error instanceof Error ? error.name : "UnknownError";
    if (attempt < ATTEMPTS) {
      // 사진이 많아 요청이 몰리면 DB 나 저장소가 잠깐 거절한다. 쉬었다가 이어서 한다.
      console.log(`잠깐 멈췄습니다(${kind}). ${attempt * 5}초 뒤 이어서 합니다.`);
      await new Promise((resolve) => setTimeout(resolve, attempt * 5000));
      continue;
    }
    console.error(
      "견본 강의를 옮기지 못했습니다. DB·Storage 연결과 마이그레이션을 확인한 뒤 다시 실행하세요. 이미 옮긴 것은 건너뜁니다.",
    );
    console.error(kind);
    process.exitCode = 1;
    break;
  }
}
