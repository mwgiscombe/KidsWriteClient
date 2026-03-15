import React from 'react'
import { Container, Row, Col, Accordion } from 'react-bootstrap'
import RegisterGroup from '../components/RegisterGroup'

function GroupRegistration() {
  return (
    <div>
        <Container>
            <Row>
                <Col md={6}>
                <h1>Register Your Group Today!</h1>
                <h3>How it works:</h3>
                
                <Accordion>
      <Accordion.Item eventKey="0">
        <Accordion.Header>Register Your Group!</Accordion.Header>
        <Accordion.Body>
          Fill out the form to register. You'll be charged based on number of spots you request. 
          <h3>Are you a nonprofit?</h3>
          We support our nonprofit partners! Reach out to us for special pricing.
        </Accordion.Body>
      </Accordion.Item>

      <Accordion.Item eventKey="1">
        <Accordion.Header>Enroll your group members</Accordion.Header>
        <Accordion.Body>
         After registering, enter details for your group members!
        </Accordion.Body>
      </Accordion.Item>
    
      <Accordion.Item eventKey="2">
        <Accordion.Header>Users sign in and start creating and earning!</Accordion.Header>
        <Accordion.Body>
         After registering, enter details for your group members!
        </Accordion.Body>
      </Accordion.Item>

      

    </Accordion>
                
                </Col>
                <Col md={6}>
                    <RegisterGroup />
                </Col>
            </Row>
        </Container>
      
    </div>
  )
}

export default GroupRegistration

