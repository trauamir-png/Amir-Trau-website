export type Service = {
  title: string;
  description: string;
};

export type ServiceTrack = {
  id: "pros" | "clubs";
  title: string;
  subtitle: string;
  services: Service[];
};

export const serviceTracks: ServiceTrack[] = [
  {
    id: "pros",
    title: "לאנשי מקצוע בספורט",
    subtitle: "מאמנים, אנליסטים, מאמנים מנטליים, מאמני כושר וכל מי שעובד בעולם הספורט",
    services: [
      {
        title: "ניהול רשתות חברתיות ותוכן",
        description: "תכנון, כתיבה ופרסום שוטף באינסטגרם, בפייסבוק ובטיקטוק.",
      },
      {
        title: "מיתוג אישי",
        description: "לוגו, צבעים ושפה עיצובית שמבדלים אתכם.",
      },
      {
        title: "רילס ותוכן וידאו",
        description: "רעיונות, צילום ועריכה לסרטונים קצרים.",
      },
      {
        title: "אתר או דף נחיתה",
        description: "אתר מהיר ומותאם לנייד, שמוביל לפנייה.",
      },
      {
        title: "קמפיינים ממומנים",
        description: "פרסום ממוקד שמביא לקוחות חדשים.",
      },
    ],
  },
  {
    id: "clubs",
    title: "למועדונים ולקבוצות",
    subtitle: "מנוער ועד בוגרים",
    services: [
      {
        title: "ערכת גרפיקה מלאה לעונה",
        description: "יום משחק, הרכבים, סגל, מחצית, סיום, תוצאות וכרטיסי שחקן.",
      },
      {
        title: "ניהול עמודי המועדון",
        description: "תוכן שוטף שמחבר בין המועדון לשחקנים, להורים ולאוהדים.",
      },
      {
        title: "מיתוג מועדון",
        description: "סמל, צבעים ותבניות אחידות לכל הפלטפורמות.",
      },
      {
        title: "אתר מועדון",
        description: "מידע על הקבוצות, לוח משחקים ודרכי הרשמה במקום אחד.",
      },
    ],
  },
];

export const valuePoints = [
  "נוכחות דיגיטלית מקצועית כמו העבודה שלכם במגרש",
  "קשר ישיר איתי, בלי מתווכים ובלי מוקד",
  "הכול מותאם לזהות שלכם: צבעים, סגנון ושפה",
];

export const processSteps = [
  { title: "שיחת היכרות", description: "מכירים ומבינים מה אתם צריכים ומה המטרות." },
  { title: "אפיון", description: "מגדירים זהות, סגנון ותוכנית עבודה." },
  { title: "עבודה שוטפת", description: "תוכן, עיצוב ופרסום לפי מה שסיכמנו." },
  { title: "ליווי וזמינות", description: "אני זמין ישירות, ומשפרים יחד לאורך הדרך." },
];
