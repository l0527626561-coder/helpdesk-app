# 🛠️ HelpDesk System - מערכת ניהול פניות מודרנית

מערכת HelpDesk מקצועית שנבנתה בטכנולוגיות המתקדמות ביותר (2025). המערכת מאפשרת ניהול פניות, מעקב סטטוסים והפרדת הרשאות מלאה בין מנהלים ללקוחות, עם דגש על עיצוב פרימיום וחווית משתמש חלקה.

---

## 🚀 טכנולוגיות מרכזיות (Tech Stack)
* **Frontend:** React 18+ עם TypeScript.
* **Build Tool:** Vite (לביצועים מקסימליים).
* **State Management:** Redux Toolkit.
* **UI Framework:** Material UI (MUI) עם תמיכה מלאה ב-RTL (עברית).
* **Routing:** React Router 6.
* **Animations:** MUI Transitions & Framer Motion concept.

---

## ✨ פיצ'רים בולטים
- 🔐 **מערכת אימות משתמשים:** כניסה מאובטחת והגנה על נתיבים (Protected Routes).
- 📊 **דאשבורד חכם:** תצוגת נתונים גרפית, כרטיסי סטטיסטיקה וסיכום פניות.
- 🎟️ **ניהול כרטיסי שירות:** יצירת פניות חדשות, עדכון סטטוסים (פתוח/בטיפול/סגור) וצפייה בפרטים.
- 👤 **פרופיל אישי:** דף פרופיל מעוצב עם אנימציות כניסה מודרניות.
- ⚙️ **פאנל ניהול:** הגדרות מערכת מתקדמות למנהלים בלבד.
- 🌓 **עיצוב מודרני:** שימוש ב-Glassmorphism, צללים רכים וצבעים נעימים לעין.

---

## 🛠️ הוראות התקנה והרצה

1. **שיכפול הפרויקט:**
   ```bash
   git clone [https://github.com/your-username/helpdesk-app.git](https://github.com/your-username/helpdesk-app.git)
2.
התקנת תלויות (Dependencies):


npm install
3.
הרצת שרת הפיתוח:

npm run dev
הפרויקט ייפתח בכתובת: http://localhost:5173


📁 מבנה התיקיות בפרויקט

src/
├── app/          # הגדרות Redux Store
├── features/     # לוגיקה עסקית (Auth, Tickets)
├── components/   # קומפוננטות גלובליות (Navbar, Layout)
├── pages/        # דפי המערכת (Dashboard, Profile, etc.)
├── assets/       # תמונות וקבצים סטטיים
└── styles/       # הגדרות CSS גלובליות
🛡️ אבטחה והרשאות
המערכת משתמשת בשכבת הגנה מבוססת תפקידים:

Admin: גישה מלאה לכל חלקי המערכת, כולל דף הגדרות ניהול.

Customer: גישה לצפייה בפניות שלו ופתיחת פניות חדשות בלבד.

Made with ❤️ by Lea golocovsky