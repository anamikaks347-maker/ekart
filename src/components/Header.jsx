import React from "react";
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';
import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

function Header({cart}){
    return(
    <>
    
   <Navbar className="bg-warning">
        <Container>
          <Navbar.Brand href="#home">
           <FaShoppingCart className="text-dark me-2" size={30} />
            Ekart
          </Navbar.Brand>
         <Link to="/cart" className="btn btn-info">Cart<span className="badge bg-success ms-2">{cart.length}</span></Link>
        </Container>
      </Navbar> 
    </>
    )
}

export default Header