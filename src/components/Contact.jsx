import React from "react";

export default function Contact() {
  return (
    <section className="p-10 bg-[#DBECFD]">
      <h3 className="text-3xl font-bold mb-4">আমাদের সাথে যোগাযোগ করুন</h3>
      <form className="max-w-md mx-auto flex flex-col gap-4">
        <input
          className="p-2 border rounded"
          type="text"
          placeholder="আপনার নাম"
        />
        <input
          className="p-2 border rounded"
          type="email"
          placeholder="আপনার ইমেইল"
        />
        <textarea
          className="p-2 border rounded"
          placeholder="আপনার বার্তা"
        ></textarea>
        <button className="bg-green-900 text-white p-2 rounded">
          বার্তা পাঠান
        </button>
      </form>
    </section>
  );
}
