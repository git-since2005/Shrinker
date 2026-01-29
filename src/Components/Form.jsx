import React, { useState } from "react";
import { IoLockClosed } from "react-icons/io5";
import { createShortLink } from "../utils/linkGenerator"

function Form() {

  const [link, setLink] = useState("");
  const [encoded, setEncoded] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!link || loading) return;

    setLoading(true);

    try {
      const code = await createShortLink(link);
      setEncoded(`${window.location.origin}/${code}`);
    } catch (e) {
      alert("Failed to generate link. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(encoded);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };
  const pct =
  link
    ? Math.round((link.length / 6) * 100)
    : 0;
  return (
    <form
      className="p-1 m-auto max-w-md gap-14 flex flex-col"
      onSubmit={handleSubmit}
    >
      {
        encoded.length === 0 ? link && pct > 49 && <p className="text-gray-500 m-auto text-2xl">It's {Math.round(pct)}% large!</p>
        : <p className="m-auto text-2xl text-gray-500">Now it's shortened!</p>
      }
      {!encoded ? (
        <input
          type="text"
          className="outline-none m-auto ring-1 ring-gray-300 shadow-xl shadow-yellow-500/50 border-0 rounded h-10 p-3 resize-none"
          value={link}
          onChange={(e) => setLink(e.target.value)}
          placeholder="Long links are here..."
          autoFocus
        />
      ) : (
        <div
          className="outline-none ring-1 ring-gray-500 p-2 rounded shadow-xl shadow-green-500/50 "
          onClick={copyToClipboard}
        >
          {" "}
          {encoded}
        </div>
      )}
      {encoded.length === 0 ? (
        <input
          type="submit"
          value="Make it small"
          className="border-2 hover:border-black hover:rounded-xl hover:bg-white hover:text-black focus:border-black focus:rounded-xl focus:bg-white focus:text-black cursor-pointer transition border-white p-2 rounded"
        />
      ) : (
        <button
          className="ring ring-gray-300 rounded w-fit m-auto p-2 hover:border-black hover:rounded-xl hover:bg-white hover:text-black focus:border-black focus:rounded-xl focus:bg-white focus:text-black cursor-pointer transition "
          onClick={copyToClipboard}
        >
          Copy link
        </button>
      )}
    </form>
  );
}

export default Form;
