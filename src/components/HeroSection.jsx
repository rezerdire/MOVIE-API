 import React from "react";

 function HeroSection(){
    return <div className="relative w-full h-screen">

        <div className={'absolute inset-0 bg-cover bg-center bg-neutral-900 transition-all duration-700'}>
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-900  via-neutral-900/70 to-neutral-900/20">
                <div className="absolute inset-0 bg-gradient-to-r from-neutral-900 to-transparent" />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex items-center z-10 container mx-auto px-4 ">
                <div className="max-w-3xl">
                    <div className={'transition-all duration-700'}>
                        <div className="flex items-center space-x-3 mb-4">
                            <span className="bg-blue-400/90 text-white font-semibold px-2 py-1 rounded-sm">FEATURED</span>
                            <div className="flex items-center">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="yellow" stroke="yellow" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                                
                                <span>Movie Voting Average</span>
                            </div>
                            <span className="text-neutral-400">.</span>
                            <span className="text-neutral-300 text-sm">Movie Release Date</span>

                            <>
                            <span className="text-neutral-400">.</span>
                            <span className="bg-neutral-700 text-neutral-300 text-xs px-11.5 py-0.5">18+</span>
                            </>
                        </div>

                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">Movie Title</h1>
                        <p className="text-neutral-300 text-base md:text-lg mb-8 line-clamp-3 md:line-clamp-4  max-w-2xl">Movie Overview</p>
                        <div className="flex flex-wrap gap-4 ">
                            <button className="bg-blue-400 hover:bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-play-icon lucide-circle-play"><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/><circle cx="12" cy="12" r="10"/></svg>
                                Watch Now
                            </button>
                            <button className="bg-neutral-800/80 hover:bg-neutral-700/80 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all border border-neutral-600">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-plus-icon lucide-plus"><path d="M5 12h14"/><path d="M12 5v14"/></svg>
                            Add To Watch List
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
            {/* Paging */}
        <div className="absolute bottom-10 left-0 right-0 justify-center gap-2 z-10">
            <button className={'h-1.5 rounded-full transition-all'}></button>
        </div>
    </div>

 }

 export default HeroSection;