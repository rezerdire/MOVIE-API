import React from 'react'

function ScrollToTop() {
  return (
    <div className='fixed bottom-6 right-6 z-40'>
        <button type='button' className='bg-blue-400 hover:bg-blue-500 text-white p-2.5 rounded-full shadow-lg duration-300 transition-all
        focus; outline-none '>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-up-icon lucide-chevron-up"><path d="m18 15-6-6-6 6"/></svg>
        
        </button>
      
    </div>
  )
}

export default ScrollToTop
