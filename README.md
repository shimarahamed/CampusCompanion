# Campus Companion - Advanced School Management Platform

Campus Companion is a comprehensive, AI-powered School Management System (SMS) built to streamline educational operations for administrators, teachers, and students.

## 🚀 Key Features

### 👤 User Portals & RBAC
- **Unified Login**: Simulated Role-Based Access Control (RBAC) for Students, Teachers, and Administrators.
- **Dynamic Navigation**: Header and dashboards adapt automatically based on the logged-in user's role and state.

### 👩‍🎓 Student Portal
- **360-Degree Profile**: Comprehensive view of academic records, co-curricular activities, behavioral notes, and personal goals.
- **Academic Analytics**: Interactive charts visualizing GPA trends and attendance.
- **My Courses Dashboard**: Personalized view of enrolled courses with real-time progress tracking.
- **Self-Enrollment**: Students can browse the public catalog and enroll in courses instantly.

### 👨‍🏫 Teacher Portal
- **Advanced Lesson Planning**: Create, manage, and map lessons to curriculum standards with attached resources.
- **Student & Group Management**: Monitor class rosters and organize students into collaborative groups.
- **Assignment & Exam Management**: Placeholders for AI-assisted grading, plagiarism checks, and question bank management.
- **Course Customization**: Structured modules and lessons (video, reading, quiz, assignment).

### 👤 Admin Portal
- **Institution Overview**: Manage detailed records for all students and teachers.
- **Curriculum Oversight**: Centralized management of institution-wide lesson plans and educational standards.
- **Admissions & Effectiveness**: Placeholder modules for streamlining enrollment and analyzing teacher impact.

### 🌐 Public & Utility Features
- **AI Assistant**: A Genkit-powered assistant to help users navigate platform features.
- **School Calendar**: Track exams, holidays, and school events.
- **Noticeboard**: Central hub for urgent and general announcements.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing.

## 🛠 Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn UI](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **AI Integration**: [Genkit](https://github.com/firebase/genkit)
- **Charts**: [Recharts](https://recharts.org/)
- **State Management**: React Context API (UserContext)

## 📁 Project Structure

- `src/app/`: Next.js App Router pages and layouts.
- `src/components/`: Reusable UI and feature-specific components.
- `src/ai/`: Genkit AI flows and configurations.
- `src/context/`: Global state management for user authentication and enrollment.
- `src/hooks/`: Custom React hooks for UI logic.
- `src/lib/`: Utility functions and helper scripts.

## 🚦 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open the app**:
   Navigate to [http://localhost:9002](http://localhost:9002).

## 🔑 Demo Credentials

- **Admin Access**: 
  - Email: `admin@campus.edu`
  - Password: `admin123`
- **Student/Teacher**: Any email/password combination will work to simulate a successful login for those roles.
