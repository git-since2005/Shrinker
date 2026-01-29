import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../../firebase";

function Redirector() {
  const { code } = useParams();

  useEffect(() => {
    const redirectToLink = async () => {
      if (!code || code === "not-found") return;

      try {
        const ref = doc(db, "links", code);
        const snap = await getDoc(ref);

        if (snap.exists()) {
          const data = snap.data();
          window.location.href = data.link;
        } else {
          window.location.href = "/not-found";
        }
      } catch (err) {
        console.error("Firestore fetch failed:", err);
        window.location.href = "/error";
      }
    };
    redirectToLink();
  }, [code]);
  return (
  <>
    <div className="m-auto">
      {
      code === "not-found" ? <p>Not found</p>:
      <p>Redirecting...</p>
      }
    </div>
  </>
  );
}

export default Redirector;
