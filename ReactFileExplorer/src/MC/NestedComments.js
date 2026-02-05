import React, {useEffect, useState} from "react";
import avatar from "../assets/avatar.jpg";

const data = [
    {
        id: 1,
        name: "Tester1",
        comment: "This is a sample comment his is a sample comment his is a sample comment his is a sample comment",
        reply: [
            {
                id: 11,
                name: "Tester11",
                comment: "This is a sample reply to Tester1 This is a sample reply to Tester1 This is a sample reply to Tester1 ",
                reply: [
                    {
                        id: 111,
                        name: "Tester111",
                        comment: "This is a sample reply to Tester11"
                    },
                    {
                        id: 112,
                        name: "Tester112",
                        comment: "This is a sample reply to Tester11"
                    }
                ]
            },
            {
                id: 12,
                name: "Tester12",
                comment: "This is a sample reply to Tester1"
            }
        ]
    },
    {
        id: 2,
        name: "Tester2",
        comment: "This is another sample comment"
    }
]

  
const NestedComments = () => {

    const commmentComponent = (comments) => {
        return comments.map((item) => {
            return <div key={item.id} style={{ marginLeft: "20px" }}>
                    <div style={{ display: "flex"}}>
                        <img src={avatar} alt="avatar" style={{ width: "30px", height: "30px", marginRight: "10px" }} />
                        <span>{item.name}</span>
                    </div>
                    <div style={{ margin: "10px", textAlign: "left" }}>{item.comment}</div>
                   { item.reply && item.reply.length > 0 && commmentComponent(item.reply) } 
                    </div>
                 })}

    

    
     return (
        <div style={{ padding: "20px" , border: "1px solid black", width: "60%", margin: "20px auto"}}>
            {commmentComponent(data)}
        </div>  
    );

}

export default NestedComments;