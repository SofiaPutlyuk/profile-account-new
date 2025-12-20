import styled from "styled-components"
function randomColor() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)
    return `rgb(${r},${g}, ${b} )`
}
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
const List = styled.li`
   list-style:none;
`
const Text = styled.p`
color:${randomColor()};
`
export const ContactsListPage = ({contacts}) => {
    return(
       <Wrapper>
        {contacts.map((elem) => (
           <List>
            <Text>Name: {elem?.name}</Text>
            <Text>Number: {elem?.number}</Text>
           </List>
        ))}
       </Wrapper>
    )
}