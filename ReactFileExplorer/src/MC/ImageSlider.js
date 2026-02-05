import React, {useState, useEffect} from 'react';
import c1 from '../assets/c1.jpg';
import c2 from '../assets/c2.jpg';
import c3 from '../assets/c3.jpg';
import c4 from '../assets/c4.jpg';


const ImageSlider = () => {

    const [ currentIndex, setCurrentIndex ] = useState(0);
    const imageList = [c1, c2, c3, c4];

    //image shud automattically move to next one evry 5 sec
    useEffect(()=> {
        const interval = setInterval(()=> {
            nextImage();
        }, 5000)

        return ()=> clearInterval(interval)
    })

    const prevImage = () => {
       setCurrentIndex((prev) => ( prev-1 + imageList.length) % imageList.length)
    }

    
    const nextImage = () => {
        setCurrentIndex((prev) => (prev+1) % imageList.length)
    }
    

    return(<div style={{ width: "1000px", margin: "20px auto", position: "relative"}}>
        <span style={{ position: "absolute", top:"50%", left:"10px", transform: "translateY(-50%)"}}><button onClick={prevImage} style={{width: "50px", height: "50px", background: "white", cursor: "pointer", fontSize: "20px"}}><b>&lt;</b></button></span>
        <img  style={{width: "100%", height: "300px"}}src={imageList[currentIndex]} alt="sliderImage"/>
        <span style={{position: "absolute", top:"50%", right:"10px", transform: "translateY(-50%)"}}><button onClick={nextImage} style={{width: "50px", height: "50px", background: "white", cursor: "pointer", fontSize: "20px"}}><b>&gt;</b></button></span>
        </div>)

}

export default ImageSlider;