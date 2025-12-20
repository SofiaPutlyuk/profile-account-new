import { useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import styled from "styled-components"
export const UserMenu = () =>{
const navigate = useNavigate()
const user = useSelector(state => state.user.user)
console.log(user)
console.log(user.email)
const isLogin = useSelector(state => state.user.isLogged)
console.log(isLogin)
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
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: none;
  font-size: 1rem;
  font-weight: 600;
  font-family: 'Poppins', sans-serif;
  background: linear-gradient(90deg, #ff7e5f, #feb47b);
  color: #fff;
  cursor: pointer;
  transition: 0.3s;
  &:hover {
    transform: scale(1.05);
    box-shadow: 0 0 10px #ff7e5f;
  }
`
    return(
        <Header>
            <p>Name:{isLogin === false ? user?.user?.email : user?.email }</p>
            <Button onClick={() => navigate("/")}>Log out</Button>
        </Header>
    )
}