# Bản đồ đỗ xe Phan Đình Phùng – redesign v3

Drop-in replacement for `index.html` in `huyhoangchuyensua/bando-doxe-phandinhphung`. It is still a static GitHub Pages site, with the same Leaflet 1.9.4 build and the same data. No new libraries, no build step, no backend.

## 1. Approach and code changes

The original application script was kept. The redesign is:
- 1 CSS block with the global design system,
- 1 module script that adds Dating Mode, the shared right panel and the slot-machine states,
- a set of small, clearly scoped edits inside the original script, listed below.

All other logic is reused through the `window.PDP` bridge: the map, OSRM routing, the parking model, venue data, the geocoder and the time controls.

Edits inside the original script:

| Where | Change | Logic changed? |
|---|---|---|
| `<head>` | Dark theme by default. The saved light/dark choice is respected. | no |
| `ICON`, `CHIPS` | Heart icon and the **Hẹn hò ♡** tab. | no |
| `setView`, `setTripMode` | Lots stay visible in Dating Mode. Notifies `DATING.onView`. | no |
| `render()` | The `hh` view is rendered by the dating module. | no |
| `tripHTML()` | Re-laid out as the shared right panel (details in section 3). Same inputs, ids and chips; every filter is kept. | no |
| `spinView()` / `vCard()` | New header text, clearer labels, a **Xem chi tiết** button. | no – `buildPool`, `pick3`, `doRespin` untouched |
| `chooseVenue()` | In Dating Mode, the chosen venue becomes destination C. Outside Dating Mode, behaviour is identical to before. | no, outside Dating Mode |
| `venSync()` | The small venue-dot layer stays hidden in Dating Mode. | no |
| `LEGC`, `startJourney()` colour | Pickup leg (A→B) is light pink `#F472B6`, date leg (B→C) is pink `#E83E91`. | colour only |
| end of block | Extended `window.PDP` bridge. | no |

## 2. Preserved features (regression checklist – all passed)

These were exercised in headless Chrome and compared against the original. Panel contents and row counts are identical in every original tab.

- **Search:** roads, segment numbers, places, lots, fuel and EV stations.
- **Tổng quan:** slot totals, free-space estimate, top roads.
- **Được đỗ**, **Cấm đỗ** (rules, sources, peak-hour zones), **Bãi đỗ**.
- **Xăng & sạc:** fuel price table, stations, popups.
- **Địa điểm:** categories, interest tiers, capacity by radius, nearest parking, add a place, copy for Claude.
- **Khảo sát đoạn:** list, filters, field-survey recording, CSV export, copy.
- Road-block hover and click analysis, slot rendering at high zoom, segment badges, rule zones.
- Day selector, time slider, peak-hour tag, **Bây giờ**.
- Base layers with automatic fallback, locate-me, zoom, legend, toasts.
- **Hôm nay đi đâu?** – everything kept:
  - activity (Ăn uống / Cà phê / Vui chơi);
  - start point (GPS, map, search, Google Maps links and Plus Codes, saved places, rename);
  - all four companion options (Gia đình / Bạn bè / Hẹn hò / Một mình) and the number of people;
  - partner's home and search scope;
  - cuisine, dishes, price, things to avoid, "Khác…" free text;
  - last-plan reuse;
  - slot machine with 3 spins, "Chọn giúp tôi 1 nơi", history of previous spins, journey with parking at the destination and at the partner's place, next-destination spin.
- Mobile bottom sheet, "Bộ lọc & giờ" toggle.
- All localStorage keys.

## 3. Redesigned components

- **Mode-aware accent, defined in one place.**
  - CSS tokens `--acc`, `--acc-rgb`, `--accbg`, `--acc-ink` on `body`.
  - Default is blue `#1689E8`. `body.dating` switches them to pink `#E83E91`.
  - Navigation, chips, buttons, sliders, the right panel, the slot machine and cards all read these tokens.
  - Pink therefore appears only in Dating Mode, and leaving Dating Mode restores blue automatically.
- **Global surfaces.** Premium dark default: frosted panels, consistent radii (10/14/18 px), one sidebar width (340 px) for every mode, compact stat cards, consistent buttons, readable road labels on dark tiles. The light theme is still available from the ☀/☾ map button.
- **Navigation.**
  - All original tabs are kept.
  - Added **Hôm nay đi đâu?** as a navigation tab. It opens the right panel; on desktop the big floating button is hidden because of this. On mobile, where tabs sit behind "Bộ lọc & giờ", the floating button stays.
  - Removed the separate ♡ map button and the "Chế độ hẹn hò" map pill.
  - Dating Mode is entered only through the **Hẹn hò ♡** tab or by choosing **Hẹn hò** in "Đi với ai?".
- **Shared right panel (`#trip`).**
  - One component: header with icon, title, description and close; scrollable body; sticky footer.
  - "Hôm nay đi đâu?" and "Tạo lịch hẹn" both render into it.
  - When it opens (or the slot machine is shown), the left sidebar collapses. When everything closes, the sidebar returns to its previous state.
  - Mobile: it becomes a 90 vh bottom sheet.
- **Hôm nay đi đâu? layout.**
  - Numbered sections: 1. Bạn muốn đi đâu? · 2. Đi với ai? (4 large tiles with icons) · 3. Điểm xuất phát · 4. Sở thích.
  - Less-used filters (dishes, things to avoid; price for cafés) sit under **Nâng cao**. That section opens automatically when one of them is active.
  - The footer CTA is **Tìm địa điểm phù hợp** (previously "Xác nhận").
  - **Tạo lịch hẹn ♡** appears only when Hẹn hò is selected.
- **Random Spin.**
  - Compact dark modal; the map stays visible through a light backdrop.
  - Reels, lever and glow follow the mode accent.
  - States:
    - **idle**: shows the count of matching places and the "Quay!" button;
    - **spinning**: duplicate clicks on Quay / lever / Quay tiếp are blocked until the reels stop;
    - **result**: the header changes.
  - The reels still land on the real `pick3()` results.
  - Actions:
    - **Xem chi tiết**: distance from A and B, parking estimate, map and Google Maps links;
    - **Chọn địa điểm này**;
    - **‹ Quay lại tiêu chí**;
    - **Quay tiếp (còn N lần)**.
  - Empty state: unchanged original behaviour. When no place matches, no spin starts, a message is shown, and the panel stays open so the filters can be adjusted.

## 4. Dating Mode – A → B → C

- **Sequence:** A = you, B = the other person (pickup point), C = the date spot. This is a pickup journey, not A→C.
- **Routes:**
  - Computed with the app's own `osrmM()` as a single A→B→C(→more stops) request.
  - The A→B route is light pink `#F472B6` and the B→C route is deeper pink `#E83E91`, so the two legs stay distinguishable. Both have a glow, direction arrows and a label on the route ("A → B · 5′ · 1,0 km"). Further stops are drawn as a thin dashed pink line. One small heart travels slowly along B→C (6 s loop, 4 s once B is picked up) and the C pin carries a beating heart badge; with *reduce motion* enabled the heart stays still at the middle of the route.
  - A has a blue person marker, B a pink heart marker labelled "Điểm đón", C a pink destination pin labelled "C · Điểm hẹn".
- **Journey card (sidebar):**
  - A → B time and distance, B → C time and distance, and the total, all from OSRM output.
  - When OSRM can't be reached, the card says the figures are estimates instead.
  - A compact legend, which also replaces the map legend while Dating Mode is on.
- **Pickup state:**
  - "✓ Đã đón người ấy" marks the A→B leg as done: it is dimmed and dashed, and B→C is emphasised.
  - It is also set automatically when GPS (the locate button, or "Theo dõi GPS khi đi") shows you within 80 m of B.
  - Changing A, B or C recalculates the routes.
- **Choosing C:**
  - Spin in "Hôm nay đi đâu?" and pick → C.
  - Or pick a discovery card → "Chọn làm điểm hẹn (C)".
  - Or "Gợi ý C gần người ấy", which ranks places by real OSRM travel time from B, rating and parking.
- **Kept from earlier versions:** discovery, parking assistant, itinerary (Rời nhà → Đón → C → …), budget, link-based sharing and voting, and Surprise Date. They follow the pickup flow.
- **Tạo lịch hẹn (Dating Mode only).** It opens in the shared right panel and contains:
  - destination C;
  - title;
  - date, start time and duration, which together give the end time;
  - meeting place (pick up at B, or meet at C);
  - an auto-generated, editable description with the route timeline, a directions link and a parking note;
  - an invitation link (A/B coordinates excluded unless you opt in);
  - **Thêm vào Google Calendar**: a prefilled `calendar.google.com/calendar/render?action=TEMPLATE` URL with title, start and end (`ctz=Asia/Ho_Chi_Minh`), location and description;
- **Bottom bar:** in Dating Mode the existing day/time bar gains "2 người", a budget selector and **Tạo lịch hẹn ♡**. It is not a second bar.

## 4b. Update (15/12)

- **Fewer markers while "Hôm nay đi đâu?" is open.** This covers the right panel and the slot machine.
  - Surrounding place markers are hidden: venue dots, the dating category pins, lots, fuel/EV stations and places.
  - Zooming in to level 16 or closer shows them again.
  - Closing the panel restores the normal behaviour.
- **A and B pins.** The small dots are replaced by large 40 px teardrop pins: A is blue with a person icon, B is pink with a heart icon. Each keeps its label bubble.
- **"Tạo lịch hẹn" invitation.** Restyled as a cute invitation:
  - a pink invitation card preview at the top;
  - friendly section titles;
  - default title "Mình đi hẹn hò nhé? 💕";
  - a default message written from the real itinerary times, venue name and signature dish;
  - "Mình qua đón" or "Gặp ở quán" changes the message and the start time.
  - The **.ics** download button was removed. Google Calendar is now the only save option.
- **Slot machine.**
  - The header icon and caption follow "Đi với ai?": Gia đình, Bạn bè, Hẹn hò or Một mình, using the same icons as the option tiles.
  - The "7 7 7" text was removed.

## 5. External dependencies

- **Google Calendar:** uses Google's public "create event" URL. No OAuth, no API key, no secrets in the frontend. The user confirms and saves in Google; the app does not claim the event was saved.
  - Direct sync would need Google OAuth (Calendar scope `calendar.events`) with a backend or a token service. That is not implemented because the site is static.
- **Unchanged:** OSRM public demo server (routing, and the table API for "Gợi ý C"), Esri tiles, Photon and Nominatim, and the optional Google Places key slot.

## 6. Test results

Run in headless Chrome at 1440×900, 1024×768 and 390×844. No script errors were found.

**Pass:**
- Default accent is blue.
- Choosing Hẹn hò switches to Dating Mode with the pink accent and keeps the panel open.
- Choosing Gia đình leaves Dating Mode and restores blue; the Tạo lịch hẹn button disappears.
- The sidebar collapses when the panel opens and is restored when it closes.
- Spin path: idle (count shown) → spinning (lever blocked: the spin count did not change) → result.
- "Xem chi tiết" works.
- "Chọn địa điểm này" in Dating Mode gives the A→B→C card with separate legs and a total.
- Outside Dating Mode, the original journey flow is unchanged.
- The appointment panel builds a Google Calendar URL with the correct title, dates, timezone and description.
- The pickup toggle dims the A→B leg.
- Restoring a saved session works.
- Every original tab renders the same as the original.

**Not verified:**
- Map rendering with live tiles and live OSRM. The test environment blocks the CDN and OSRM, so Leaflet drawing ran against a stub. Routes, arrows and pins need a visual check on GitHub Pages.
- Opening the Google Calendar link in a real Google account.

## 7. Remaining limitations

- The slot machine keeps the original algorithm, which returns 3 random matching places per spin. The user picks one, or uses "Chọn giúp tôi 1 nơi" to pick at random among them.
- Activity categories are the original three. "Mua sắm" and "Thư giãn" from the mockup are not supported by the existing matching engine, so they were not added as fake options.
- Travel times have no live traffic data. Motorbike times are estimated from car routes and labelled as such. Walking mode was dropped, since a pickup journey on foot didn't make sense.
- Venue photos and opening hours are not in the data, so they are not shown.
- Parking availability is the app's model estimate. Lot fees are not public.
- Real-time sync of shared plans needs a backend. The link-based invite and reply flow works without one.
