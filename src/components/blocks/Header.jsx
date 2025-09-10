import React from 'react'
import styled from 'styled-components'
import { FiMenu } from "react-icons/fi";
import { IoSearchOutline, IoSunnyOutline, IoNotificationsOutline } from "react-icons/io5";
import { CgProfile } from "react-icons/cg";

const Header = () => {
  return (
    <Container>
      <Wrapper>
        <Left>
          <FiMenu color='#5b6b79' size={25} style={{cursor: "pointer"}}/>
          <IoSearchOutline color='#5b6b79' size={25} style={{cursor: "pointer", marginLeft: "40px"}}/>
        </Left>

        <Right>
          <IoSunnyOutline color='#5b6b79' size={25} style={{cursor: "pointer"}}/>
          <IoNotificationsOutline color='#5b6b79' size={25} style={{cursor: "pointer", marginLeft: "40px"}}/>
          <CgProfile color='#5b6b79' size={25} style={{cursor: "pointer", marginLeft: "40px"}}/>
        </Right>
      </Wrapper>
    </Container>
  )
}

export default Header
const Right = styled.div`
  display: flex;
  align-items: center;
`
const Left = styled.div`
  display: flex;
  align-items: centr;
`
const Wrapper = styled.div`
  width: calc(100% - 50px);
  height: 100%;
  /* background-color: #fff; */
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-right: 20px;
  padding-left: 20px;
`

const Container = styled.div`
  width: 100%;
  height: 70px;
  display: flex;
  justify-content: flex-end;
`
