import React from "react";

export default function Hero() {
  return (
    <div>
      <div className="flex justify-between my-[50px]">
        <div className="w-[200px]">
          <img
            className="w-100%"
            src="public/madrasha-logo-png_seeklogo-424804.png"
            alt=""
          />
        </div>
        <div>
          <h2 className="text-3xl text-center">مَدْرَسَةُ دارِ القُرْآن</h2>
          <h1 className="text-5xl my-[15px] text-center">
            মাদরাসাতু দারিল কোরআন
          </h1>
          <h2 className="text-3xl text-center">Madrasatu Dawatil Quran</h2>
          <div className="mt-1">
            <strong className="block text-center">Tongi, Gazipur-1712</strong>
            <p className="mt-1">
              EIIN: 109006 | কেন্দ্র কোড :১ ৩ ০ | মাদ্রাসা কোড : ১ ১ ২ ৪ ৬ |
              মোবাইল :০ ১ ৩ ০ ৯ -১ ০ ৯ ০ ০ ৬
            </p>
          </div>
        </div>
        <div>
          <button className="bg-black text-white block px-[30px] py-2.5 rounded-2xl my-[50px] cursor-pointer">
            Online Admission
          </button>
        </div>
      </div>
    </div>
  );
}
