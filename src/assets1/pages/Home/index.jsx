import{useRef} from 'react'



import {
Container,
TopBackground,
ContainerInputs,
InputLabel,
Input,
Button,
Form,
Title} from "./styles.js"

function Home()  {

  const inputName = useRef()
  const inputAge = useRef()
  const inputEmail = useRef() 

 function registreNewUser() {
  console.log(inputName.current.value)

 }

  return (
      <Container>
        <TopBackground>
        <img src="/jair.png" alt= 'imagem-usuários'/>

        </TopBackground>
        <Form>

    
      <Title>Cadastrar Usuário</Title>

      <ContainerInputs>
          <div>
          <InputLabel>Nome<span> *</span></InputLabel>
          <Input type='text' placeholder='Nome do usuário' ref= {inputName}/>
        </div>

        <div>
          <InputLabel>Idade<span> *</span></InputLabel>
          <Input type='number' placeholder='Idade do usuário'ref= {inputAge} />
        </div>
      

             </ContainerInputs>
        
        
        <div style={{width:'100%'}}>
          
          <InputLabel>E-mail<span> *</span></InputLabel>
          <Input type='email' placeholder='E-mail do usuário'ref={inputEmail} />
        </div>
 
      <Button type= 'Button' onClick={registreNewUser}>Cadastrar Usuário  </Button>
          </Form>
        </Container>
        
  )
}
export default Home







