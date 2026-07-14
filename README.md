# Dr. RRB Portfolio - Professional Medical Website


A premium, modern medical portfolio website built for Dr.RRB, featuring an appointment booking system, administrative dashboard, and educational medical content. 


![Dr. RRB Portfolio Logo](public/assets/Dr.RRB%20Logo.png)

## 🚀 Features  



- **Dynamic Homepage**: High-impact hero section with smooth scroll (Lenis) and parallax effects.
- **Appointment System**: Seamless booking flow for patients with real-time validation.
- **Admin Dashboard**: Secure management system for appointments, blogs, and patient inquiries.
- **Educational Content**: Detailed pages for "Conditions Treated" and "Medical Expertise".
- **Blog Section**: Informative medical articles to engage with patients.
- **Premium UI/UX**: 
  - Glassmorphism design elements.
  - Interactive Lottie animations.
  - Responsive layouts using Tailwind CSS and Shadcn/UI.
  - Smooth transitions powered by Framer Motion.
- **SEO Optimized**: Built-in best practices for medical practice visibility.

## 🛠️ Tech Stack

- **Frontend**: [Next.js 15](https://nextjs.org/) (App Router), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/), [Shadcn/UI](https://ui.shadcn.com/), [Framer Motion](https://www.framer.com/motion/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose](https://mongoosejs.com/)
- **Authentication**: JWT (JSON Web Tokens) & BcryptJS
- **Emailing**: [Nodemailer](https://nodemailer.com/)
- **Animations**: [Lottie](https://lottiefiles.com/), [Lenis](https://github.com/darkroomengineering/lenis)

## 📂Project Structure

```text
├── app/                  # Next.js App Router (Pages, API, Layouts)
├── components/           # Reusable UI components (Shadcn + Custom)
├── lib/                  # Database models, utilities, and DB connection
├── assets/               # Medical documents and project-specific assets
├── public/               # Static assets (images, animations, icons)
├── hooks/                # Custom React hooks
└── middleware.ts         # Authentication and routing middleware
```

## ⚙️ Getting Started

### Prerequisites

- Node.js >= 20.0.0
- MongoDB instance (local or Atlas)

### Installation

1. **Clone the repository:**
   ```bash
   git clone git@github-personal:nexurah-tech/dr-rrb-portfolio.git
   cd dr-rrb-portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Create a `.env` file in the root directory and add the following:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_secret_key
   ADMIN_PASSWORD=your_admin_password
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_email_app_password
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) to see the result.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---

Built with ❤️ by [Nexurah Tech](https://github.com/nexurah-tech)..
