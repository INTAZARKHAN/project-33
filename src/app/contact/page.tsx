"use client";

import { useState } from "react";

export default function Contact() {
  const [email, setEmail] = useState("");

  return (
    <section>
      <h2 className="text-xl font-semibold">★ Contact Us</h2>
      <p className="mt-3 text-gray-700">
        → Email: <span className="font-medium">abbasnafees682@gmail.com</span>
      </p>
      <p className="text-gray-700">
        → Phone: <span className="font-medium">+92 345 5620621</span>
      </p>

      {/* Email Input */}
      <div className="mt-6">
        <label className="block text-sm font-medium text-gray-700">
          Drop your Email to connect
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email..."
          className="mt-2 w-full px-4 py-2 border rounded-md shadow-sm focus:ring focus:ring-blue-300"
        />
        <button className="mt-3 px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700">
          Submit
        </button>
      </div>
    </section>
  );
}
