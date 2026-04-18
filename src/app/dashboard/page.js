import { coursesData } from "@/data/dummydata";
import CourseCard from "@/components/CourseCard";
import { BookOpen, Trophy, Clock, Target } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full flex flex-col gap-12 py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-2">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#325243] tracking-tight">Welcome back, Student!</h1>
          <p className="text-slate-500 mt-2 text-lg">Here is an overview of your learning progress.</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="bg-[#325243]/10 p-4 rounded-2xl text-[#325243]"><BookOpen size={28} strokeWidth={2} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Enrolled</p>
            <p className="text-3xl font-black text-slate-800 tracking-tight">4 <span className="text-lg font-bold text-slate-500">Courses</span></p>
          </div>
        </div>
        <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="bg-emerald-100/60 p-4 rounded-2xl text-emerald-600"><Trophy size={28} strokeWidth={2} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Completed</p>
            <p className="text-3xl font-black text-slate-800 tracking-tight">2 <span className="text-lg font-bold text-slate-500">Courses</span></p>
          </div>
        </div>
        <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="bg-[#fb8c00]/15 p-4 rounded-2xl text-[#fb8c00]"><Clock size={28} strokeWidth={2} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Learning Time</p>
            <p className="text-3xl font-black text-slate-800 tracking-tight">48h <span className="text-lg font-bold text-slate-500">12m</span></p>
          </div>
        </div>
        <div className="bg-white p-7 rounded-[2rem] shadow-sm border border-slate-100 flex items-center gap-5 hover:shadow-md transition-shadow">
          <div className="bg-blue-100/60 p-4 rounded-2xl text-blue-600"><Target size={28} strokeWidth={2} /></div>
          <div>
            <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">Goal Streak</p>
            <p className="text-3xl font-black text-slate-800 tracking-tight">14 <span className="text-lg font-bold text-slate-500">Days</span></p>
          </div>
        </div>
      </div>

      {/* In Progress */}
      <section className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-100 shadow-sm">
        <h2 className="text-2xl font-extrabold mb-8 text-[#325243] tracking-tight">Resume Learning</h2>
        
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 bg-[#f2f3f1]/50 border border-slate-100 rounded-[2rem] p-6 md:p-8">
          <div className="w-full md:w-1/3 relative h-[250px] md:h-auto rounded-3xl overflow-hidden shrink-0 shadow-sm border border-black/5">
            <img src={coursesData[0].thumbnail} className="object-cover w-full h-full transform hover:scale-105 transition-transform duration-500" alt="Course" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent"></div>
            <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md px-4 py-3 rounded-xl text-sm font-bold flex items-center gap-3 shadow-lg border border-white/20">
              <span className="w-3 h-3 rounded-full bg-[#fb8c00]"></span>
              <span className="text-slate-800 truncate">Up Next: Chapter 3 - CSS Layouts</span>
            </div>
          </div>
          
          <div className="flex-grow flex flex-col justify-center py-2">
            <div className="text-sm font-black text-[#fb8c00] mb-3 tracking-widest uppercase bg-[#fb8c00]/10 w-max px-3 py-1 rounded-full">Development</div>
            <h3 className="text-3xl font-bold text-slate-900 mb-4 leading-tight">{coursesData[0].title}</h3>
            <p className="text-slate-500 mb-8 max-w-2xl text-lg leading-relaxed">{coursesData[0].description}</p>
            
            <div className="w-full space-y-3 mb-10 max-w-xl">
              <div className="flex justify-between text-sm font-bold text-slate-700">
                <span>Overall Progress</span>
                <span className="text-[#325243]">45%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
                <div className="bg-[#fb8c00] h-full rounded-full transition-all duration-1000 ease-in-out relative" style={{ width: '45%' }}>
                   <div className="absolute inset-0 bg-white/20 w-full h-full"></div>
                </div>
              </div>
            </div>
            
            <button className="bg-[#fb8c00] hover:bg-[#e68000] text-white px-10 py-4 rounded-full font-bold text-lg w-max transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5 border border-transparent">
              Continue Course
            </button>
          </div>
        </div>
      </section>

      {/* Other Enrolled Courses */}
      <section className="mb-10">
        <h2 className="text-2xl font-extrabold mb-8 text-[#325243] tracking-tight">Saved & Enrolled Courses</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <CourseCard course={coursesData[1]} />
          <CourseCard course={coursesData[3]} />
          <CourseCard course={coursesData[4]} />
        </div>
      </section>
    </div>
  );
}