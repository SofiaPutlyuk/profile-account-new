import { loginUser } from "../../redux/thunk/ThunkLogin"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import styled from "styled-components"
function randomColor() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r},${g}, ${b} )`
}
const Container = styled.div`
width:100%;
display:flex;
height:100vh;
flex-direction:column;
background-size: cover; 
background-repeat: no-repeat;
background-position: center;
gap:15px;
background-image:url("https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExZTkyMmpmbmhpbjdjYmxya21ucWx6ZGVrbHlpZHJmNHdpbzVwZWUyOCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/MEjG5NXKKS68LvGIP2/giphy.gif");
`
const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  width: 600px;
  padding: 2rem;
  background: ${randomColor()};
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  margin: auto;
  gap: 1rem;
  height:auto;
`
const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 350px;
  padding: 2rem;
  background: ${randomColor()};
  border-radius: 15px;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  margin: auto;
  gap: 1rem;
`;
const Input = styled.input`
  padding: 0.8rem 1rem;
  border-radius: 10px;
  border: none;
  outline: none;
  font-size: 1rem;
  font-family: 'Poppins', sans-serif;
  background: ${randomColor()};
  color: #fff;
  ::placeholder {
    color: #ddd;
  }
  transition: 0.3s;
  &:focus {
    background: rgba(255, 255, 255, 0.2);
    box-shadow: 0 0 10px #0ff;
  }
`;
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
const Title = styled.h3`
  font-size: 1.5rem;   
  font-weight: 500;    
  margin-top: 0.5rem;
  opacity: 0.85;
  color:${randomColor()};
`
export const LoginPage = () => {
const dispatch = useDispatch()
const navigate = useNavigate()
    return (
        <Container>
        <Wrapper>
        <Form onSubmit={(e) => {
        e.preventDefault()
        const email = e.target.elements.email.value
        const password = e.target.elements.password.value
        dispatch(loginUser({email , password}))
        navigate("/contacts")
        }}>
            <Title>Form Login</Title>
            <label>
                Email:
                <Input type="email" name="email" placeholder="Email" />
            </label>
            <label>
                Password
                <Input type="password" name="password" placeholder="Password" />
            </label>
            <Button>Login</Button>
        </Form>
        </Wrapper>
        </Container >
    )
}