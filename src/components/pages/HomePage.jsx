import { useNavigate } from "react-router-dom"
import { RiContactsBook2Fill } from "react-icons/ri";
import styled from "styled-components"
function randomColor() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r},${g}, ${b} )`
}
const Header = styled.header`
    width:100%;
    height:50px;
    background-color:${randomColor()};
    display:flex;
    justify-content:space-between;
    align-items:center;
`
const Button = styled.button`
    width:120px;
    height:30px;
    border:none;
    border-radius:8px;
    background-color:${randomColor()};
    color:${randomColor()};
`
const TitleHeader = styled.h3`
  font-family: "BBH Bartle", sans-serif;
  font-weight: 400;
  color:${randomColor()};
  display: flex;
  align-items: center;
  gap: 10px;
`
const Wrapper = styled.div`
width:100%;
display:flex;
height:100vh;
flex-direction:column;
background-size: cover; 
background-repeat: no-repeat;
justify-content: center;
background-position: center;
gap:15px;
background-image:url("https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTkyMmpmbmhpbjdjYmxya21ucWx6ZGVrbHlpZHJmNHdpbzVwZWUyOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MEjG5NXKKS68LvGIP2/giphy.gif");
`
const Title = styled.h1`
  font-family: 'Poppins', sans-serif;
  font-size: 4rem;
  font-weight: 700;
  color: #fff;
  text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
  text-align: center;
  margin:0 auto;
`
const SubTitle = styled(Title)`
color:${randomColor()};
`
export const HomePage = () => {
    const navigate = useNavigate()
    return (
        <>
            <Header>
                <TitleHeader>ContactsBook <RiContactsBook2Fill /></TitleHeader>
                <div style={{ gap: 20, display: "flex" }}>
                    <Button onClick={() => navigate("/login")}>Login</Button>
                    <Button onClick={() => navigate("/register")}>Register</Button>
                </div>
            </Header>
            <Wrapper>
                <Title>Welcome to the ContactsBook</Title>
                <SubTitle>Before to add contacts you need to register or login</SubTitle>
            </Wrapper>
        </>
    )
}