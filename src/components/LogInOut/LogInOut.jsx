import React  from 'react';
import styled from 'styled-components';

  function LogInOut() {
    const [isLoggedIn,  setIsLoggedIn] = React.useState(false);

    const loggedState = () => setIsLoggedIn(!isLoggedIn);

    return (
      <>
        <Wrapper>
          <Card>
            <Button onClick={(loggedState)}>
            {isLoggedIn ? "Log Out" : "Log In"}
            </Button>
            <p>{isLoggedIn ? "You are logged in" : "You are logged out"}</p>
          </Card>
        </Wrapper>
      </>
    );
  }

  const Wrapper = styled.div`
    display: flex;
    height: 100vh;
    width: 100vw;
    justify-content: center;
    align-items: center;
  `;

  const Button = styled.button`
	  background: hsl(45deg 100% 50%);
	  color: hsl(0deg 0% 0%);
	  padding: 20px 20px;
	  border-radius: 8px;
	  border: none;
	  font-size: 1.5rem;
      font-weight: 900;
	  cursor: pointer;
  `;
 
  const Card = styled.div`
  display: flex;
  flex-direction: column;
  height: 500px;
  width: 350px;
  background: hsl(0deg 0% 100%);;
  justify-content: center;
  align-items: center;
  box-shadow: 5px 5px 15px 0px hsl(0deg 0% 83%), -5px -5px 15px 0px hsl(0deg 0% 83%);
  `;

export default LogInOut;