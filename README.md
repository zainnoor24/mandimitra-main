# MandiMitra – Smart Mandi Stall Booking Platform
**Tagline:** *"Your Stall. Your Space. Your Mandi."*

Developed for **Socio-Spark Design Thinking Ideathon** (Mir Alam Mandi Field Research).

---

## 📌 Problem & Field Findings
Survey and on-site interviews conducted at **Mir Alam Mandi, Pathar Gatti, Hyderabad** revealed:
1. **Uncertainty & 3:00 AM Dawn Rush:** Without assigned stalls, vegetable sellers and smallholder tenant farmers have to arrive hours early to compete on a first-come, first-served basis.
2. **Payment Inconvenience:** Lack of digital payment infrastructure causes transaction delays and disputes.
3. **Usability Needs:** The solution must be exceptionally simple, language-inclusive (Telugu, Hindi, English), voice-guided, and work effortlessly on standard mobile screens.

---

## 🚀 Key Features

* **Visual Interactive Mandi Map:** Real-time color-coded stalls (**Green**: Available, **Orange**: Reserved/5-min hold, **Red**: Occupied) with shed filters (Vegetables, Fruits, Leafy Greens).
* **Telugu, Hindi & English Trilingual Support:** Instant UI translation at any point in the workflow.
* **Voice Guidance:** Web Speech API integration that speaks prompts and confirmations aloud to support all literacy levels.
* **Dual Payment Workflow:**
  * **UPI QR Simulation:** Instant verified booking pass with QR code generation.
  * **Offline Cash Recording:** Generates a provisional gate pass for vendors to pay at the gate supervisor counter.
* **Vendor Digital Gate Pass:** Mobile ticket with booking reference, stall number, and unloading instructions.
* **Mandi Supervisor (Admin) Portal:** Real-time metrics, stall inventory CRUD, offline cash reconciliation, and registered vendor directory.

---

## 🛠️ How to Run Locally in VS Code

1. Extract the `mandimitra.zip` archive into any folder on your machine.
2. Open the `mandimitra/` folder in **Visual Studio Code**.
3. You can run it in two easy ways:
   * **Method A (Live Server - Recommended):** Right-click `index.html` and select **"Open with Live Server"**.
   * **Method B (Direct Browser):** Double-click `index.html` to open it directly in Google Chrome, Microsoft Edge, or Mozilla Firefox.

---

## 🔑 Demo Login Credentials

* **Vendor Mode:**
  * Mobile: `9876543210` (or any 10-digit number)
  * OTP: Any 4 digits (e.g. `1234`)
* **Admin / Supervisor Mode:**
  * Supervisor ID: `admin`
  * Password: `mandi123`

---

## 📂 File Architecture
```
mandimitra/
├── index.html        # Semantic HTML5 (Landing, Booking, Vendor & Admin Dashboards)
├── css/
│   └── style.css     # Indian marketplace palette (Turmeric Amber, Leaf Green, Terracotta)
├── js/
│   └── app.js        # State engine, i18n, Web Speech TTS, localStorage persistence
└── README.md         # Documentation & setup guide
```
