export const BAND_PHONE = "94773709076";
export const SOUNDGEAR_PHONE = "94706642049";

export function createWhatsAppUrl(phone, message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  brandName: "Memory SL",
  domain: "https://www.memorysl.com",
  navLinks: [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Members", href: "#members" },
    { name: "Events", href: "#events" },
    { name: "Packages", href: "#wedding-packages" },
    { name: "Projects", href: "#projects" },
    { name: "Soundgear", href: "#soundgear" },
    { name: "Contact", href: "#contact" },
  ],
  band: {
    phoneDisplay: "+94 77 370 9076",
    whatsapp: `https://wa.me/${BAND_PHONE}`,
    bookWhatsapp: createWhatsAppUrl(
      BAND_PHONE,
      "Hi Memory SL, I'd like to inquire about booking the band for an upcoming event."
    ),
    weddingWhatsapp: createWhatsAppUrl(
      BAND_PHONE,
      "Hi Memory SL, I'd like to check availability and wedding packages for our wedding."
    ),
    youtube: "https://www.youtube.com/@MemorySL",
    facebook: "https://www.facebook.com/profile.php?id=100086293732608",
    instagram: "https://www.instagram.com/memory.sl",
    tiktok: "https://www.tiktok.com/@memoryslmusic",
  },
  soundgear: {
    phoneDisplay: "+94 70 664 2049",
    whatsapp: `https://wa.me/${SOUNDGEAR_PHONE}`,
    bookWhatsapp: createWhatsAppUrl(
      SOUNDGEAR_PHONE,
      "Hi Memory Soundgear, I'd like to inquire about sound and stage lighting rental for an event."
    ),
    facebook: "https://www.facebook.com/share/17KXnSHYg8/",
    instagram: "https://www.instagram.com/memorysoundgear",
  },
  resources: {
    weddingPackagesPdf:
      "https://drive.google.com/file/d/1o2BybiuS0pPqR9KJDwGscPo98Hy9noOm/view?usp=drive_link",
    mediaKitFolder:
      "https://drive.google.com/drive/folders/1zNLYVuxrW-a1Rb_CICq1DZUgPOHkNCyp?usp=sharing",
    memoryOnStreetPlaylistId: "PLGgsGb_Vk31g78mNqoQqgto-ompf3rnpJ",
    memoryOnStreetPlaylistUrl:
      "https://www.youtube.com/playlist?list=PLGgsGb_Vk31g78mNqoQqgto-ompf3rnpJ",
  },
};
