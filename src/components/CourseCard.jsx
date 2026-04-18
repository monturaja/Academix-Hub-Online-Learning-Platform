import Link from "next/link";
import { Star, Clock, Users, PlayCircle, Plus } from "lucide-react";

export default function CourseCard({ course }) {
  return (
    <Link href={`/courses/${course.id}`} className="group h-full flex">
      <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 dark:border-gray-800 overflow-hidden hover:shadow-[0_20px_50px_rgba(8,112,184,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:-translate-y-2 transition-all duration-500 w-full flex flex-col relative">
        
        {/* Image Container */}
        <div className="relative overflow-hidden h-[240px] w-full p-3 pb-0">
          <img 
            src={course.image} 
            alt={course.title}
            className="h-full w-full object-cover rounded-[2rem] group-hover:scale-110 transition-transform duration-1000 ease-out" 
          />
          
          {/* Glassmorphic Overlays */}
          <div className="absolute top-6 left-6 flex items-center gap-1.5 bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-full text-[10px] font-black text-white uppercase tracking-wider shadow-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse"></span> {course.category}
          </div>

          <div className="absolute bottom-4 right-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-3 py-1.5 rounded-2xl text-xs font-black text-slate-800 dark:text-white flex items-center gap-1.5 shadow-xl">
            <Star size={14} className="text-orange-500 fill-orange-500" /> {course.rating}
          </div>

          {/* Quick Action Float */}
          <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
            <div className="bg-white text-indigo-600 p-4 rounded-full shadow-2xl scale-50 group-hover:scale-100 transition-transform duration-500">
              <PlayCircle size={32} fill="currentColor" className="text-white mix-blend-difference" />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-7 pt-5 flex flex-col flex-grow">
          <h3 className="font-extrabold text-xl text-gray-900 leading-[1.3] line-clamp-2 mb-3 group-hover:text-indigo-600 transition-colors">
            {course.title}
          </h3>

          <div className="flex items-center gap-3 mb-3 text-[11px] font-bold text-gray-400">
             <span className="flex items-center gap-1.5"><Users size={14}/> {course.students} students</span>
             <span className="flex items-center gap-1.5 text-orange-500 font-black"><Star size={14} fill="currentColor" /> {course.rating}</span>
          </div>
          
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 h-10">
            {course.description}
          </p>

          <p className="text-xs font-semibold text-gray-400 dark:text-gray-500 mb-6 flex items-center gap-2">
            <span className="w-5 h-5 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-[8px] font-bold">BY</span>
            {course.instructor}
          </p>
          
          <div className="flex items-center justify-between mt-auto pt-6 border-t border-gray-50 dark:border-gray-800">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-gray-400 font-black mb-0.5">Price</span>
              <p className="font-black text-2xl bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-indigo-600 dark:from-white dark:to-indigo-400">
                {course.price}
              </p>
            </div>
            
            <button className="bg-gray-50 dark:bg-gray-800 group-hover:bg-indigo-600 text-gray-400 group-hover:text-white p-3 rounded-2xl transition-all duration-300">
              <Plus size={20} />
            </button>
          </div>
        </div>
      </div>
    </Link>
  );
}