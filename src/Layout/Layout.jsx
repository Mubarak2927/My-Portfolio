import React from 'react'
import { Outlet } from 'react-router'
import Header from '../Shared/Header'


const Layout = () => {
  return (
    <>
   <div className='flex flex-col h-[100vh] w-[100%]'>
       <Header/>
       <div className='flex-1 w-[100%]'>
        <Outlet/>
       </div>
    </div>
    
    
    
    </>
  )
}

export default Layout