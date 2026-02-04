import React from 'react'
import Container from 'react-bootstrap/esm/Container'
import Navbar from 'react-bootstrap/Navbar'

const Footer = () => {
  return (
    <Navbar fixed="bottom">
    <Container fluid className='bg-primary justify-content-center'>
        <div className="p-4 text-white">
            All right reserved -    TodoApp
        </div>
    </Container>
    </Navbar>
)
}

export default Footer