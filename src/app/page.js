import { getCourses } from "@/lib/api";
import CourseCard from "@/components/CourseCard";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="flex flex-col gap-16 px-4 md:px-8 py-8 w-full max-w-[1400px] mx-auto text-slate-800 bg-white min-h-screen rounded-[2rem]">
      
      {/* Hero Section Container */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 w-full">
        
        {/* Left Column */}
        <div className="col-span-1 lg:col-span-6 flex flex-col gap-6">
          
          {/* Main Dark Green Card */}
          <div className="bg-[#325243] text-white rounded-3xl p-10 md:p-14 flex flex-col justify-center shadow-xl relative overflow-hidden min-h-[480px]">
            <span className="text-emerald-100/80 font-medium text-sm md:text-base tracking-wide mb-4">
              Online Platform
            </span>
            
            <h1 className="text-4xl md:text-6xl font-bold leading-[1.15] mb-6">
              Start Your Learning<br />Journey Today
            </h1>
            
            <p className="text-emerald-50/70 text-base md:text-lg max-w-md leading-relaxed mb-10">
              Join a vibrant community of learners and transform your aspirations into achievements, starting today.
            </p>
            
            <div className="flex items-center gap-4">
              <button className="bg-[#fb8c00] hover:bg-[#e68000] text-white px-8 py-4 rounded-full font-semibold transition-colors duration-300">
                Get Started
              </button>
              <button className="bg-[#fb8c00] hover:bg-[#e68000] text-white w-14 h-14 rounded-full flex items-center justify-center transition-colors duration-300">
                <ArrowUpRight size={24} />
              </button>
            </div>
          </div>
          
          {/* Bottom Stats Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Stats Block 1 */}
            <div className="bg-[#f2f3f1] rounded-3xl p-8 flex items-center justify-between shadow-sm">
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900">20+</p>
                <p className="text-xs text-slate-500 font-medium mt-1">Partners</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900">108k+</p>
                <p className="text-xs text-slate-500 font-medium mt-1">Students</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-900">723+</p>
                <p className="text-xs text-slate-500 font-medium mt-1">Instructor</p>
              </div>
            </div>
            
            {/* Stats Block 2 */}
            <div className="bg-[#f2f3f1] rounded-3xl p-8 flex flex-col justify-center space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-2xl font-bold text-slate-900">4.9</span>
                <div className="flex text-[#fb8c00]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} fill="currentColor" stroke="none" />
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  <img src="https://i.pravatar.cc/100?img=1" alt="Student" className="w-10 h-10 rounded-full border-2 border-[#f2f3f1]" />
                  <img src="https://i.pravatar.cc/100?img=2" alt="Student" className="w-10 h-10 rounded-full border-2 border-[#f2f3f1]" />
                  <img src="https://i.pravatar.cc/100?img=3" alt="Student" className="w-10 h-10 rounded-full border-2 border-[#f2f3f1]" />
                  <img src="https://i.pravatar.cc/100?img=4" alt="Student" className="w-10 h-10 rounded-full border-2 border-[#f2f3f1]" />
                </div>
                <div>
                  <p className="font-bold text-slate-900 leading-none">100k+</p>
                  <p className="text-xs text-slate-500 font-medium mt-1">Student Reviews</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
        
        {/* Right Column (Image Expansion) */}
        <div className="col-span-1 lg:col-span-6 min-h-[500px]">
          <div className="bg-[#f2f3f1] dark:bg-gray-900 rounded-[3rem] w-full h-full flex items-end justify-center relative overflow-hidden shadow-inner group">
            
            {/* Soft Gradient Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent pointer-events-none"></div>
            
            {/* Abstract Shapes for Depth */}
            <div className="absolute top-10 right-10 w-32 h-32 bg-[#fb8c00]/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-40 left-10 w-40 h-40 bg-[#325243]/10 rounded-full blur-3xl"></div>
            
            {/* The Student Image - High Precision Setting */}
            <img 
              src="/hero-student.png" 
              alt="Professional pointing student" 
              className="relative z-10 w-full max-w-[550px] object-contain object-bottom h-auto scale-110 translate-y-4 group-hover:scale-[1.12] transition-transform duration-700 pointer-events-none drop-shadow-[-20px_20px_50px_rgba(0,0,0,0.15)]"
            />

            {/* Float Badge 1 */}
            <div className="absolute left-10 top-20 bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl z-20 flex items-center gap-3 animate-bounce">
               <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white">
                 <Star size={14} fill="white" />
               </div>
               <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Top Rated</p>
                  <p className="text-sm font-bold text-gray-800">4.9/5 Rating</p>
               </div>
            </div>

            {/* Float Badge 2 */}
            <div className="absolute right-10 bottom-32 bg-white/80 backdrop-blur-md px-4 py-3 rounded-2xl shadow-xl z-20 flex items-center gap-3 delay-700">
               <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white">
                 <ArrowUpRight size={14} />
               </div>
               <div>
                  <p className="text-[10px] font-black text-gray-400 uppercase leading-none">Enrollment</p>
                  <p className="text-sm font-bold text-gray-800">100k+ Active</p>
               </div>
            </div>
          </div>
        </div>
        
      </section>

      {/* Trusted Company Section */}
      <section className="flex flex-col items-center justify-center my-10 w-full mb-16">
        <h2 className="text-3xl md:text-4xl font-extrabold text-slate-800 mb-12">Trusted Company</h2>
        
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-16 opacity-70 w-full max-w-5xl mx-auto px-4">
          <div className="text-2xl font-bold tracking-tighter text-blue-500 flex items-center gap-1">
            <span className="text-red-500">G</span><span className="text-yellow-500">o</span><span className="text-blue-500">o</span><span className="text-green-500">g</span><span className="text-red-500">l</span><span className="text-yellow-500">e</span>
          </div>
          <div className="text-3xl font-black text-blue-400">zoom</div>
          <div className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <span className="flex gap-[2px] items-center text-[#4A154B]"><div className="w-3 h-3 bg-red-400 rounded-sm"></div><div className="w-3 h-3 bg-blue-400 rounded-full"></div> slack</span>
          </div>
          <div className="text-2xl font-extrabold text-blue-600 tracking-wider">coursera</div>
          <div className="text-2xl font-bold text-blue-700">facebook</div>
          <div className="text-2xl font-bold text-purple-600 flex items-center gap-1">
            <span className="text-pink-500 italic">u</span> Udemy
          </div>
          <div className="text-2xl font-bold text-blue-600 flex items-center gap-2">
             <div className="grid grid-cols-2 gap-[2px] rotate-45 transform w-5 h-5"><div className="bg-blue-600 w-full h-full"></div><div className="bg-blue-600 w-full h-full"></div><div className="bg-blue-600 w-full h-full"></div><div className="bg-blue-600 w-full h-full"></div></div>
             Dropbox
          </div>
        </div>
      </section>

    </div>
  );
}