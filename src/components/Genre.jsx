import React from "react";

function Genre(){
    return <section className="py-12 bg-neutral-900/50" id="">
        <div className="container mx-auto px-4"> 
            <h2 className="text-2xl font-bold text-white mb-6">Browse by Genre</h2>


            <div className="mb-8 overflow-x-auto pb-2">
                 <div className="flex space-x-2 min-w-max">
                    <button className={'px-4  py-2 rounded-md transition-colors  text-sm'}>Genre Name</button>
                 </div>
            </div>
             
             <div className="h-64 flex items-center justify-center">
                <div className="animate-pulse">
                    <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
            </div>

            {/* Genre */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                <div className="group cursor-pointer">
                    <div className="relative rounded-lg overflow-hidden bg-neutral-800">
                        <div className="aspect-[2/3]">
                                    <img src="" alt="" className="w-full h-full object-cover transition-all duration-300 group-hover:scale-110 group-hover:opacity-35 " />

                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center space-x-1">
                                            {/* Icon */}
                                            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="yellow" stroke="yellow" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>
                                            <span className="text-yellow-400 text-sm font-medium">Movie Vote</span>
                                        </div>
                                            <span className="text-neutral-400 text-sm">Movie Release Date</span>
                                    </div>
                                        <button className="w-full bg-blue-400  hover:bg-blue-500 text-white py-2 rounded-md flex items-center justify-center gap-1 transition-all text-sm">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-circle-play-icon lucide-circle-play"><path d="M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z"/><circle cx="12" cy="12" r="10"/></svg>
                                        </button>
                            </div>
                        </div>
                    </div>
                </div>

                        <div className="mt-3">
                            <h3 className="text-white text-sm fontme truncate">Movie Title</h3>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="yellow" stroke="yellow" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-star-icon lucide-star"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/></svg>

                                    <span className="text-neutral-400 text-xs">Movie Average Ratings</span>
                                </div>
                                <span className="text-neutral-500 text-xs">Movie Release Date</span>
                            </div>
                        </div>
            </div>  


        </div>

    </section>

}

export default Genre;