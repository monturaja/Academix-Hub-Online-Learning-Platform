import { Users, Star, BookOpen, UserCircle } from "lucide-react";
import { instructorsData } from "@/data/dummydata";

export default function Instructors() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full flex flex-col gap-10 py-8">
      {/* Header */}
      <section className="bg-[#325243] text-white rounded-[2.5rem] p-10 md:p-16 text-center relative overflow-hidden shadow-xl min-h-[300px] flex flex-col justify-center">
        <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: "repeating-linear-gradient(45deg, #fff 0, #fff 2px, transparent 2px, transparent 15px)" }}></div>
        <div className="relative z-10 flex flex-col items-center">
          <div className="bg-[#fb8c00]/20 text-[#fb8c00] p-5 rounded-3xl mb-6 backdrop-blur-sm inline-block">
            <Users size={36} strokeWidth={2} />
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
            Meet Our Instructors
          </h1>
          <p className="text-emerald-50/80 text-lg md:text-xl max-w-2xl leading-relaxed">
            Learn from industry experts passionate about sharing their knowledge and helping you achieve your goals.
          </p>
        </div>
      </section>

      {/* Grid */}
      <section className="mb-16 mt-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {instructorsData.map((instructor) => (
            <div key={instructor.id} className="bg-white rounded-[2rem] shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-400 p-6 flex flex-col group">
              <div className="flex justify-center mb-6 pt-4">
                <img 
                  src={instructor.image} 
                  alt={instructor.name} 
                  className="w-32 h-32 rounded-full object-cover border-4 border-[#f2f3f1] shadow-sm group-hover:border-[#fb8c00] transition-colors duration-300"
                />
              </div>
              <h3 className="font-extrabold text-xl text-slate-900 text-center mb-1 group-hover:text-[#325243] transition-colors">{instructor.name}</h3>
              <p className="text-sm font-bold text-[#fb8c00] text-center mb-4">{instructor.role}</p>
              
              <p className="text-sm text-slate-500 text-center mb-6 font-medium leading-relaxed flex-grow">
                {instructor.about}
              </p>
              
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 px-2 mt-auto">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <Star size={14} className="text-[#fb8c00] fill-[#fb8c00]" />
                  <span>{instructor.rating} Rating</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700">
                  <BookOpen size={14} className="text-[#325243]" />
                  <span>{instructor.courses} Courses</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Box */}
      <section className="bg-[#f2f3f1] rounded-[2rem] p-10 border border-slate-100 w-full flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
        <div className="flex items-start gap-6">
          <div className="bg-[#325243]/10 text-[#325243] p-4 rounded-2xl hidden sm:block">
            <UserCircle size={32} strokeWidth={2} />
          </div>
          <div>
            <h3 className="font-extrabold text-2xl text-slate-800 mb-2">Are you an expert in your field?</h3>
            <p className="text-slate-500 font-medium text-lg">We're always looking for passionate people to join our faculty.</p>
          </div>
        </div>
        <button className="bg-[#325243] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#233a2f] transition-all shadow-md whitespace-nowrap">
          Apply to Teach
        </button>
      </section>
    </div>
  );
}