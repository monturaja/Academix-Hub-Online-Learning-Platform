import { getCourses } from "@/lib/api";
import CourseCard from "@/components/CourseCard";
import { Search, Filter, Sparkles } from "lucide-react";

export default async function Courses() {
  const courses = await getCourses();

  return (
    <div className="w-full flex flex-col gap-16 py-10 bg-[#f9fafb] dark:bg-gray-950 min-h-screen">
      
      {/* Premium Hero Section */}
      <section className="relative w-full max-w-[1400px] mx-auto px-4 md:px-8">
        <div className="relative overflow-hidden bg-slate-900 rounded-[3rem] p-12 md:p-20 shadow-2xl">
          
          {/* Abstract background elements */}
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-br from-indigo-500/30 to-purple-600/30 rounded-full blur-[100px] -mr-40 -mt-40"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-orange-500/20 to-pink-600/20 rounded-full blur-[100px] -ml-40 -mb-40"></div>
          
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl mx-auto">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-xs font-bold text-indigo-300 mb-6 border border-white/10 uppercase tracking-widest">
              <Sparkles size={14} /> Unlimited Learning Potential
            </div>
            
            <h1 className="text-4xl md:text-7xl font-black text-white mb-6 leading-[1.1] tracking-tight">
              Master New Skills <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
                Without Limits.
              </span>
            </h1>
            
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10">
              Access over 2,500+ premium courses led by industry experts. Join 40,000+ students and start your journey today.
            </p>

            {/* Premium Search Bar */}
            <div className="w-full max-w-2xl group flex items-center bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-xl transition-all focus-within:ring-4 focus-within:ring-indigo-500/20 focus-within:border-indigo-500/50">
              <div className="flex-grow relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-white transition-colors" size={20} />
                <input 
                  type="text" 
                  placeholder="What do you want to learn?" 
                  className="w-full bg-transparent border-none text-white pl-12 pr-4 py-4 focus:outline-none placeholder:text-gray-500 font-medium"
                />
              </div>
              <button className="hidden md:block bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg transition-all active:scale-95">
                Search Catalog
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <main className="max-w-[1400px] mx-auto px-4 md:px-8 w-full flex flex-col gap-12">
        
        {/* Filters & Controls */}
        <section className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-4 border-b border-gray-200 dark:border-gray-800 pb-2 w-full md:w-auto">
            <h2 className="text-2xl font-black text-slate-800 dark:text-white whitespace-nowrap">
              All Courses <span className="text-gray-400 font-medium text-lg ml-2">({courses.length})</span>
            </h2>
          </div>

          <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-4 md:pb-0 scroll-smooth no-scrollbar">
            {['All', 'Development', 'Design', 'Business', 'AI', 'Security'].map((cat) => (
              <button 
                key={cat}
                className={`px-6 py-3 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${
                  cat === 'All' 
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 shadow-xl' 
                  : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 border border-gray-100 dark:border-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
            <button className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 rounded-xl border border-gray-100 dark:border-gray-800 font-bold text-sm">
              <Filter size={18} /> More Filters
            </button>
          </div>
        </section>

        {/* Courses Grid */}
        <section className="mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 md:gap-10">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      </main>

    </div>
  );
}