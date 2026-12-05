export const navLinks = [
  { href: "/#services", label: "שירותים" },
  { href: "/#why", label: "למה אני" },
  { href: "/#work", label: "דוגמאות עבודה" },
  { href: "/#process", label: "איך זה עובד" },
  { href: "/#contact", label: "בואו נדבר" },
];

// The last link is the call to action and gets the orange underline.
export const ctaHref = "/#contact";

// The work link is shown only when public/images/work has images.
export function visibleNavLinks(showWork: boolean) {
  return showWork ? navLinks : navLinks.filter((link) => link.href !== "/#work");
}

export const contactInfo = {
  phone: "055-9276827",
  phoneHref: "tel:0559276827",
  whatsappHref: "https://wa.me/972559276827",
  email: "amirtrau100@gmail.com",
  facebook: "https://www.facebook.com/amirtraudigital100/",
  instagram: "https://www.instagram.com/amirtrau/",
};

export const highClipInstagram = "https://www.instagram.com/highclip.sports";

// Hero buttons dispatch this event so the contact form can preselect "מי אתם?".
export type Audience = "pro" | "club";
export const AUDIENCE_EVENT = "audience:select";
