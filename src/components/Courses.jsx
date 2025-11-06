import React from "react";

export default function Courses() {
  const courses = ["কুরআন তেলাওয়াত,", "হাদিস অধ্যয়ন", "ফিকহ", "আরবি ভাষা"];
  return (
    <section className="p-10 bg-gray-300">
      <h3 className="text-3xl font-bold mb-4">আমাদের কোর্সসমূহ</h3>
      <ul className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
        {courses.map((course, i) => (
          <li key={i} className="bg-white p-4 shadow rounded">
            {course}
          </li>
        ))}
      </ul>
    </section>
  );
}
