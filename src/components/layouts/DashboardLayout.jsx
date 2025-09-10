import React from 'react'
import Header from '../blocks/Header'
import { Outlet } from 'react-router-dom'
import Sidebar from '../blocks/Sidebar'
import styled from 'styled-components'

const DashboardLayout = () => {
  return (
    <Fullscreen>
      <Sidebarholder>
        <Sidebar />
      </Sidebarholder>
      <Contentholder>
        {/* <Headerholder> */}
          <Header />
        {/* </Headerholder> */}
        <Outletholder>
          <Outlet />
        </Outletholder>
      </Contentholder>
    </Fullscreen>
  )
}

export default DashboardLayout
const Outletholder = styled.div`
  /* background-color: red; */
  width: 100%;
  display: flex;
  /* justify-content: center; */
`
const Headerholder = styled.div`
  width: calc(100%-256px);
  height: 70px;
  z-index: 50;
  position: fixed;
  top: 0;
  right: 0;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.5);
`
const Contentholder = styled.div`
  flex: 1;
  height: 100%;
  position: relative;
  overflow-x: hidden;
`
const Sidebarholder = styled.div`
  width: 256px;
  height: 100%;
  /* position: fixed; */
  top: 0;
  left: 0;
`

const Fullscreen = styled.div`
  width: 100%;
  height: 100vh;
  position: relative;
  display: flex;
  padding: 0;
  margin: 0;
`
