import SubBg from "../assets/contact_bg.png";

export default function Contact() {
  return (
    <div className="fixed inset-0">
      <img
        src={SubBg}
        alt="bg"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />

      <div className="flex justify-center items-center h-full px-12 pt-20">
        <div className="bg-white/40 backdrop-blur-md rounded-2xl p-10 w-80">
          <h2 className="text-black font-bold text-2xl text-center mb-6">
            Contact
          </h2>

          <div className="flex flex-col gap-4">
            <div>
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">
                Email
              </p>
              <p className="text-black font-medium">walle@buynlarge.com</p>
            </div>

            <div>
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">
                Phone
              </p>
              <p className="text-black font-medium">+1 (800) WALL-E00</p>
            </div>

            <div>
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">
                Location
              </p>
              <p className="text-black font-medium">
                Earth, Sector 7-G
                <br />
                Axiom Headquarters
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-600 font-semibold uppercase mb-1">
                Hours
              </p>
              <p className="text-black font-medium">
                Mon–Fri, 9AM–5PM
                <br />
                (Earth Standard Time)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
