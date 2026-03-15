import React from 'react'
import { Button, Container } from 'react-bootstrap'
import { useSelector } from 'react-redux'
import { useState, useEffect } from 'react'
import { fetchCurrentGroup, fetchGroups, updateGroup } from '../store/actions/groups.actions';
import RegisterGroupUsers from './RegisterGroupUsers';
import GroupRoster from './GroupRoster'
import { useRef } from "react";
import { useReactToPrint } from "react-to-print";
import { useDispatch } from 'react-redux';

function Step1(){
    const currentGroup = useSelector((state) => state.group.currentGroup)
    return(
        <>
        <h2>Step 1: Add Users</h2>
        <h5>Your group has {currentGroup.spots - currentGroup.enrolled} seats available</h5>
        <p>Add the required info for each participant</p>
        <RegisterGroupUsers />
        </>)
    }

    // function Step2(){
    //     const currentGroup = useSelector((state) => state.group.currentGroup)
    //     return(
    //         <>
    //         <h2>Step 2: Enter Group Shipping Address:</h2>
            
    //         </>)
    //     }

        function Step2(){
            const currentGroup = useSelector((state) => state.group.currentGroup)
            return(
                <>
                <h2>Step 3: Print out materials for parents:</h2>
                <h4>...coming soon...</h4>
                
                </>)
            }

            const Step3 = React.memo(function Step3() {
                const printRef = useRef();
              
                const handlePrint = useReactToPrint({
                    contentRef: printRef,
                  });
                return (
                  <>
                  <h2>Step 4: Have students login and start creating!</h2>
                    <h5>It may be a good idea to print out your user's info to make logging in for the first time easier. Note that students may change their username 1 time. They may reset their password. As group leader, you can also edit the user's password in case they forget (we know how kids are!)</h5>
                    <div ref={printRef}>
                      <GroupRoster />
                    </div>
              
                    <Button onClick={handlePrint}>Print Roster</Button>
                  </>
                );
                
                })

function GroupSetup() {
    const [step, setStep] = useState(1);
    const dispatch = useDispatch()

    const currentGroup = useSelector((state) => state.group.currentGroup)
    const steps = {
        1: Step1,
        2: Step2,
        3: Step3,
        
        
      };
      
      const CurrentStep = steps[step];

    
      function finish(){
        dispatch(updateGroup(currentGroup._id, updates))
      }

      const updates={
        firstTime: false
      }
       

  
  return (
    <Container className='setupWrapper'>
        <div className='setupStep shadow rounded bg-light p-4 my-5 justify-content-center align-items-center text-center'>
          <h1>Welcome, {currentGroup.name}!</h1>
                    <h2>It looks like you're new here. Let me help you get started.</h2> <hr />
           <CurrentStep /> 

           
          <div className='d-flex flex-row justify-content-between'> {step > 1 && <Button onClick={() => setStep(step - 1)}>Back</Button>}
           {step < 4
  ? <Button onClick={() => setStep(step + 1)}>Next</Button>
  : <Button onClick={finish}>Finish!</Button>
}</div>


        </div>
        
      
    </Container>
  )
}

export default GroupSetup
