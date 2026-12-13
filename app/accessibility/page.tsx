import type { Metadata } from "next";
import Container from "@/components/Container";
import { contactInfo } from "@/lib/nav";

export const metadata: Metadata = {
  title: "הצהרת נגישות",
  description: "הצהרת הנגישות של אתר AMIR TRAU: מה הונגש באתר, לפי איזה תקן נבדק ואיך פונים לאחראי הנגישות.",
  alternates: { canonical: "/accessibility" },
};

// Date of the last accessibility check and of this statement.
const LAST_UPDATED = "13 בדצמבר 2026";

const linkClass =
  "rounded-sm font-semibold text-brand-orange-text underline-offset-2 hover:underline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-navy";

export default function AccessibilityPage() {
  return (
    <section className="py-20">
      <Container className="max-w-3xl!">
        <h1 className="font-heading text-[40px] leading-tight md:text-[56px]">הצהרת נגישות</h1>
        <p className="mt-4 text-brand-muted">עדכון אחרון: {LAST_UPDATED}</p>

        <div className="mt-8 flex flex-col gap-6 text-lg leading-relaxed">
          <p>
            אני רואה חשיבות בכך שכל אחד ואחת יוכלו להשתמש באתר amirtrau.co.il,
            כולל אנשים עם מוגבלות. האתר הותאם לפי תקנות שוויון זכויות לאנשים
            עם מוגבלות (התאמות נגישות לשירות), התשע&quot;ג-2013.
          </p>

          <div>
            <h2 className="font-heading text-2xl">1. התקן</h2>
            <p className="mt-3">
              האתר הותאם לדרישות התקן הישראלי ת&quot;י 5568, שמבוסס על הנחיות
              WCAG 2.0 של ארגון W3C, ברמה AA.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl">2. מה נעשה באתר</h2>
            <ul className="mt-3 flex flex-col gap-2 list-disc pr-5">
              <li>אפשר לנווט בכל האתר במקלדת בלבד, וסימון ברור מראה איפה נמצאים.</li>
              <li>בתחילת כל עמוד יש קישור &quot;דלג לתוכן הראשי&quot;, שמופיע בלחיצה על Tab.</li>
              <li>לכל עמוד יש כותרת ראשית אחת, ותתי־כותרות לפי סדר.</li>
              <li>לכל התמונות שמעבירות מידע יש טקסט חלופי. עיטורים מוסתרים מקוראי מסך.</li>
              <li>
                בגלריית העבודות אפשר לפתוח תמונה בהגדלה, לעבור בין תמונות בחיצים
                ולסגור ב-Esc. כשהתמונה פתוחה, הניווט במקלדת נשאר בתוכה.
              </li>
              <li>
                לכל שדה בטופס יצירת הקשר יש תווית, ושדות החובה מסומנים בכוכבית.
                הודעת השגיאה והודעת האישור אחרי שליחה מוקראות אוטומטית.
              </li>
              <li>ניגודיות הצבעים של הטקסט עומדת בדרישות התקן.</li>
              <li>
                אפשר להגדיל את התצוגה עד 200% בלי שהתוכן ייחתך ובלי גלילה לרוחב,
                והאתר מותאם למסכי טלפון.
              </li>
              <li>
                מי שהגדיר במכשיר העדפה לתנועה מופחתת לא יראה את האנימציה היחידה
                באתר.
              </li>
              <li>שפת האתר וכיוון הכתיבה (מימין לשמאל) מוגדרים בקוד.</li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl">3. איך האתר נבדק</h2>
            <p className="mt-3">
              בתאריך {LAST_UPDATED} נבדקו כל עמודי האתר בבדיקות הבאות:
            </p>
            <ul className="mt-3 flex flex-col gap-2 list-disc pr-5">
              <li>בדיקה אוטומטית בכלי axe-core, בדפדפן Chrome, בתצוגת מחשב ובתצוגת טלפון.</li>
              <li>
                בדיקת נגישות אוטומטית בכלי Lighthouse של Google, בדפדפן Chrome,
                בתצוגת מחשב ובתצוגת טלפון.
              </li>
              <li>בדיקה של ניווט במקלדת בכל העמודים.</li>
              <li>בדיקה של הגדלת תצוגה עד 200% והגדלת טקסט.</li>
              <li>
                בדיקה ידנית עם קורא המסך VoiceOver באייפון, בדפדפן Safari. לא
                נמצאו בעיות.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl">4. מגבלות ידועות</h2>
            <ul className="mt-3 flex flex-col gap-2 list-disc pr-5">
              <li>
                הקישורים לאינסטגרם ולפייסבוק מובילים לאתרים חיצוניים. הנגישות
                שלהם באחריות החברות שמפעילות אותם.
              </li>
              <li>
                לא ידוע לנו על חלקים באתר שאינם נגישים. אם נתקלתם בבעיה, נשמח
                שתפנו אלינו.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-2xl">5. הסדרי נגישות פיזיים</h2>
            <p className="mt-3">
              העסק אינו מקבל קהל במשרד. השירות ניתן באופן מקוון או אצל הלקוח.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl">6. אחראי הנגישות ופניות</h2>
            <p className="mt-3">
              נתקלתם בבעיה באתר, או שאתם צריכים את המידע באתר בדרך אחרת? אשמח
              שתכתבו לי ואטפל בזה.
            </p>
            <ul className="mt-3 flex flex-col gap-2 list-disc pr-5">
              <li>אחראי הנגישות: אמיר טראו</li>
              <li>
                טלפון:{" "}
                <a href={contactInfo.phoneHref} dir="ltr" className={linkClass}>
                  055-927-6827
                </a>
              </li>
              <li>
                וואטסאפ:{" "}
                <a
                  href={contactInfo.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className={linkClass}
                >
                  055-927-6827
                </a>
              </li>
              <li>
                אימייל:{" "}
                <a href={`mailto:${contactInfo.email}`} className={linkClass}>
                  {contactInfo.email}
                </a>
              </li>
            </ul>
            <p className="mt-3">
              כדי שאוכל לטפל בפנייה, כדאי לציין באיזה עמוד הייתה הבעיה, מה ניסיתם
              לעשות, ובאיזה מכשיר, דפדפן או טכנולוגיה מסייעת השתמשתם.
            </p>
            <p className="mt-3">
              זמן מענה לפנייה: נחזור אליכם תוך 5 ימי עבודה.
            </p>
          </div>

          <div>
            <h2 className="font-heading text-2xl">7. עדכון ההצהרה</h2>
            <p className="mt-3">ההצהרה עודכנה לאחרונה בתאריך {LAST_UPDATED}.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}
