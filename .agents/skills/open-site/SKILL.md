---
name: open-site
description: Turn the sample pop-up store site into the owner's own event. Fits the event name, days, hours, brands, items, seats per half hour, venue, contact, photos, colors, tab title and share image to them, connects database and storage, copies the content and its photos, prepares the admin and switches the site to receive real visit applications. Use when the user sends the setup message with their pop-up details, asks to fit the site to their event, connect a database or storage, edit the site in the admin, receive real applications, change days or seats, or asks why the admin is closed or an application did not arrive.
---

# Open the pop-up

The tables, migration and admin already exist; only the database and storage are not
connected. What visitors see now is a sample from `src/lib/sample-site`, and an application
stays in the visitor's own browser. This skill makes that sample the owner's event, then
moves it into the database so they edit it in the admin.

Run it from start to finish.

- The setup message with event details, or "우리 팝업스토어에 맞게 바꿔 줘": fit the site
  first (steps 1 to 3), then connect.
- "DB 연동해줘" or "스토리지 연동해줘" alone: start at step 4 with the sample as it is.
  Copying needs both resources, so say in one sentence that you will connect both.

## Check what is already done

Run only the missing steps. Never print environment values.

| Step | Done when |
| --- | --- |
| Database, storage | `list_cloud_resources` shows both `ready`, and `.env` has `DATABASE_URL` and `COMWIT_STORAGE_PUBLIC_BASE_URL` |
| Tables and sample | `pnpm seed:site` says the stored content was kept (safe to rerun) |
| Live | `list_envs` has `NEXT_PUBLIC_SITE_MODE=live` and the last deployment is newer |

## Steps

1. **Check what was given.** Read the message, any attached files and
   `src/lib/sample-site/content.ts`. Note what is filled in, what is blank and what still
   says Three Days Only, the sample brands, ○○ or 000. If the site is already live, change it
   in the admin instead of the sample files and skip to what is missing.
2. **Ask for the blanks once.** One message with everything you still need: the blank
   lines, which brand comes on which day, prices to show, seats per half hour for each day,
   times without visits, the largest group per application, the day applicants' names are
   deleted (suggest one month after the last day), and the admin email and password (step 9).
   Do not ask again for what was given. If they say to decide or leave something open, turn
   that section off or keep the placeholder and list it at the end. Keep working on what is
   already known.
3. **Fit the site.** Change every place in the table below, then open it at 1440px and
   390px, open each poster and send one application.
   `grep -rnE "Three Days Only|쓰리데이즈온리|Ordinary Pour|Blank Press" src docs/brand`
   must find nothing the owner did not choose.
4. **Say what will happen.** A database and a public photo storage will be created, the
   content copied in, and the site switched to receive real applications at the end. The
   setup message or a request to connect is the approval for the remaining steps, migration
   included: go on without asking again. When you are the one suggesting it, wait for a yes.
5. **Connect.** Call the Comwit MCP `setup_database`, then `setup_storage` with
   `"public": true`, and run every returned `nextSteps`. On `not_ready`, recheck
   `list_cloud_resources` at the interval it returns. Keep the existing `schema.ts`,
   `src/server/db/index.ts`, `src/server/storage/index.ts` and `src/lib/image.ts`.
6. **Create the tables.** Summarize `migrations/`, then run `pnpm drizzle-kit migrate`.
   If the database already holds other tables, stop and ask.
7. **Copy the content.** Run `pnpm seed:site`. It uploads the photos in two sizes and
   saves the content. It never overwrites content that is already stored.
8. **Settings.** Put these in the local `.env` and in `upsert_envs`:
   `NEXT_PUBLIC_SITE_MODE=live`, a long random `ADMIN_AUTH_SECRET` if missing (changing it
   signs everyone out), and the admin path. `pnpm admin:path` writes the path to `.env`;
   register the same `NEXT_PUBLIC_ADMIN_BASE_PATH` in `upsert_envs`. Also register the live
   address as `SITE_URL` in `upsert_envs` if it is missing or the domain changed.
9. **Admin account.** The owner chooses the login email and password. Put them in `.env` as
   `ADMIN_INITIAL_EMAIL` and `ADMIN_INITIAL_PASSWORD` and run `pnpm admin:create`, which
   removes both lines. Follow `src/services/admin/.ai.md`; never invent or show them.
10. **Check, then publish.** Locally compare the site with what you checked in step 3 (or
    the sample). Send one test application, change its time, see the seats go down, find it
    in the admin list, then cancel it. Run `pnpm run validate` and `pnpm test`, commit, push,
    publish and open the live site. Tell them to send the link to themselves in KakaoTalk
    once before posting it: KakaoTalk keeps the first share image it sees.

## What to change for the event

Use only what they gave. Never invent visitor counts, "almost full" notices, reviews,
brands, prices or addresses; turn the part off or leave the placeholder and list it at the end.

| What | Where |
| --- | --- |
| Event name, one-line introduction | `event` in `src/lib/sample-site/content.ts`. The name fills the last screen in one line. |
| Days, hours, theme, seats, times without visits | `days` in the same file, one to four days in date order. The weekday on the poster follows the date. |
| The object on each poster | `days[].photo`: one tall object with a transparent background (PNG or WebP). A photo with a background also works but covers the letters as a rectangle. Describe it in `photoLabel`. |
| Brands, what they sell, prices, which day | `brands`. `days` holds day numbers from 0. Photos are square. |
| Largest group, note, deletion day | `visit`. `deleteAfter` must be after the last day. |
| Payment, packing, exchange | `guide` |
| Venue, address, directions, photos | `place`. The map links search the address. `tall` is the portrait photo phones show first. |
| Phone, email, Instagram, organiser | `contact`. Empty ones are hidden. |
| Title, description and photo in messengers | `share`, `public/og.png` (edit `docs/brand/og.html` and capture it at 1200×630) and `src/lib/seo/site-config.ts` |
| Order of sections, sections to hide | `sections` |
| Photos | Run `node scripts/photos.mjs <folder>` and put the printed sizes in `content.ts`. Without photos, keep the samples and say which ones must be replaced before opening. |
| Colors | The three poster colors in the `:root` block of `src/app/globals.css`, the same background in `src/app/manifest.ts` and `themeColor` in `src/app/layout.tsx`. Small text sits on every poster color, so keep white (first, third) and black (second) at 4.5:1 or more. |
| Section names, consent | `src/lib/site/copy.ts` |
| Tab and app icon | `pnpm brand:icons <square picture>` (source: `docs/brand/icon.html`) |
