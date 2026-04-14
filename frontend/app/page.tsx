"use client"
import {useState} from "react"
import Image from "next/image";

// function Button(){
//   return(
//     <button>我是一个组件按钮</button>
//   )
// }

// function setText(text:string){

// }

async function handleClick(text:string, setLoad:any){
  setLoad(true)
  const response = await fetch("http://127.0.0.1:8000/parse",{
    method:"POST",
    headers:{"Content-Type":"application/json"},
    body:JSON.stringify({text:text})
  })
  const data = await response.json()
  if(Array.isArray(data.tasks)){
    data.tasks.forEach((item:any)=>{console.log(item)})
  }else{
    console.warn("API response does not contain a valid 'tasks' array", data)
  }
  setLoad(false)
}
export default function Page(){
  const [text, setText] = useState("")
  const[loading, setLoad] = useState(false)
  return(
    <main>
      <h1>Task Parser</h1>
      <textarea
        value = {text}
        onChange = {(e) => setText(e.target.value)}
      />
      <button onClick = {() => handleClick(text,setLoad)}>{loading ? "提交中": "提交"}</button>
    </main>
  )
}

