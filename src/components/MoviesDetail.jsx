import React from "react";

function MoviesDetail(){
    return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/95 backdrop-blur-sm overflow-auto">
        <div className="relative w-full max-w-5xl bg-neutral-800 rounded-lg shadow-xl max-h-[90vh] overflow-hidden">
            <button className="absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-700/80 text-white hover:bg-neutral-600/80 transition-all">
                {/* Icon */}
            </button>

            <div className="flex items-center justify-center h-96">
                <div className="animate-pulse">
                    <div className="w-16 h-16 border border-blue-400 border-t-transparent rounded-full animate-spin">
                        <p>Loading....</p>
                    </div>
                </div>


                 <div className="flex items-center justify-center h-96">
                    <div className="text-center">
                        {/* icon */}
                        <h2 className="text-xl font-bold mt-4">Failed to Load Movie Details</h2>
                        <p className="mt-2 text-neutral-400">Error</p>
                        <button className="mt-6 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-md">Close</button>
                    </div>
                 </div>

                    <div>
                        {/* Backdrop header */}
                        <div className="relative h-72 md:h-96 w-full">
                            <img src="" alt="" className="w-full h-full object-cover" />
                            <div className="w-full h-full bg-neutral-700"></div>

                            {/* Gradient */}
                            <div className="absolute inset-0 bg-gradient-to-t from-neutral-800 via-neutral-800/70 to-transparent"></div>
                        </div>

                        <div className="p-6 md:p-8">
                            <div className="md:flex gap-8 mt-32 md:mt-48 relative">

                                {/* Poster */}
                                <div className="w-32 md:w-64 flex-shrink-0 mb-4 md:mb-0">
                                    <div className="rounded-lg overflow-hidden shadow-lg border  border-neutral-700">
                                        <img src="" alt="" className="w-full h-auto" />
                                        <div className="w-full aspect-[2/3] bg-neutral-700 flex items-center justify-center">
                                            No Poster Available
                                        </div>
                                    </div>
                                </div>

                                    {/* Movie Info */}
                                    <div className="flex-1">

                                        <h1 className="text-3xl md:text-4xl font-bold text-white">Movie Title
                                            <span className="text-neutral-400 font-normal ml-2"></span>
                                        </h1>

                                        <div className="flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm items-center">
                                            {/* Icon */}
                                            <div className="flex items-center">
                                                <span className="ml-1 font-medium">Average Movie Vote</span>
                                            </div>
                                                <span className="text-neutral-300 ">Movie RunTime</span>
                                                <span className="text-neutral-300 ">Movie Release Date</span>
                                                <span className="bg-red-500/80 text-white text-xs px-2 py-0.5 rounded ">18+</span>
                                        </div>

                                            {/* Genre */}
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            <span className="bg-neutral-700 text-neutral-300 px-3 py-1 rounded-full text-xs">Genre Name</span>
                                        </div>

                                        {/* Tag */}
                                        <p className="mt-4 text-neutral-400 italic">Movie Tagline</p>
                                        {/* Overview */}
                                        <div className="mt-6">
                                            <h2 className="text-xl font-semibold text-white mb-2">Overview</h2>
                                            <p className="text-neutral-300">Movie Overview</p>
                                        </div>
                                        {/* BUTTONS */}
                                        <div className="mt-8 flex flex-wrap gap-3 ">
                                            <button className="bg-blue-400 hover:bg-blue-500 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors">
                                                {/* Icon */}
                                                Watch Now
                                            </button>
                                            <div className="bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-all">
                                                {/* Icon */}
                                                Add to Watchlist
                                            </div>
                                        </div>
                                    </div>
                                    
                                      {/* Extra details */}
                                        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <div>
                                                <h2 className="text-xl font-semibold text-white mb-4">Details</h2>
                                                <div className="space-y-4">
                                                    <div className="text-neutral-400 text-sm mb-1">
                                                        <h3 className="text-neutral-400 text-xs mb-1">Production Company</h3>
                                                        <p className="text-white">Movie Production Countries</p>
                                                    </div>
                                                    <div className="text-neutral-400 text-sm mb-1">
                                                        <h3 className="text-neutral-400 text-xs mb-1">Languages</h3>                                          
                                                        <p className="text-white">Language</p>
                                                    </div>

                                                    <div className="text-neutral-400 text-sm mb-1">
                                                        <h3 className="text-neutral-400 text-xs mb-1">Budget</h3>     
                                                        <p className="text-white">Movie Budget</p>
                                                    </div>

                                                    <div className="text-neutral-400 text-sm mb-1">
                                                        <h3 className="text-neutral-400 text-xs mb-1">Revenue</h3>
                                                        <p className="text-white">Revenue</p>
                                                    </div>

                                                    <div className="text-neutral-400 text-sm mb-1">
                                                        <h3 className="text-neutral-400 text-xs mb-1">Status</h3>
                                                        <p className="text-white">Status</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column */}
                                            <div>
                                                <h2 className="text-xl font-semibold text-white mb-4">Rating</h2>
                                                <div className="flex items-center">
                                                    <div className="w-24 h-24 rounded-full border-4 border-blue-400 flex items-center justify-center mr-4">
                                                        <span className="text-3xl font-bold">Average Movie</span>
                                                    </div>
                                                    <div>
                                                        <p className="text-neutral-300">Votes</p>
                                                        <div className="w-full bg-neutral-700 rounded-full h-2.5 mt-2">
                                                            <div className="bg-blue-400 h-2.5 rounded-full"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <p className="text-neutral-400">No Rating Available</p>
                                            </div>
                                            {/* IMDB HOMEPAGE */}
                                            <div className="mt-8 space-y-4">
                                                <a href="" className="inline-flex items-center bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded transition-all ">Official Website</a>
                                                <a href="" className="inline-flex  items-center bg-yellow-700 hover:bg-yellow-600 px-4 py-2 rounded transition-colors">View on IMDB</a>
                                            </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}

export default MoviesDetail;