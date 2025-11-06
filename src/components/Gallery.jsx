const data = [
  {
    id: 1,
    title: "পুর্ন মাদ্রাসার দৃশ্য",
    image: "https://i.postimg.cc/MHMWcWbg/fulljpg.jpg",
  },
  {
    id: 2,
    title: "মাদ্রাসার প্রধান গেইটের দৃশ্য",
    image: "https://i.postimg.cc/g0jk9qL3/gait.jpg",
  },
  {
    id: 3,
    title: "মাদ্রাসার মসজিদের দৃশ্য",
    image: "https://i.postimg.cc/cL6cr2py/musjid.jpg",
  },
  {
    id: 4,
    title: "হযরত জোবায়ের রহঃ ভবনের দৃশ্য",
    image: "https://i.postimg.cc/5NDh3hwc/j.webp",
  },
  {
    id: 5,
    title: "মাদ্রাসার হাউস",
    image: "https://i.postimg.cc/SR5Xn10N/house.jpg",
  },
  {
    id: 6,
    title: "ভিতরের এক দৃশ্য",
    image: "https://i.postimg.cc/J0WrSwWX/in.avif",
  },
  {
    id: 7,
    title: "শাহ আহমদ শফী রহঃ এর জানাজার দৃশ্য ",
    image: "https://i.postimg.cc/k42szZy9/ahmad.jpg",
  },
  {
    id: 8,
    title: "মাদ্রাসার মাঠের  দৃশ্য",
    image: "https://i.postimg.cc/k5mdnQHG/math.jpg",
  },
  {
    id: 9,
    title: "আছরের নামাজের পর ছাত্রদের দৃশ্য",
    image: "https://i.postimg.cc/W3cKmsVF/student.webp",
  },
  {
    id: 10,
    title: "দেশের প্রতি ভালোবাসা",
    image: "https://i.postimg.cc/j5q6Y1Q2/desh.jpg",
  },
  {
    id: 11,
    title: "মাদ্রাসার বারান্দার দৃশ্য",
    image: "https://i.postimg.cc/fLkC1LNH/belcony.jpg",
  },
  {
    id: 12,
    title: "মহিলা শাখার দৃশ্য",
    image: "https://i.postimg.cc/hP4vn7wG/mh.jpg",
  },
];

function Gallery() {
  return (
    <>
      <div className=" p-4">
        <h2 className="bg-[#0a3d62] text-white p-2.5 inline-block rounded-2 cursor-pointer mt-4">
          ফটো গ্যালারী:
        </h2>
        <div className="picture mt-3 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <div className="grid grid-cols-3 justify-between gap-3 w-full h-auto">
            {data.map((item) => (
              <div className="">
                <img
                  className="w-[400px] rounded-2  h-[250px] object-cover"
                  src={item.image}
                  alt={item.title}
                />
                <p className="bg-[#DBECFD] text-center rounded-2">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export default Gallery;
