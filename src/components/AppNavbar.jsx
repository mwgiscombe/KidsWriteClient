import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useDispatch, useSelector } from 'react-redux';
import { Button } from 'react-bootstrap';
import { NavLink, useNavigate } from 'react-router-dom';
import { logoutUser } from '../store/actions/users.actions';
import { logoutGroup } from '../store/actions/groups.actions';
import axios from 'axios';

const API_URL = 'http://localhost:4002';
const homepage = 'http://localhost:5173';

function AppNavbar() {
  const navigate = useNavigate();
  const currentUser = useSelector((state) => state.user.currentUser);
  const currentGroup = useSelector((state) => state.group.currentGroup);
  const dispatch = useDispatch();

  async function logout() {
    try {
      await axios.post(`${API_URL}/users/logout`);
    } catch (error) {
      console.log(error.message);
    } finally {
      dispatch(logoutUser());
      navigate('/');
    }
  }

  async function groupLogout() {
    try {
      await axios.post(`${API_URL}/group/logout`);
    } catch (error) {
      console.log(error.message);
    } finally {
      dispatch(logoutGroup());
      navigate('/');
    }
  }

  return (
    <Navbar expand="lg" className="bg-body-white">
      <Container fluid className="px-5">
        <Navbar.Brand href={homepage} className='hw-logo-sm'>Kids<span>Write</span></Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            {currentUser || currentGroup ? (
              <>
                {currentUser && (
                  <Nav.Item className="me-2">
                    <span className="navbar-text">💰 ${currentUser.balance}</span>
                  </Nav.Item>
                )}
                <NavDropdown
                  title={currentUser ? currentUser.name : currentGroup.name}
                  id="basic-nav-dropdown"
                  align="end"
                >
                  <NavDropdown.Item
                    as={NavLink}
                    to={currentUser ? `/profile/${currentUser._id}` : '/GroupDashboard'}
                  >
                    {currentUser ? 'Profile' : 'Dashboard'}
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">My Group</NavDropdown.Item>
                  <NavDropdown.Divider />
                  {currentUser && (
                    <NavDropdown.Item onClick={logout}>Logout</NavDropdown.Item>
                  )}
                  {currentGroup && (
                    <NavDropdown.Item onClick={groupLogout}>Group Logout</NavDropdown.Item>
                  )}
                </NavDropdown>
              </>
            ) : (
              <Button as={NavLink} to='/registerGroup'>Register</Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default AppNavbar;