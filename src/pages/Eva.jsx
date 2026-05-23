import EvaImg from "../assets/eva.png";
import SubBg from "../assets/eva_bg.png";

export default function Eva() {
  return (
    <div className="fixed inset-0">
      <img
        src={SubBg}
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      <div className="flex items-center justify-center gap-10 h-full px-12 pt-20">
        <div className="bg-white/40 backdrop-blur-md rounded-2xl p-8 max-w-sm">
          <p className="text-black font-bold text-lg leading-relaxed">
            EVE (Extraterrestrial Vegetation Evaluator) is one of the main
            characters in WALL•E. She is an advanced probe droid. Numbered "01"
            by AUTO from the Axiom, EVE is one of several robots who are sent to
            Earth on a scanning mission.
          </p>
        </div>

        <img
          src={EvaImg}
          alt="Eva"
          className="h-3/4 object-contain drop-shadow-2xl"
        />
      </div>
    </div>
  );
}
