import React, { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-[#0E3F55] mt-3">
      {/* মোবাইলের জন্য মেনু বাটন */}
      <div className="flex justify-between items-center px-4 py-3 md:hidden">
        <h2 className="text-white text-xl font-bold">মাদ্রাসা</h2>
        <button onClick={() => setOpen(!open)} className="text-white">
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* মেনু আইটেম */}
      <div className={`${open ? "block" : "hidden"} md:block`}>
        <ul className="flex flex-col md:flex-row md:ml-[15px]">
          <li>
            <a
              href="#"
              className="bg-amber-300 px-7 py-3 block rounded-[10px] text-center"
            >
              হোম
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              পরিচিতি
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              একাডেমী
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              ভর্তি
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              আবাসন
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              প্রকাশনা
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              লাইব্রেরী
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              শাখা প্রতিষ্ঠান
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              মিডিয়া
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              যোগাযোগ
            </a>
          </li>
          <li>
            <a
              href="#"
              className="px-7 py-3 block rounded-[10px] text-white hover:bg-amber-300 text-center"
            >
              লগইন
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
