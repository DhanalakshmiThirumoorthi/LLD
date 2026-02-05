import React, { useEffect, useState } from 'react';
import axios from 'axios';

const InfiniteScroll = () => {
    /*
        Logic 
        Total Page Height = window.scrollHeight
        Visible Part of Page ( ViewPort) = window.innerHeight
        How much user scrolls the page = window.scrollY

        Condition to check if user reached bottom of page
         if( window.scrollY + window.innerHeight >= window.scrollHeight )
    */

    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)


    // Define handleScroll before useEffect
    const handleScroll = () => {
        if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight) {
            fetchData();
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchData();
        setLoading(false);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    const fetchData = () => {
        axios.get("https://dummyjson.com/posts?limit=20").then ((res)=> {

            setData((prev)=> [...prev, ...res.data.posts])
        })
    }
    

    return (
        <div style={{ border: "1px solid black", padding: "10px", minHeight: "120vh" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <tbody>
                    {data.map((item) => (
                        <tr key={item.id}>
                            <td style={{ border: "1px solid black" }}>{item.id}</td>
                            <td style={{ border: "1px solid black" }}>{item.title}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {loading && <p>Loading...</p>}
        </div> 
    );
}

export default InfiniteScroll;