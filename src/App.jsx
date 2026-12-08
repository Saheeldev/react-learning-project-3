import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'

const App = () => {

  const [userData, setUserData] = useState([])

  const [index, setIndex] = useState(1)


  const getdata = async() =>{
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=10`)

    setUserData(response.data)
  }

  useEffect(function()
  {
    getdata()
  },[index])

  let printUserData = <h3 className='text-gray-400 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'>LOADING...</h3>

  if(userData.length>0)
  {
    printUserData = userData.map(function(elem,idx){
      return( 
      <div key={idx}>
        <a href={elem.url} target='_blank'>
          <div className='h-50 w-55 overflow-hidden rounded-xl'>
              <img className='h-full w-full object-cover' src={elem.download_url} alt="" />
          </div>
          <h2 className='font-bold'>{elem.author}</h2>
        </a>
      </div>
      )
    })
  }
  return (
    <div className='bg-black h-screen overflow-auto p-5 text-white'>
      <div className='flex flex-wrap gap-5 p-5'>
        {printUserData}
      </div>
      <div className='flex justify-center items-center p-4 gap-5'>
        <button 
          className='bg-amber-300 text-black p-2 rounded-xl cursor-pointer font-semibold active:scale-95'
          onClick={()=>{
            if(index>1)
            {
              setIndex(index-1)
              setUserData([])
            }
          }}
          >Prev
        </button>
        <p className='font-bold'>Page {index}</p>
        <button 
          className='bg-amber-300 text-black p-2 rounded-xl cursor-pointer font-semibold active:scale-95'
          onClick={()=>{
            setUserData([])
            setIndex(index+1)

          }}
          >Next
        </button>
      </div>  
    </div>
  )
}

export default App
