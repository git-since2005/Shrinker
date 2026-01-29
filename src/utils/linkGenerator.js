import { doc, setDoc } from "firebase/firestore";
import { db } from "../../firebase";
import { generateShortCode } from "./codeGenerator"

function normalizeLink(link) {
  // Trim spaces
  link = link.trim();

  // If empty, return null
  if (!link) return null;

  // If already has http/https, return as is
  if (/^https?:\/\//i.test(link)) return link;

  // Localhost or numeric IP detection
  if (/^(localhost|127\.0\.0\.1)/i.test(link)) {
    return `http://${link}`; // local dev links
  }

  // Default for other URLs: assume https
  return `https://${link}`;
}

export async function createShortLink(link, maxRetries = 3) {
    for (let attempt = 0; attempt < maxRetries; attempt++) {
    const code = generateShortCode();
    const ref = doc(db, "links", code);
    const normalized = normalizeLink(link)

    try {
      await setDoc(
        ref,
        {
          link: normalized,
          createdAt: new Date(),
        },
        { merge: false } // IMPORTANT: paired with rules
      );

      return code;
    } catch (err) {
      // Firestore throws "already-exists" via rules, not client SDK
      if (err.code !== "permission-denied") {
        alert(JSON.stringify(err))
        throw err;
      }
    }
  }

  throw new Error("Collision limit reached");
}
