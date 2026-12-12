import React from 'react'
import { useEffect } from 'react'
import RestarauntGet from '../../api/axios/reservation/restarauntGet'

const RestaraunMap =  () => {
  const restarauntMapGet=async()=>{ 
    const data=await RestarauntGet(1);
    console.log(data)}

  useEffect(()=>{
     restarauntMapGet()
  }, [])

  return (
    <div></div>
  )
}

export default RestaraunMap