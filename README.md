# LSWDLE

**A "Wordle-inspired" scouting mission for LEGO Star Wars fans.**

## Table of Contents
* [Usage](#usage)
* [Authentication](#authentication)
* [Technologies](#technologies)
* [Contributing](#contributing)
* [License](#license)
* [Contact](#contact)
* [Demo](#demo)

---

## Usage

This app features an "Unlimited Play" engine designed to test your knowledge of the LEGO Star Wars galaxy through three distinct modes:

* **Level Scout:** Identify iconic Star Wars locations based on hints like Mission Type, Party Size Flow, and Episode.
* **Character ID:** Recognize galactic legends using clues about their Class, Primary Weapon, and Special Abilities.
* **Vehicle Recon:** Analyze the fleet of the Republic and Empire using hints like Pilot Type, Unlock Level, and Price in Studs.
* **Persistent Win Tracking:** A centralized dashboard (Hub) that displays your total successful missions across all categories, updated in real-time.
* **Modular UI:** A responsive, LEGO-themed interface built with a flat component architecture for high performance and scalability.

---

## Authentication

* **Supabase Auth:** User data is secured using Supabase Authentication. Users can register as "Operatives" or choose to explore as a "Guest."
* **Guarded Routes:** Unauthorized users are prompted to log in to access the main scouting hub. 
* **Persistent Profiles:** Registered users have their win counts stored in a PostgreSQL database via Supabase, ensuring their digital legacy is saved across sessions. Guests can play the games but their stats are not archived.

---

## Technologies

* **Languages:** TypeScript, JavaScript, HTML, CSS
* **Frontend:** React (Vite), Tailwind CSS
* **Server/Database:** Supabase (PostgreSQL), GoTrue (Auth)
* **Libraries:** Lucide React (Icons), React Router
* **Frameworks:** Node.js

---

## Contributing

If you'd like to contribute to the galactic archives, please let me know! I am always looking to add more "Bricks" to this project and would be happy to collaborate on new game modes or holographic UI features.

---

## License

No specific license is attached, but you are welcome to use this code for learning purposes. If you use it in a public project, please credit the original repository.

---

## Contact

If you have any questions or want to discuss the project, feel free to reach out via email.

---

## Demo

No demo but a YouTube link will be posted soon showing the features and functionalities of the app.