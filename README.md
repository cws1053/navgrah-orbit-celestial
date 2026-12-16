# Navgrah Orbit Celestial

Create a high-fidelity, cross-platform UI/UX design for a mobile application called 'Navgrah Orbit' built on top of React Native or Flutter, tailored for an Astrology, Vastu & Pooja mobile app. The styling should look premium, combining deep spiritual navy/dark blue (#0B192C), royal blue highlights, and gold/warm ochre gradients (#D4AF37) with glowing borders and sacred geometry patterns to capture the astrological theme. 



Refer to Shastri Shri Manojbhai Shukal (Bhaishree) as the core consult expert with his iconic astrological zodiac wheel design. Include the tagline: "Navigate Your Life With power of the Planets.....".



Screens to construct:



1. SPLASH & ONBOARDING:

- Deep navy background with starry galaxy and golden dust accents.

- Large circular astrological wheel showcasing the 12 zodiacs with Shastri Shri Manojbhai Shukal's image at the center.

- 'NAVGRAH ORBIT' logo in golden serif typography with tagline underneath.

- Smooth 'Get Started' CTA button in gold gradient at bottom.



2. HOME SCREEN:

- Top bar with a sidebar menu icon, the 'Navgrah Orbit' logo, and a gold notification bell.

- Carousel banner: "Consult with Shastri Shri Manojbhai Shukal (Bhaishree)" featuring his photo and an 'Appointment Booking' sub-text.

- Services grid (circular/curved gold-outlined buttons) containing:

  - Astrology, Vedic Vastu Consultant, Palmistry, Face Reading, Horoscope, Gems Stone, Rudraksha, Daily Panchang.

- Horizontal scroll section: "Today's Auspicious Muhurat" with time slots, cards, and daily Panchang snippet.

- Bottom Navigation: Home, Consult, Services, Bookings, Profile.



3. SERVICES & POOJA SCREEN:

- A Search bar at the top ("Search services, poojas...").

- Quick filter badges for categories.

- Bulleted primary lists: "Bhagwad Katha", "VASTU Consultation", "ALL RELIGIOUS POOJA".

- Scrollable cards with illustration/icons for specific poojas: 

  - Laxmi Pooja (₹), Diwali Pooja (₹), Kundli Pooja (₹) each with a brief duration marker and a prominent gold 'Book Now' button.



4. ASTROLOGER PROFILE & BOOKING:

- Shastri Shri Manojbhai Shukal's bio banner: "Astrologer, Palmist & Vedic Vastu Consultant" with star ratings, total experience, and list of expertise badges (Vastu, Gemstones, Palmistry).

- Interactive Communication bar: "Voice Call" and "Video Call" labeled with per-minute booking charges.

- Booking flow section: "Select Date & Time" with an inline calendar (Sun to Sat) featuring highlighted dates.

- Bottom CTA: Sticky "Instant Consultation" and "Book Appointment" buttons.



Build clean modern typography (Serif for titles, Sans-serif for UI/text), smooth shadows, glowing card borders, and golden UI accents to make it 

feel deeply spiritual and modern.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Installable web app (PWA)

Navgrah Orbit includes a Progressive Web App install experience.

- On supported Chromium browsers, use **Install App** in the app header to open the native installation prompt.
- On iPhone and iPad, open the site in Safari, tap **Share**, choose **Add to Home Screen**, and confirm.
- The web app manifest is at `public/manifest.webmanifest`; app icons are in `public/icons/`.
- The service worker at `public/sw.js` caches the app shell and same-origin static assets to improve repeat visits and basic offline resilience.
- Serve the application over HTTPS in production (localhost is also accepted for local development).

This is a PWA/web-app installation, not an App Store or Google Play release. Native iOS/Android packaging can be planned after client approval, using the completed web app as the starting point.
