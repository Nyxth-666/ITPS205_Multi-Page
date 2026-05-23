import WallEImg from "../assets/wall-e.png";
import SubBg from "../assets/wall-e_bg.png";

export default function Wall() {
  return (
    <div className="fixed inset-0">
      <img
        src={SubBg}
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      <div className="flex items-center justify-center gap-10 h-full px-12 pt-20">
        <img
          src={WallEImg}
          alt="Wall-E"
          className="h-4/5 object-contain drop-shadow-2xl"
        />

        <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 max-w-sm">
          <p className="text-black font-bold text-lg leading-relaxed">
            WALL-E is the titular character and protagonist of the 2008
            Disney/Pixar animated film of the same name. He is a waste-collector
            drone created by the Buy n Large corporation initially programmed to
            haul the garbage plaguing Earth in the distant future.
          </p>
        </div>
      </div>
    </div>
  );
}
