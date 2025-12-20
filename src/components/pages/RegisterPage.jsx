import { getUserRegister, postUserRegister } from "../../redux/thunk/ThunkRegister"
import { useEffect } from "react"
import { useDispatch } from "react-redux"
import { useNavigate } from "react-router-dom"
import styled from "styled-components"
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
const Form = styled.form`
  display: flex;
  flex-direction: column;
  width: 350px;
  padding: 2rem;
  background: rgba(0, 0, 0, 0.6); 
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
  background: rgba(255, 255, 255, 0.1);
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
const Title = styled.h3`
  font-size: 1.5rem;   
  font-weight: 500;    
  margin-top: 0.5rem;
  opacity: 0.85;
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
export const RegisterPage = () => {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    return (
        <Wrapper>
            <Form onSubmit={(e) => {
                e.preventDefault()
                const name = e.target.elements.name.value
                const email = e.target.elements.email.value
                const password = e.target.elements.password.value
                dispatch(postUserRegister({ name, email, password }))
                navigate("/contacts")
            }}>
                <Title>Form Register</Title>
                <label>
                    Name:
                    <Input type="text" name="name" placeholder="Name" />
                </label>
                <label>
                    Email:
                    <Input type="email" name="email" placeholder="Email" />
                </label>
                <label>
                    Password:
                    <Input type="password" name="password" placeholder="Password" />
                </label>
                <Button>Register</Button>
            </Form>
        </Wrapper>
    )
}