import React from 'react'
import styled from 'styled-components'
import { IoIosArrowForward, IoMdArrowUp, IoMdArrowDown } from "react-icons/io";
import img from "../assets/snip1.png"
import img2 from "../assets/snip2.png"
import img3 from "../assets/snip3.png"
import img4 from "../assets/snip4.png"
import Chartcomponent from '../components/ui/Chartcomponent';

const Home = () => {
  return (
    <Container>
      <Wrapper>
        <Titleholder>
          <h3>Dashboard-active</h3>
          <Subtitleholder>
            <p>Home</p>
            <IoIosArrowForward color='#5b6b79' size={16} style={{marginLeft: "10px", marginTop: "3px"}}/>
            <p style={{marginLeft: "10px"}}>Dashboard</p>
            <IoIosArrowForward color='#5b6b79' size={16} style={{marginLeft: "10px", marginTop: "3px"}}/>
            <p style={{marginLeft: "10px"}}>Dashboard-active</p>
          </Subtitleholder>
        </Titleholder>

        <Cardsholder>
            <Card>
              <Left>
                <h4>Total Revenue</h4>
                <h2>$847,290</h2>
                <Down>
                  <IoMdArrowUp size={20} color='#adadad'/>
                  <p>+12.5% from last month</p>
                </Down>
              </Left>
              <Right>
                <img src={img} alt="" />
              </Right>
            </Card>
            <Card2>
              <Left>
                <h4>Active Users</h4>
                <h2>24,689</h2>
                <Down>
                  <IoMdArrowUp size={20} color='#adadad'/>
                  <p>+8.2% from last week</p>
                </Down>
              </Left>
              <Right>
                <img src={img2} alt="" />
              </Right>
            </Card2>
            <Card3>
              <Left>
                <h4>Orders</h4>
                <h2>1,847</h2>
                <Down>
                  <IoMdArrowDown size={20} color='#adadad'/>
                  <p>-2.1% from yesterday</p>
                </Down>
              </Left>
              <Right>
                <img src={img3} alt="" />
              </Right>
            </Card3>
            <Card4>
              <Left>
                <h4>Conversion Rate</h4>
                <h2>3.47%</h2>
                <Down>
                  <IoMdArrowUp size={20} color='#adadad'/>
                  <p>+0.3% from last month</p>
                </Down>
              </Left>
              <Right>
                <img src={img4} alt="" />
              </Right>
            </Card4>
        </Cardsholder>

        <Chartcomponent />
      </Wrapper>
    </Container>
  )
}

export default Home
const Right = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
`
const Down = styled.div`
  display: flex;
  align-items: center;
  /* margin-top: 8px; */
  p{
    font-size: 12px;
    margin-left: 7px;
    color: #adadad;
  }
`
const Left = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 10px;
  h2{
    font-size: 27px;
    color: #fff;
    font-weight: 400;
    padding: 0;
    margin: 0;
  }
  h4{
    font-size: 15px;
    color: #fff;
    font-weight: 400;
    margin: 0;
    padding-bottom: 5px;
  }
`
const Card = styled.div`
  width: 22%;
  padding-top: 12px;
  padding-bottom: 8px;
  padding-left: 15px;
  padding-right: 15px;
  background-color: #4680FF;
  display: flex;
  align-items: center;
  justify-content: space-between;
`
const Card2 = styled.div`
  width: 22%;
  padding-top: 12px;
  padding-bottom: 8px;
  padding-left: 15px;
  padding-right: 15px;
  background-color: #00BCD4;
  display: flex;
  align-items: center;
`
const Card3 = styled.div`
  width: 22%;
  padding-top: 12px;
  padding-bottom: 8px;
  padding-left: 15px;
  padding-right: 15px;
  background-color: #4CAF50;
  display: flex;
  align-items: center;
`
const Card4 = styled.div`
  width: 22%;
  padding-top: 12px;
  padding-bottom: 8px;
  padding-left: 15px;
  padding-right: 15px;
  background-color: #4680FF;
  display: flex;
  align-items: center;
`
const Cardsholder = styled.div`
  display: flex;
  width: 100%;
  align-items: center;
  margin-top: 13px;
  justify-content: space-between;
`
const Subtitleholder = styled.div`
  display: flex;
  align-items: center;
  margin-top: -25px;
  p{
    font-size: 17px;
    color: #888;
    padding: 0;
  }
`
const Titleholder = styled.div`
  display: flex;
  flex-direction: column;
  h3{
    font: 14px;
    font-weight: 500;
    color: #1d2630;
    padding: 0;
  }
`
const Wrapper = styled.div`
  width: 100%;
  /* background-color: #fff; */
  /* padding-top: 20px; */
  padding-bottom: 20px;
  display: flex;
  flex-direction: column;
`
const Container = styled.div`
  width: 100%;
  padding-left: 20px;
  padding-top: 20px;
  padding-bottom: 32px;
  /* margin-top: 70px; */
  display: flex;
  justify-content: flex-end;
`