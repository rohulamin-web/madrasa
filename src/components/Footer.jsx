import React from "react";

export default function Footer() {
  return (
    <>
      <div className="bg-[#0F3F55] mt-[30px]">
        <div className="grid grid-cols-4 justify-between flex-wrap">
          {/* Logo & Address Section */}
          <div className=" p-[15px] m-2.5">
            <div className="w-[100px] mb-2.5">
              <img src="/madrasha-logo-png_seeklogo-424804.png" alt="imag" />
            </div>
            <div className="text-white">
              <p className="mb-1.5">মাদরাসাতু দারিল কোরআন ঢাকা ১২২০</p>
              <p>
                <i className="fa-solid fa-phone text-green-500 mr-[5px]"></i>
                ৭৫০০২১১২
              </p>
              <p>
                <i className="fa-solid fa-phone-volume text-green-500 mr-[5px]"></i>
                +৮৮০১৬২৯১৩১১৪২৬
              </p>
              <p>
                <i className="fa-solid fa-envelope text-green-500 mr-[5px]"></i>
                rohulamin@gmail.com
              </p>
              <p>
                <i className="fa-solid fa-earth-americas text-green-500 mr-[5px]"></i>
                https://alihossain021/
              </p>
            </div>
          </div>

          {/* Madrasa Features */}
          <div className=" text-center pt-5 m-2.5 text-white">
            <div className="leading-5">
              <h4 className="border-b-2 border-b-white">জামিয়ার গুনাগুন</h4>
              <p className="text-[14px] text-left mt-2.5">
                কুরআন শিক্ষা – শিশুদেরকে কুরআন সঠিকভাবে তিলাওয়াত, হিফজ ও
                তাজবীদসহ শিক্ষা দেয়। দ্বীনি শিক্ষা – আকিদা, ফিকহ, হাদীস ও
                সীরাহসহ প্রাথমিক দ্বীনি জ্ঞান প্রদান করা হয়। নৈতিকতা গঠন –
                শিক্ষার্থীদেরকে ইসলামী আদর্শে চরিত্রবান, সৎ ও আদর্শ নাগরিক
                হিসেবে গড়ে তোলা হয়। আত্মিক পরিবেশ – নামাজ, দোয়া, যিকির ও
                ইসলামী অনুশাসন পালনের মাধ্যমে ঈমান ও আমল শক্তিশালী করা হয়।
              </p>
            </div>
          </div>

          {/* Teachers */}
          <div className=" text-center pt-4 m-2.5 text-white">
            <h4 className="border-b-2 border-white">
              জামিয়ার শিক্ষকদের তালিকা
            </h4>
            {[1, 2, 3, 4].map((_, i) => (
              <p key={i} className="mb-1 mr-2">
                মোহাম্মদঃ রুহুল আমিন{" "}
                <span className="text-[10px] ml-2">নরসিংদী</span>
              </p>
            ))}
          </div>

          {/* Students */}
          <div className="text-center pt-4 m-2.5 text-white">
            <h4 className="border-b-2 border-white">জামিয়ার ছাত্রদের তালিকা</h4>
            {[1, 2, 3, 4, 5, 6].map((_, i) => (
              <p key={i} className="mb-1 mr-2">
                মোহাম্মদঃ রাকিবুল ইসলাম{" "}
                <span className="text-[10px] ml-2">নরসিংদী</span>
              </p>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
