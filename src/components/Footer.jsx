import React from 'react'

function Footer() {
  return (
    <footer className='bg-neutral-900 text-neutral-400 border-t border-neutral-800'>
      <div className='container mx-auto px-4 py-12'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>

            <div>
                <a href="/" className='inline-block  mb-6'>
                    <span className='text-white font-bold text-2xl'>Movies</span>
                </a>
                <p className='mb-4 text-sm'>
                    Data provided by external movie databases. Ratings, posters, and details belong to their respective owners.
                </p>
                <div className='flex space-x-4'>
                    <a href="" className='text-neutral-500 hover:text-blue-400'> 
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-facebook-icon lucide-facebook"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
                    </a>
                    <a href="" className='text-neutral-500 hover:text-blue-400'>
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-instagram-icon lucide-instagram"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
                    </a>
                </div>
            </div>

            <div>
                <h3 className='text-white font-semibold text-lg mb-4'>Movie Page</h3>
                <ul className='space-y-2 text-sm'>
                    <li><a href="" className='hover:text-blue-400 transition-all'>Home</a></li>
                    <li><a href="" className='hover:text-blue-400 transition-all'>Browse by Genre</a></li>
                </ul>
            </div>
            
            <div>
                <h3 className='text-white font-semibold text-lg mb-4'>Resources</h3>
                <ul className='space-y-2 text-sm'>
                    <li><a href="" className='hover:text-blue-400 transition-all'>About</a></li>
                    <li><a href="" className='hover:text-blue-400 transition-all'>Contact</a></li>
                    <li><a href="" className='hover:text-blue-400 transition-all'>FAQ</a></li>
                    <li><a href="" className='hover:text-blue-400 transition-all'>Help Center</a></li>
                </ul>
            </div>

            <div>
                <h3 className='text-white font-semibold text-lg mb-4'>Newsletter</h3>
                <p className='text-sm mb-4'>Stay up to date with the latest movies and news</p>
                <form className='space-y-3' action="">
                    <div className='relative'>
                        <input type="email" placeholder='Your Email Address' className='w-full bg-neutral-800 border-neutral-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400/50 text-sm'  />
                    </div>
                    <button className='w-full bg-blue-400 hover:bg-blue-500 text-white py-2 rounded-lg transition-all text-sm'>Subscribe</button>
                </form>
            </div>
        </div>
         <div className='border-t border-neutral-800 mt-10 pt-6 flex flex-col md:flex-row justify-between'>
                <p className='text-xs'>
                &copy; Movie All rights reserved. <br className='md:hidden' /> 
                Powered by{" "}
                <a href="" className='text-blue-400 hover:text-blue-500'>TMDB API</a> 
                </p>
                <div className='flex space-x-4 mt-4 md:mt-0 text-xs'>
                    <a href="" className='hover:text-blue-400 transition-all '>Privacy Policy</a>
                    <a href="" className='hover:text-blue-400 transition-all '>Terms of Services</a>
                </div>
            </div>
      </div>
    </footer>
  )
}

export default Footer
