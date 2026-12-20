import React from 'react'
import LeftHome from '../components/LeftHome'
import Feed from '../components/Feed'
import RightHome from '../components/RightHome'

function Home() {
  return (
    <div className='flex justify-center items-center'>
    <LeftHome/>
    <Feed/>
    <RightHome/>
    </div>
  )
}

export default Home