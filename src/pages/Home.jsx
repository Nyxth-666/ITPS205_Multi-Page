import HomeBg from "../assets/home_bg.png";

export default function Home() {
  return (
    <div className="fixed inset-0 flex flex-col items-start -z-10">
      <img
        src={HomeBg}
        alt="HomeBg"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      <div className="absolute bottom-60 left-60 max-w-md bg-white/20 backdrop-blur-md rounded-2xl p-8">
        <h1 className="text-8xl font-black text-white tracking-widest uppercase mb-6">
          WALL <span className="text-white">•</span> E
        </h1>
        <p className="text-white text-sm font-semibold leading-relaxed">
          In a future where humans have temporarily abandoned Earth, a
          trash-compacting robot falls in love with a flying droid and helps her
          on her quest to restore hope to mankind.
        </p>
      </div>
    </div>
  );
}
