import React from 'react'

function Navbar(){
    return <header className='flex w-full z-50 transition-all duration-300'>
        <div className='container mx-auto px-4 py-4'>
            <div className='flex items-center justify-between'>
                <div className='flex items-center'>
                <a href="/" className='flex items-center'>
                    <span className='text-white font-bold text-3xl'>Movies</span>
                </a>
                </div>
                {/*  Desktop view  */}

                <nav className='hidden md:flex space-x-8'>
                    <a href="" className='text-white hover:text-blue-400 transition-all font-medium'>Home</a>
                    <a href="" className='text-white hover:text-blue-400 transition-all font-medium'>Popular</a>
                    <a href="" className='text-white hover:text-blue-400 transition-all font-medium'>Trending</a>
                </nav>

                {/* Searchbar */}
                <div className='hidden md:block relative search-container'>
                    <div className='relative'>
                        <input type="text" placeholder='Search Movies...' className='bg-neutral-800/80 text-white px-4 py-2 rounded-full text-sm w-48 focus:w-64 transition-all  duration-300 focus:outline-none focus:ring-2
                        focus:ring-blue-400/50' />

                        {/* ICON SEARCH */}
                        <div className='absolute right-3 top-1.5'>
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search">
                            <path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>
                            </svg>
                        </div>

                        <div className='absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50'> 
                            <ul className='divide-y divide-neutral-700'>
                                <li className='hover:bg-neutral-700'>
                                    <button className='flex items-center p-3 w-full text-left'>

                                        <div className='w-10 h-10 bg-neutral-700 rounded overflow-hidden shrink-0'>
                                            <img src="" alt="" className='w-full h-full object-cover' />    

                                            <div className='w-full h-full flex items-center justify-center text-neutral-500 text-xs'> No Image</div>
                                        </div>

                                        {/* Movie Result */}
                                        <div className='ml-3 flex-1'>
                                            <p className='text-sm font-medium text-white truncate'>Movie Title</p>
                                            <p className='text-sm text-neutral-400'>Movie Release Date</p>
                                        </div>

                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* NOT FOUND IN SEARCH */}
                        <div className='absolute mt-2 w-72 bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50 '>
                            <div className='p-4 text-center text-neutral-400 text-sm'>Movie not Found</div>
                        </div>

                    </div>
                </div>

            {/* mobile burger button */}
            <button className='md:hidden text-white'>
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-menu-icon lucide-menu"><path d="M4 5h16"/><path d="M4 12h16"/><path d="M4 19h16"/></svg>
            </button>

            {/* Mobile View Nav  */}
            <div className='mt-4 pb-4 space-y-4 md:hidden'>
                   <a href="" className='block text-white hover:text-blue-400 transition-all font-medium'>Home</a>
                    <a href="" className='block text-white hover:text-blue-400 transition-all font-medium'>Popular</a>
                    <a href="" className='block text-white hover:text-blue-400 transition-all font-medium'>Trending</a>

                    <div className='absolute right-3 top-1.5'>
                        <input type="text" placeholder='Search Movies...' className='bg-neutral-800/80 text-white px-4 py-2 rounded-full text-sm w-48 focus:w-64 transition-all  duration-300 focus:outline-none focus:ring-2
                        focus:ring-blue-400/50' />

                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-search-icon lucide-search">
                        <path d="m21 21-4.34-4.34"/><circle cx="11" cy="11" r="8"/>
                        </svg>

                        <div className='absolute mt-2 w-full bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50'>
                            <ul className='divide-y divide-neutral-700'>
                                <li className='hover:bg-neutral-700'>
                                    <button className='flex  items-center p-3 w-full text-left'>
                                        <div className='w-10 h-14 bg-neutral-700 rounded-full overflow-hidden shrink-0'>
                                            <img src="" alt="" className='w-full h-full object-cover' />

                                            <div className='w-full h-full flex items-center justify-center text-neutral-500 text-xs '>No Image</div>
                                        </div>

                                        <div className='ml-3 flex-1 '>
                                            <p className='text-sm font-medium text-white truncate'>Movie Title</p>
                                            <p className='text-sm text-neutral-400'>Movie Release Date</p>                                        
                                        </div>
                                    </button>
                                </li>
                            </ul>
                        </div>

                        {/* NOT FOUND IN SEARCH */}
                        <div className='absolute mt-2 w-full bg-neutral-800 rounded-lg shadow-lg overflow-hidden z-50 '>
                            <div className='p-4 text-center text-neutral-400 text-sm'>Movie not Found</div>
                        </div>

                    </div>
            </div>

            </div>
        </div>
    </header>
}

export default Navbar;