<!-- Hero: landing page screenshot (desktop). Save it as docs/screenshots/landing.png or replace the path with your own link -->
<p align="center">
  <img src="docs/screenshots/landing.png" width="100%" alt="Busina landing page" />
</p>

<!-- App screens (mobile). Keep the paths, or replace them with your own links -->
<p align="center">
  <img src="docs/screenshots/home.png" width="19%" alt="Home map" />
  <img src="docs/screenshots/bus-details.png" width="19%" alt="Bus details with seat map" />
  <img src="docs/screenshots/offline.png" width="19%" alt="Offline fallback" />
  <img src="docs/screenshots/install.png" width="19%" alt="Install prompt" />
  <img src="docs/screenshots/operator.png" width="19%" alt="Operator insights" />
</p>

# Busina: Real-Time Bus Tracking and Seat Availability

A PWA and IoT system that shows commuters where a bus is, when it will reach them, and whether it will have a seat, so they don't have to wait roadside and guess.

**🏆 Champion, IoT Application Development category, 15th IT Skills Olympics (University of Makati, 2026)**

---

## ✅ What it does

- Shows live bus locations on a map with the estimated arrival at the commuter's location
- Shows seat availability for each bus on a seat map, using seat sensors
- Counts onboard passengers automatically with two IR sensors at the bus doorway (A→B = entering, B→A = exiting)
- Keeps the passenger count separate from seat availability, since standing passengers mean occupied seats can't give the total
- Shows when a bus has stopped reporting
- Installs to the phone's home screen as a PWA and shows an offline fallback when there is no connection
- Gives bus operators insights on when buses fill up
- Includes a landing page that explains the product to commuters and bus operators

---

## 💡 Why we built it

On the Laoag–Vigan route there is one highway, no bus stops, and no staff. Commuters wait roadside in the heat and flag buses down, with no way to know when one is coming or whether it will have a seat.

Busina started as a crowdsourced side project of mine, "Como," which I shelved because I doubted users would adopt it. The pivot was to put the tracking on the bus itself with IoT instead of relying on commuter taps. We first entered the Philippine Startup Challenge with this idea and didn't win, but what we learned there shaped the version that won Champion at the IT Skills Olympics.

As the software lead, I built the app, the landing page, and the backend, and finalized the functional requirements, focusing on:
- Designing the screens in Figma and building them as a responsive Next.js PWA
- Building the landing page that presents the product
- Building the Express API and PostgreSQL database for buses, readings, and seat and passenger data
- Defining how the device and the server exchange data

My IoT teammate built the hardware and firmware. We had about 4 days to build everything.

---

## 🛠 Tech used

<div align="left">
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" height="40" alt="nextjs logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" height="40" alt="react logo"  />
  <img width="12" />
  <img src="https://cdn.simpleicons.org/tailwindcss/06B6D4" height="40" alt="tailwindcss logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" height="40" alt="nodejs logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" height="40" alt="express logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" height="40" alt="postgresql logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" height="40" alt="prisma logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg" height="40" alt="arduino logo"  />
  <img width="12" />
  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg" height="40" alt="figma logo"  />
  <img width="12" />
</div>

---

## 🔌 Hardware

A miniature bus with two seats. The planned full bus chair became a miniature when we ran short on components and had no time to order more.

- **ESP32:** the controller that reads the sensors and sends data to the server
- **Dual E18-D80NK IR sensors:** count passengers entering and exiting at the doorway
- **Capacitive sensors:** detect whether a seat is occupied
- **HX711:** weight sensing to tell crew from passengers
- **CD74HC4067 multiplexer:** lets the controller read several sensor inputs
- **GPS module:** gives the bus location
- **Miniature bus, wiring, and power supply:** the demo setup

---

## 🧩 Challenges solved

- Building and demoing a working system in about 4 days, including re-scoping the hardware to a miniature when components ran short
- Counting passengers at a doorway where the conductor also crosses the beams: [describe what you implemented, e.g. dwell-time filter, GPS speed gate, or terminal reset]
- Showing seat and passenger data honestly: seat sensors and passenger counts are separate measurements, and the app never claims legal capacity
- Designing for commuters standing roadside: no account needed, short onboarding, and the map as the home screen
- Cleaning up noisy GPS readings: raw GPS output jumps around, so each position is snapped onto the route line before it's shown, which keeps buses on the highway and makes the ETA steadier

---

<!-- Replace PASTE-LANDING-URL-HERE with your deployed landing page URL. The app backend is not deployed; run it locally. -->
<a href="https://gobusina.vercel.app/get" target="_blank"> <img src="https://img.shields.io/static/v1?message=Landing%20Page&logo=vercel&label=&color=000000&logoColor=white&labelColor=&style=for-the-badge" height="40" alt="landing page logo" /> </a>
