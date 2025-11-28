 import React from "react";

 function MovieSlider(){
    return <section className="py-12" id="">
        <div className="container mx-auto px-4">
            <div className="flex items-baseline justify-between mb-8">

                {/* title subtitle left */}
                <div className="text-2xl md:text-3xl font-bold text-white">
                    <h2>Title</h2>
                    <p className="text-neutral-400 text-sm mt-1">Subtitle</p>
                </div>

                    {/* PREVIOUS & NEXT BUTTON */}
                <div className="flex space-x-2">
                    <button className="p-2 rounded-full bg-neutral-800/70 hover:bg-neutral-700 text-white transition-all" aria-label="Scroll left">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-left-icon lucide-chevron-left"><path d="m15 18-6-6 6-6"/></svg>
                    </button>

                    <button className="p-2 rounded-full bg-neutral-800/70 hover:bg-neutral-700 text-white transition-all" aria-label="Scroll right">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right"><path d="m9 18 6-6-6-6"/></svg>
                    </button>
                </div>
            </div>

            {/* Movie Slider */}
            <div className="relative"> 
                <div className="flex space-x-4 overflow-x-hidden scrollbar-hide pb-4 snap-x">

                    <div className="min-w-[200px] md:min-w-[240px] snap-start relative group cursor-pointer">
                        
                        <div className="rounded-lg overflow-hidden bg-neutral-800">
                            <div className="relative aspect-[2/3]">
                                <img src="" alt="" className="w-full h-full object-cover transition-all duration-300 group-hover: scale-110 group-hover:*:opacity-35" />

                                {/* Hover overlay */}
                                <div className={'absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300'}>
                                    <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-3">
                                            
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center space-x-1">
                                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="yellow" stroke="yellow" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                                                    <span className="text-yellow-400 text-sm font-medium">Movies Vote</span>
                                                </div>
                                                <span className="text-neutral-400 text-sm">
                                                    Movie Release Date
                                                </span>
                                            </div>
                                        
                                            <button className="w-full bg-blue-400 hover:bg-blue-500 text-white py-3 rounded-md flex items-center justify-center gap-1 transition-all text-sm">View Details</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                                {/* Movie Info Under Card */}
                                <div className="mt-3">
                                    <h3 className="text-white text-sm font-medium truncate">Movie Title</h3>
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="yellow" stroke="yellow" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                                            <span className="text-neutral-400 text-xs">Movies Vote Average</span>
                                        </div>
                                        <span className="text-neutral-500 text-xs">Movie Release Date</span>
                                    </div>
                                </div>
                    </div>

                    
                </div>
            </div>


        </div>
    </section>

 }

 export default MovieSlider;