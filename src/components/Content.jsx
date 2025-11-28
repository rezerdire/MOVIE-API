 import React from "react";
import HeroSection from "./HeroSection";
import MovieSlider from "./MovieSlider";
import Genre from "./Genre";
import MoviesDetail from "./MoviesDetail";

 function Content(){
    return <>
        <HeroSection />

        <div className="bg-gradient-to-b from-neutral-900 to-neutral-950">
            <MovieSlider />
            <Genre />
        </div>
        
        {/* <MoviesDetail /> */}
     </>

 }

 export default Content;