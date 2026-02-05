import React, { use, useState } from 'react';

const Accordian = () => {
   // NOTE: WE need to maintain Accordia Item is separate component to manage the internal state bewtween multiple items

    const [openIndex, setOpenIndex] = useState(null);

    const data = [{
        title: "Section 1",
        content: "earum voluptatem facere provident blanditiis velit laboriosam\npariatur accusamus odio saepe\ncumque dolor qui a dicta ab doloribus consequatur omnis\ncorporis cupiditate eaque assumenda ad nesciunt"
    },
    {
        title: "Section 2",
        content: "eum non blanditiis soluta porro quibusdam voluptas\nvel voluptatem qui placeat dolores qui velit aut\nvel inventore aut cumque culpa explicabo aliquid at\nperspiciatis est et voluptatem dignissimos dolor itaque sit nam"
    },
    {
        title: "Section 3",
        content: "ex quod dolorem ea eum iure qui provident amet\nquia qui facere excepturi et repudiandae\nasperiores molestias provident\nminus incidunt vero fugit rerum sint sunt excepturi provident"
    }
    ];

    return (<div>
        {
            data.map((data, currIndex) => {
                return (
                    <AccordianItem
                        currIndex={currIndex}
                        data={data}
                        open={openIndex === currIndex ? true : false}
                        setOpen={() => setOpenIndex(currIndex === openIndex ? null : currIndex)} // This is needed when prev clicked accordian to be closed when the next accordian is clicked
                    />)
            })
        }
    </div>)



}

export default Accordian;

const AccordianItem = ({ data, currIndex, open, setOpen }) => {
    return (<div key={currIndex} style={{ border: "1px solid black", width: "70%", margin: "10px auto" }}>
        <div style={{ backgroundColor: "#f0f0f0", padding: "10px", cursor: "pointer" }} onClick={() => {
            setOpen((prev) => !prev);
        }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
                <span><b>{data.title}</b></span>
                <span><b>+</b></span>
            </div>
        </div>
        {open && <div style={{ padding: "10px" }}>{data.content}</div>}

    </div>)
}

