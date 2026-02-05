import React, { useEffect, useState } from 'react'
import data from '../data.json'
import trashIcon from '../assets/trash.svg'

export default function Home() {
  const [fileData, setFileData] = useState([])
  const [showChildren, setShowChildren] = useState(false)

  useEffect(() => {
    setFileData(data)
  }, [])

  const showData = (data) => {
    return data.map((e) => {
      if (e.type === "folder") {
        return (
          <div key={e.name} style={{ marginLeft: `30px`, cursor: 'pointer' }}>
            <div style={{ display: 'flex' }}>
              <b><span onClick={(prev) => { setShowChildren({ ...showChildren, [e.id]: !showChildren[e.id] }) }}>{showChildren[e.id] ? '>' : '^'}</span></b>{e.name}
              <button style={{
                marginLeft: "30px",
                marginRight: "10px"
              }} onClick={() => addNode(e.id)}>Add</button>
              <img src={trashIcon} alt="Delete" onClick={() => deleteNode(e.id)} style={{ cursor: 'pointer' }}></img>
            </div>
            {showChildren[e.id] && showData(e.children)}
          </div>
        );
      } else {
        return (
          <div key={e.name} style={{ marginLeft: `30px`, display: 'flex' }}>
            <div style={{ display: 'flex' }}>{e.name}
              <img style={{
                marginLeft: "30px", cursor: 'pointer'
              }} src={trashIcon} alt="Delete" onClick={() => deleteNode(e.id)} ></img>
            </div>
          </div>
        );
      }
    });
  }


  const traverseAddNode = (data, id) => {
    return data.map((node) => {
      if (node.id === id && node.type === "folder") {
        let obj = { ...node, children: [...node.children, { id: 19, type: "file", name: 'arch' }] }
        return obj
      }
      if (node.children) {
        return { ...node, children: traverseAddNode(node.children, id) }
      }
      return node
    })

  }
  //add a node at given id 
  const addNode = (id) => {
    setFileData((prev) => {
     return traverseAddNode(prev, id)
    })
  }

  const traverseRemoveNode = (data, id) => {
    return data
      .map((node) => {
        if (node.id === id) {
          // Remove this node
          return null;
        }
        if (node.children) {
          // Recursively remove from children
          return { ...node, children: traverseRemoveNode(node.children, id) };
        }
        return node;
      })
      .filter(Boolean);  // remove nulls ( falsy values)
  }

  //delete a node at given id

  const deleteNode = (id) => {

    setFileData((prev) => {
     return traverseRemoveNode(prev, id)
    })

  }

  return (
    <div style={{ textAlign: 'left', }}><h1>File Explorer</h1>
      {
        fileData?.length && showData(fileData)
      }
    </div>
  )
}

