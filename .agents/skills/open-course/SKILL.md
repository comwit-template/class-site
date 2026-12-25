---
name: open-course
description: Turn the sample course platform into the owner's own class site. Fits the name, logo, colors, copy, courses, prices, instructors, contact details, tab titles and share image to the business, connects database and storage, copies the categories, instructors, courses with their curriculum, bundles, banners and notices into them, prepares the admin and switches the site to live data. Use when the user sends the setup message with their business details, asks to fit the site to their classes, connect a database or storage, edit courses in the admin, start selling, take real enrolments or logins, or asks why the admin is empty or an enrolment was not received.
---

# Open the course platform

The tables, migrations and admin already exist; only the database and storage are
not connected. What visitors see now is a sample from `src/lib/sample-course`, and
their enrolments and progress stay in their own browser. This skill makes that sample the
owner's class site, then moves it into the database so the owner edits it in the admin.

Run it from start to finish.

- The setup message with business details, or "우리 클래스에 맞게 바꿔 줘": fit the platform
  first (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:catalog` succeeds with 0 new courses (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_COURSE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/site-info.ts`. Note what is filled in, what is blank and what still says
   하루클래스 or a placeholder. If the platform is already live, change it in the admin
   instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, legal details for the footer (대표, 사업자등록번호, 통신판매업 번호), for each course the
   lesson titles, minutes, level and supplies, a logo and photos if they have any, and the
   admin login ID and password (step 9). Do not ask again for what was given. If the owner
   says to decide or leaves something open, keep the sample there and list it at the end.
   Keep working on what is already known.
3. **Fit the platform to the business.** Change every place in the table below, then open the
   home, `/courses`, one course, `/products`, `/notices` and the checkout at 1440px and 390px.
   `grep -rn "하루클래스" src public docs/brand` must find nothing.
4. **Say what will happen.** A database and a public image storage will be created, the
   platform copied in, and the site switched to the real platform at the end. The setup
   message or a request to connect is the approval for the remaining steps, migration
   included: go on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Follow `docs/course-resources.md`: `setup_database`, then
   `setup_storage` with `"public": true`, and run every returned `nextSteps`. Keep
   the existing schema and storage client; do not install a generic scaffold.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the platform.** Run `pnpm seed:catalog`. It uploads the pictures and registers
   the categories, instructors, courses with their detail page (finished works, scenes,
   supplies), sections and lessons, bundles, banners and notices. It never overwrites a
   course the owner edited, and leaves banners and notices alone once any exist.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_COURSE_MODE=live`, `APP_URL` and `SITE_URL` (the deployed address in
   `upsert_envs`, see Deploy step 1 in `AGENTS.md`; the local one in `.env`, without
   `SITE_URL`), `PLATFORM_NAME`, and
   different long random values for `APP_AUTH_SECRET` and `ADMIN_AUTH_SECRET` if
   missing. Add `REFUND_WINDOW_DAYS` or `REFUND_FULL_PROGRESS` only when the owner wants a more
   generous refund. Keep existing secrets, since changing them signs everyone out. Set the admin
   path with `pnpm admin:path` and register `NEXT_PUBLIC_ADMIN_BASE_PATH` too.
9. **Admin account.** The owner chooses the login ID and password. Follow
   `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the home, one course with its curriculum and
   the admin course list with what you checked in step 3 (or the sample). Run
   `pnpm run validate` and `pnpm test`, commit, push, publish and open the live site.

## What to change for the business

Use only what the owner gave. Never invent years of teaching, student numbers, reviews, awards or
certificates; leave out what is unknown and list it at the end.

| What | Where |
| --- | --- |
| Name, one-line intro, contact, address, opening hours, business numbers | `src/lib/site-info.ts`. App name, tab titles, footer and share text follow it. |
| Logo text at the top and on the certificate | `public/brand/wordmark.svg`. Replace it with the owner's logo. Without one, draw nothing: show `siteInfo.name` as text in `src/services/app/_components/site-header.tsx` and `page/certificate/index.tsx`. |
| Categories, instructors | `categories` and `teachers` in `src/lib/sample-course/items.ts` |
| Courses, prices, curriculum, video addresses, works, scenes, supplies | `courses` in the same file. Replace the sample courses; do not mix them with real ones. A lesson takes an unlisted YouTube address or a video file address, never an upload. |
| Bundles, banners, guide pages | `bundles`, `banners` and `notices` in the same file. They point at course ids, so change them with the courses. A banner's `color` matches the edge of its photo. |
| Refund rule | "Refunds" in `AGENTS.md`. Blank means the default: only opened lessons are deducted. If the owner gives a more generous rule, set the two settings in step 8 and rewrite the refund notice in `notices` with `refundPolicy({ windowDays, fullProgress })`. Do not build a stricter one. |
| Words such as 클래스, 선생님, 차시 | `src/lib/ui-text.ts`, then `grep -rn "클래스\|선생님\|차시" src/services/app src/app` |
| Colors | The `:root` block under "클래스 테마" in `src/app/globals.css`, the background in `src/app/manifest.ts`. `--sun` is only for surfaces. Keep text contrast at 4.5:1 or more. |
| Photos | `public/sample/`, each with a small copy named `-s`; sizes are set in `pictureSize`. Use the owner's photos. Without photos, keep the sample ones that still fit, but not the instructors' portraits: an AI-made face must not stand for a real teacher. Give the owner the list of what to replace. |
| Favicon, app icon | `pnpm brand:icons <square picture>` |
| Share image | Edit `docs/brand/og.html`, open it at 1200×630 and save the screenshot as `src/app/opengraph-image.png`; change `opengraph-image.alt.txt` too |

## If something fails

| Problem | Do |
| --- | --- |
| `seed:catalog` stops | Check that both resources are `ready` and the migration ran, then run it again. It continues where it stopped and skips uploaded pictures. |
| Pictures point to an old storage | Remove `.agents/state/seed-photos.json` and run it again before any course is registered. |
| The platform is empty after switching | Step 7 did not finish. Take `NEXT_PUBLIC_COURSE_MODE` out, publish, finish step 7, then switch again. |
| A course, banner or notice did not change on a rerun | Intended: existing ones are never overwritten. Edit them in the admin. |

## Tell the user

- What still uses the sample: photos, texts and details the owner did not give.
- The live platform looks like the one just checked. Give the full admin address and say where things are:
  강의 → 수정 for the description, price, finished works, process scenes, supplies,
  lessons, lesson pictures and video addresses; 강의 → 카테고리 and 강사 for their names
  and pictures; 디지털 상품 for bundles and files; 배너 for the home banners, their text
  and background colour; 공지 for the guide pages.
- Sample lessons have no video. Each lesson takes an unlisted YouTube address or a
  video file address; videos are never uploaded to project storage.
- Whatever is still a sample (courses, prices, instructors, operator details) must be
  replaced before selling. Enrolments made on the sample stayed in visitors'
  browsers and are not carried over.
- Refunds: learners see the amount before asking, and 환불 신청 in the admin approves it. The
  owner should read the refund notice before selling and confirm it fits their classes.
- Paid enrolment opens only after payment is set up. Free courses work at once. When
  asked, continue with "Payment continuation" in `AGENTS.md`.

## Do not

- Do not switch to live before step 7 succeeds: an empty database shows an empty site.
- Do not edit `src/lib/sample-course` to change a live platform. Use the admin.
- Do not delete `src/lib/sample-course` or `public/sample`: stories and tests use them.
