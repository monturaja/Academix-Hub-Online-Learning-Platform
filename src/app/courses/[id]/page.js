import { getCourseById } from "@/lib/api";
import { Clock, BookOpen, Star, PlayCircle, CheckCircle2, MonitorPlay, Infinity as InfinityIcon, Award, ChevronRight, Users, Globe, ShieldCheck } from "lucide-react";
import Link from "next/link";

export default async function CourseDetail({ params }) {
  // Await params for Next.js 16 compatibility
  const { id } = await params;
  const course = await getCourseById(id);

  if (!course) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
        <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-6">
           <PlayCircle size={40} className="text-gray-400" />
        </div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Course Not Found</h2>
        <p className="text-gray-500 max-w-md mb-8">The course you are looking for might have been moved or the ID is incorrect.</p>
        <Link href="/courses" className="bg-indigo-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-indigo-500 transition-all shadow-lg">
          Back to Catalog
        </Link>
      </div>
    );
  }

  return (
    <div className="flex flex-col bg-[#fcfdfe] dark:bg-gray-950 min-h-screen">
      
      {/* Premium Dark Hero Header */}
      <div className="bg-slate-900 text-white pt-16 pb-32 px-4 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-600/20 rounded-full blur-[120px] -mr-60 -mt-60"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[100px] -ml-40 -mb-40"></div>

        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 relative z-10">
          
          <div className="w-full md:w-2/3 space-y-8">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-widest">
              <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
              <ChevronRight size={14} />
              <span className="text-gray-400">{course.category}</span>
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-[1.1] tracking-tight">
              {course.title}
            </h1>
            
            <p className="text-xl text-slate-300 max-w-3xl leading-relaxed">
              {course.description}
            </p>
            
            <div className="flex flex-wrap items-center gap-8 py-4 border-y border-white/5">
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 text-orange-500">
                  <Star size={20} className="fill-orange-500" />
                  <span className="font-black text-xl text-white">{course.rating}</span>
                </div>
                <span className="text-slate-400 text-sm font-medium">Rating</span>
              </div>

              <div className="flex items-center gap-2">
                <Users size={20} className="text-indigo-400" />
                <span className="text-white font-bold">{course.students}</span>
                <span className="text-slate-400 text-sm font-medium">Enrolled</span>
              </div>

              <div className="flex items-center gap-2">
                <Globe size={20} className="text-emerald-400" />
                <span className="text-white font-bold">English, Hindi</span>
              </div>
            </div>

            <div className="flex items-center gap-4">
               <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center font-black text-white text-lg">
                 {course.instructor.split(' ').map(n => n[0]).join('')}
               </div>
               <div>
                  <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">Instructor</p>
                  <p className="text-white font-extrabold text-lg leading-tight">{course.instructor}</p>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 w-full flex flex-col-reverse lg:flex-row gap-12 relative -mt-20 pb-20">
        
        {/* Left Column - Details */}
        <div className="w-full lg:w-2/3 space-y-12">
          
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 p-8 md:p-12 shadow-xl shadow-gray-200/50 dark:shadow-none">
            <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-8">What you&apos;ll master</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                "Deep architectural understanding of the technology",
                "Real-world industry projects and case studies",
                "Advanced optimization and performance techniques",
                "Best practices followed by top tech companies",
                "Problem-solving strategies for complex scenarios",
                "Preparation for professional certifications"
              ].map((item, i) => (
                <div key={i} className="flex gap-4 group">
                  <div className="bg-emerald-50 dark:bg-emerald-500/10 p-1 rounded-lg h-fit group-hover:bg-emerald-100 transition-colors">
                    <CheckCircle2 size={22} className="text-emerald-500" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium leading-relaxed">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-8">
            <div className="flex items-center justify-between">
               <h2 className="text-3xl font-black text-slate-900 dark:text-white">Curriculum</h2>
               <span className="text-indigo-600 font-bold text-sm">Expand All</span>
            </div>
            
            <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 overflow-hidden shadow-lg">
              {[
                { title: "Course Introduction & Vision", count: 4, duration: "32m" },
                { title: "Fundamental Architecture & Core Concepts", count: 12, duration: "2h 45m" },
                { title: "In-Depth Practical Frameworks", count: 9, duration: "3h 10m" },
                { title: "Advanced Optimizations and Scaling", count: 15, duration: "4h 20m" },
                { title: "Final Capstone Project & Deployment", count: 3, duration: "1h 15m" }
              ].map((module, i) => (
                <div key={i} className="border-b border-gray-50 dark:border-gray-800 last:border-0 p-6 md:p-8 hover:bg-slate-50 dark:hover:bg-gray-800/50 transition-all cursor-pointer flex justify-between items-center group">
                  <div className="flex items-center gap-5">
                    <div className="bg-slate-100 dark:bg-gray-800 p-3 rounded-2xl group-hover:bg-indigo-500 group-hover:text-white transition-all">
                       <PlayCircle size={22} />
                    </div>
                    <div>
                        <p className="text-xs font-black text-indigo-500 uppercase tracking-widest mb-1">Module {i+1}</p>
                        <span className="font-extrabold text-lg text-slate-800 dark:text-white leading-tight">{module.title}</span>
                    </div>
                  </div>
                  <div className="hidden sm:flex items-center gap-6 text-sm text-gray-500 font-bold">
                    <span className="flex items-center gap-1.5"><MonitorPlay size={16} /> {module.count}</span>
                    <span className="flex items-center gap-1.5"><Clock size={16} /> {module.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column - Purchase Card */}
        <div className="w-full lg:w-1/3">
          <div className="bg-white dark:bg-gray-900 rounded-[2.5rem] border border-gray-100 dark:border-gray-800 shadow-2xl overflow-hidden sticky top-32">
            
            {/* Video Thumbnail area */}
            <div className="relative h-60 w-full group cursor-pointer">
              <img src={course.image} alt={course.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-slate-900/40 flex items-center justify-center transition-all duration-500">
                <div className="bg-white/20 backdrop-blur-xl rounded-full p-6 border border-white/30 transform group-hover:scale-110 transition-transform shadow-2xl">
                  <PlayCircle size={48} className="text-white fill-indigo-600/20" strokeWidth={1.5} />
                </div>
              </div>
              <div className="absolute top-4 left-4">
                 <div className="bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-lg">Live Preview</div>
              </div>
            </div>
            
            <div className="p-8 md:p-10">
              <div className="flex items-baseline gap-3 mb-8">
                  <span className="text-5xl font-black text-slate-900 dark:text-white">{course.price}</span>
                  <span className="text-gray-400 font-bold line-through ml-1 text-lg">₹7,999</span>
                  <span className="bg-emerald-500/10 text-emerald-600 text-xs font-black px-2 py-1 rounded-md ml-auto">60% OFF</span>
              </div>
              
              <div className="space-y-4">
                <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-[1.5rem] font-black text-xl shadow-xl shadow-indigo-500/20 transition-all hover:-translate-y-1 active:scale-[0.98]">
                  Enroll In Course
                </button>
                <button className="w-full bg-white dark:bg-gray-800 border-2 border-slate-100 dark:border-gray-700 hover:border-indigo-600 hover:text-indigo-600 dark:text-white py-5 rounded-[1.5rem] font-black text-xl transition-all">
                  Add To Basket
                </button>
              </div>
              
              <p className="text-center text-gray-400 text-xs font-bold mt-6">
                30-Day Money-Back Guarantee • Refund Policy
              </p>

              <div className="mt-10 pt-10 border-t border-gray-50 dark:border-gray-800 space-y-5">
                <p className="font-black text-slate-900 dark:text-white text-sm uppercase tracking-widest">Included In Course:</p>
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-bold"><MonitorPlay size={20} className="text-indigo-500" /> High-definition Video Content</div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-bold"><BookOpen size={20} className="text-indigo-500" /> Exclusive Training Resources</div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-bold"><InfinityIcon size={20} className="text-indigo-500" /> Unlimited Lifetime Access</div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-bold"><Award size={20} className="text-indigo-500" /> Academix Certified Diploma</div>
                    <div className="flex items-center gap-3 text-sm text-gray-500 dark:text-gray-400 font-bold"><ShieldCheck size={20} className="text-indigo-500" /> Identity Verified Certificate</div>
                </div>
              </div>

              <button className="w-full mt-10 text-indigo-600 font-black text-sm uppercase tracking-widest hover:text-indigo-500 transition-colors">
                Apply Coupon Code
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}