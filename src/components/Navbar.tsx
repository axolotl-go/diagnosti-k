import { CircleUser, Globe, Menu, X } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 bg-slate-50/80 backdrop-blur-xl border-b border-slate-200/60">
        <nav className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          {/* LOGO */}
          <div className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 uppercase">
            Grupo Diagnosti-k
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden md:flex items-center gap-8">
            <a className="text-sm font-semibold text-cyan-700 border-b-2 border-cyan-700 pb-1 cursor-pointer">
              Patients
            </a>
            <a className="text-sm font-medium text-slate-600 hover:text-cyan-600 transition cursor-pointer">
              Doctors
            </a>
            <a className="text-sm font-medium text-slate-600 hover:text-cyan-600 transition cursor-pointer">
              International
            </a>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              className="p-2 rounded-full hover:bg-slate-200/60 transition"
              aria-label="Language"
            >
              <Globe className="w-5 h-5 text-slate-600" />
            </button>

            <button
              className="p-2 rounded-full hover:bg-slate-200/60 transition"
              aria-label="Account"
            >
              <CircleUser className="w-5 h-5 text-slate-600" />
            </button>

            <button className="hidden sm:inline-flex bg-cyan-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-cyan-700 active:scale-95 transition">
              Login
            </button>

            {/* MOBILE TOGGLE */}
            <button
              onClick={() => setOpen(true)}
              className="md:hidden p-2 rounded-md hover:bg-slate-200/60 transition"
              aria-label="Abrir menú"
            >
              <Menu className="w-6 h-6 text-slate-700" />
            </button>
          </div>
        </nav>
      </header>

      {/* OVERLAY — cierra el menú al hacer clic afuera */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 md:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
        aria-hidden="true"
      />

      {/* MOBILE MENU — siempre montado, animado con translate */}
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-xs bg-white z-50 shadow-xl
          transform transition-transform duration-300 ease-in-out md:hidden
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex justify-between items-center px-4 h-16 border-b">
          <span className="text-xs font-bold uppercase text-cyan-700">
            Grupo Diagnosti-k
          </span>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-md hover:bg-slate-100 transition"
            aria-label="Cerrar menú"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex flex-col gap-2 p-4">
          <a className="py-3 px-3 rounded-md hover:bg-slate-100 cursor-pointer transition">
            Patients
          </a>
          <a className="py-3 px-3 rounded-md hover:bg-slate-100 cursor-pointer transition">
            Doctors
          </a>
          <a className="py-3 px-3 rounded-md hover:bg-slate-100 cursor-pointer transition">
            International
          </a>

          <button className="mt-4 bg-cyan-600 hover:bg-cyan-700 text-white py-3 rounded-md font-semibold transition">
            Agendar cita
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
