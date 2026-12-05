# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Campers (primary).** Upper Peninsula road-trippers, mountain bikers, paddlers and small RV, van, car and tent campers looking for a quiet, affordable spot near Marquette. Many first find the camp on Hipcamp. Most browse and book on their phones, often on the road. Their job: decide quickly whether this is the right place (setting, rig fit, what's on site and what isn't, price), then book a stay with confidence.

**Hosts (secondary).** Joy and Brian L., who live on the land. They use the private `/host` dashboard to see bookings and nights taken, refund, block nights, check what needs attention this week, and track money and sales tax.

## Product Purpose

Northern Oasis Camping's own website. It exists to generate business: attract new campers and win bookings direct with the hosts instead of only through Hipcamp. Success is more direct bookings and visitors who arrive knowing what to expect. The host dashboard exists so two people can run bookings without extra tools.

## Positioning

Five dispersed campsites with no numbered pads, set in 10 acres of mature maple forest between Marquette and Negaunee, 7 miles from Marquette and 8 from Lake Superior. The hosts live on site, meet every guest, tap their maples for syrup and sell eggs from their own coop. It's a small, personal camp at $28 a site a night, close to town but away from traffic, and recognised as Star Hosts on Hipcamp.

## Operating Context

- Open year round. Check-in 1:00 PM to 10:00 PM, check-out before noon, quiet hours midnight to 8:00 AM.
- 5 sites, up to 3 guests per site, one vehicle per site. RVs can park at any site; rigs under 20 ft fit, on flat pull-in gravel, and slideouts fit.
- Booking: stays of 1 to 14 nights, up to 15 months ahead. Rental gear and extras (tree tent, hammock, canoes, kayaks, gas grill, 30 amp hookup on 2 sites, firewood, eggs) are added at booking.
- Instant booking with Stripe is built and live on the public site, but Stripe is still in test mode, so real payments aren't taken yet. A request-to-book mode (Formspree email) is the fallback. Hipcamp remains a parallel channel.
- Exact directions are sent only after confirmation, never shown on the site.
- Cancellation: full refund up to 48 hours before arrival.

## Capabilities and Constraints

- Stack: React 19 + TypeScript on Vite, prerendered with vite-react-ssg; Vercel serverless functions in `api/`; Neon Postgres; Stripe Checkout; Gmail (nodemailer) for booking emails.
- Pages: home, `/book` and confirmation, `/info` (guest info and FAQ), privacy, terms, 404, and the unlisted, password-protected `/host` dashboard.
- All facts, prices and copy live in `src/content/` (mainly `site.ts`) so they change in one place.
- The repository is public: no secrets or private contact details in code.
- Page views are counted without cookies or visitor data.
- Undecided: the camp's own domain (currently a Vercel address); sales tax rate is a 6% placeholder until the camp registers.

## Brand Commitments

- Name: Northern Oasis Camping. Hosts: Joy and Brian L.
- Voice: warm, plain, first person from the hosts ("we live here and meet you when you arrive"). Honest about what's missing (no drinking water, no showers, nearby shooting range).
- Existing logo (`src/assets/images/logo.webp`).
- Footer credit "Website by Lindberg Dev" stays.

## Evidence on Hand

- Real photos: 21 gallery shots (`src/assets/gallery/`), 5 camp-area shots (`src/assets/sites/`), plus hero and section images in `src/assets/images/`.
- Hipcamp record: 97% recommend, 200+ ratings, 157 reviews (shown as "150+"), Star Hosts, Best in Michigan finalist 2024.
- Three real guest quotes in `src/content/site.ts`.
- Must not be fabricated: stock photos posing as the camp, extra reviews or quotes, inflated rating numbers, amenities that don't exist.

## Product Principles

1. Get a camper from "where is this?" to booked with as little friction as possible, on a phone.
2. Tell the truth about the land, including what to plan for, so guests arrive happy.
3. Let the real place and the real hosts carry the persuasion.
4. Keep it simple enough for two hosts to run themselves.

## Accessibility & Inclusion

Text must meet WCAG AA contrast (4.5:1), including over photos; keyboard-usable date picker and FAQ; visible focus and a working skip link. Recent work already fixed these, so keep them.
