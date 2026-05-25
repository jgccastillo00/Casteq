import React, { useState } from "react";
import { BLOG_POSTS } from "../data";
import { BookOpen, User, Clock, Calendar, ArrowRight, ArrowLeft } from "lucide-react";

export default function BlogView() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const selectedPost = BLOG_POSTS.find(p => p.id === selectedPostId);

  return (
    <div id="blog-view" className="space-y-16 sm:space-y-24 py-12 sm:py-20 bg-slate-950 text-white text-left">
      
      {/* Page Title Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-l-4 border-emerald-500 pl-6 space-y-4 max-w-3xl">
          <span className="text-[11px] font-mono tracking-widest uppercase text-emerald-400 font-semibold bg-emerald-400/5 px-3 py-1 rounded-full border border-emerald-500/10 inline-block font-sans">
            Technical Insights
          </span>
          <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-white leading-tight">
            Engineering Audits, <br />
            & Operational Guidelines
          </h1>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Written by our master electrical engineers and system architects. Stay updated with regulatory compliance, net metering applications, and cabling diagnostics.
          </p>
        </div>
      </section>

      {/* Main Content Layout - conditionally standard list vs article detail */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {!selectedPost ? (
          
          /* Blog Grid List */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {BLOG_POSTS.map((post) => (
              <article
                key={post.id}
                onClick={() => setSelectedPostId(post.id)}
                className="bg-slate-900 border border-slate-850 p-6 sm:p-8 rounded-2xl flex flex-col justify-between hover:border-slate-700 hover:bg-slate-900/90 hover:scale-[1.01] transition-all cursor-pointer group shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span className="px-2.5 py-1 rounded bg-slate-950 text-emerald-400 border border-slate-850">
                      {post.category}
                    </span>
                    <span className="flex items-center">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      <span>{post.readTime}</span>
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl sm:text-2xl text-white group-hover:text-emerald-400 transition-colors">
                    {post.title}
                  </h3>

                  <p className="text-slate-350 text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-6 border-t border-slate-850 mt-6 flex items-center justify-between text-xs text-slate-400 font-mono">
                  <span className="text-slate-300">By {post.author.split(",")[0]}</span>
                  <div className="flex items-center text-emerald-400 font-bold group-hover:underline">
                    <span>Read Guide</span>
                    <ArrowRight className="w-4 h-4 ml-1.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </article>
            ))}
          </div>

        ) : (

          /* Full Article Reader Layout */
          <div className="max-w-4xl mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-10 space-y-8 shadow-2xl relative">
            
            {/* Go back trigger button */}
            <button
              onClick={() => setSelectedPostId(null)}
              className="px-4 py-2 bg-slate-950 rounded-xl text-xs font-semibold hover:text-white text-slate-400 border border-slate-800 inline-flex items-center space-x-1.5"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Insights Grid</span>
            </button>

            <div className="space-y-4 border-b border-slate-800 pb-6">
              <span className="px-2.5 py-1 bg-slate-950 text-emerald-400 border border-slate-850 rounded text-xs font-mono uppercase tracking-wider">
                {selectedPost.category}
              </span>
              <h2 className="font-display font-bold text-2xl sm:text-3.5xl text-white leading-snug">
                {selectedPost.title}
              </h2>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono pt-2">
                <span className="flex items-center">
                  <User className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  <span>{selectedPost.author}</span>
                </span>
                <span className="flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  <span>{selectedPost.date}</span>
                </span>
                <span className="flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5 text-slate-500" />
                  <span>{selectedPost.readTime}</span>
                </span>
              </div>
            </div>

            {/* Simulated paragraph break markdown body rendering */}
            <div className="text-slate-300 text-sm sm:text-base leading-relaxed space-y-6">
              <p className="first-letter:text-4xl first-letter:font-bold first-letter:text-emerald-400 first-letter:float-left first-letter:mr-3 first-letter:mt-1">
                {selectedPost.content.substring(0, selectedPost.content.indexOf(".") + 1)}
                {selectedPost.content.substring(selectedPost.content.indexOf(".") + 1, 300)}
              </p>
              <p>
                {selectedPost.content.substring(300, 600)}
              </p>
              <div className="bg-slate-950 p-5 rounded-xl border border-slate-850 my-6 space-y-2">
                <h4 className="text-xs font-mono text-emerald-400 uppercase tracking-widest font-bold">Standard Engineering Takeaway</h4>
                <p className="text-xs text-slate-400 leading-relaxed italic">
                  Systems integration is not just connecting cords. It dictates security fire compliance and solar energy optimization. Always coordinate a professional layout sweep before finalizing your blueprints.
                </p>
              </div>
              <p>
                {selectedPost.content.substring(600)}
              </p>
            </div>

            <div className="pt-8 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400 font-mono">
              <span>Published by Casteq IT & Engineering Newsroom</span>
              <button 
                onClick={() => setSelectedPostId(null)}
                className="text-emerald-400 font-bold hover:underline"
              >
                Back to Article List
              </button>
            </div>

          </div>
        )}
      </section>

    </div>
  );
}
