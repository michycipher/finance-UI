import { Twitter, Instagram, Linkedin, Menu } from "lucide-react";


function App() {
  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white flex items-center justify-center relative overflow-hidden px-6">

      {/* Right Blob */}
        <img src="/right-blob.png" alt=""  className="absolute top-0 right-0 w-56 md:w-72 opacity-90 z-10"/>

      {/* inner Container div */}
      <div className="relative bg-[#1a1a1a] w-full max-w-5xl rounded-2xl p-10 flex flex-col md:flex-row items-center justify-between shadow-xl relative">

        {/* Navbar */}
        <nav className="w-full max-w-4xl flex items-center justify-between px-30 py-10 md:px-0 absolute top-0 left-1/2 -translate-x-1/2">
          {/* Left Icons */}
          <div className="flex items-center gap-4">
            <Twitter size={16} className="text-green-400 hover:text-green-300 cursor-pointer" />
            <Instagram size={16} className="text-green-400 hover:text-green-300 cursor-pointer" />
            <Linkedin size={16} className="text-green-400 hover:text-green-300 cursor-pointer" />
          </div>

          {/* Center Logo */}
          <div className="flex items-center gap-2">
            <img src="/logo1.png" alt="" />
            <span className="text-lg font-semibold tracking-wide">Finance</span>
          </div>

          {/* Right Menu Icon */}
          <Menu size={22} className="text-green-400 hover:text-green-300 cursor-pointer" />
        </nav>

        {/* Left Section */}
        <div className="max-w-md space-y-6">

          <h1 className="text-4xl font-bold">Mutual Investment</h1>
          <p className="text-gray-400 leading-relaxed">
            At Finance we care about your future. We help you invest the way you want.
            So you can relax, have fun and let your fund grow.
          </p>

          <button className="bg-green-500 hover:bg-green-600 text-white font-medium px-6 py-3 rounded-full transition duration-300">
            Learn more
          </button>

 {/* Left Blob */}
        <img
          src="/big-left.png"
          alt="left blob"
          className="absolute bottom-0 left-0 w-56 md:w-72 opacity-10 z-10"
        />

        </div>

        {/* Right Illustration */}
        <div className="mt-10 md:mt-0 flex justify-center md:justify-end w-full md:w-auto relative">
          <div className="">
            <img
              src="/revenue-bro.png"
              alt="Investment Illustration"
              className=""
            />
          </div>
        </div>

        {/* Left Blob */}
        <img
          src="/left-blob.png"
          alt="left blob"
          className="absolute bottom-0 left-0 w-56 md:w-72 opacity-90 z-10"
        />
      </div>

    </div>
  );
}

export default App;
