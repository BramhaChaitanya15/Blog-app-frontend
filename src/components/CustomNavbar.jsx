import { useContext, useEffect, useState } from 'react';
import { AiOutlineUserAdd } from "react-icons/ai";
import { CiLogin, CiLogout, CiMail } from "react-icons/ci";
import { FaDiscord, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import { GrContactInfo, GrServices } from "react-icons/gr";
import { MdOutlineDynamicFeed } from "react-icons/md";
import { RiInfoCardLine } from "react-icons/ri";
import { NavLink as ReactLink, useNavigate } from 'react-router-dom';
import {
  Collapse,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  Nav,
  Navbar,
  NavbarBrand,
  NavbarToggler,
  NavItem,
  NavLink,
  UncontrolledDropdown
} from 'reactstrap';
import { doLogout, getCurrentUserDetail, isLoggedIn } from '../auth';
import userContext from '../context/userContext';

function CustomNavbar(args) {

  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen(!isOpen);

  const [login, setLogin] = useState(false);
  const [user, setUser] = useState(undefined);

  const userContextData = useContext(userContext);


  useEffect(() => {
    setLogin(isLoggedIn());
    setUser(getCurrentUserDetail());
  }, [login]);

  const logout = () => {
    doLogout(() => {
      setLogin(false);
      userContextData.setUser({
        data: null,
        login: false
      });
      navigate('/login');
    });
  };

  return (
    <div>
      <Navbar {...args}>
        <NavbarBrand tag={ReactLink} to="/">
          <img src='/src/assets/img/Logo.png' height="30px" width="30px" />
        </NavbarBrand>
        <NavbarToggler onClick={toggle} />
        <Collapse isOpen={isOpen} navbar>
          <Nav className="me-auto" navbar>
            <NavItem>
              <NavLink tag={ReactLink} to="/feed">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <MdOutlineDynamicFeed style={{ marginRight: '5px' }} />
                  <span>New Feed</span>
                </div>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink tag={ReactLink} to="/about">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <RiInfoCardLine style={{ marginRight: '5px' }} />
                  <span>About</span>
                </div>
              </NavLink>
            </NavItem>
            <NavItem>
              <NavLink tag={ReactLink} to="/services">
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <GrServices style={{ marginRight: '5px' }} />
                  <span>Services</span>
                </div>
              </NavLink>
            </NavItem>
            <UncontrolledDropdown nav inNavbar>
              <DropdownToggle nav caret>
                More
              </DropdownToggle>
              <DropdownMenu right>
                <DropdownItem>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <CiMail style={{ marginRight: '5px' }} />
                    <span>Contact Us</span>
                  </div>
                </DropdownItem>
                <DropdownItem divider />
                <DropdownItem>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <FaYoutube style={{ marginRight: '5px' }} />
                    <span>YouTube</span>
                  </div>
                </DropdownItem>
                <DropdownItem>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <FaFacebook style={{ marginRight: '5px' }} />
                    <span>Facebook</span>
                  </div>
                </DropdownItem>
                <DropdownItem>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <FaInstagram style={{ marginRight: '5px' }} />
                    <span>Instagram</span>
                  </div>
                </DropdownItem>
                <DropdownItem>
                  <div style={{ display: 'flex', alignItems: 'center' }}>
                    <FaDiscord style={{ marginRight: '5px' }} />
                    <span>Discord</span>
                  </div>
                </DropdownItem>
              </DropdownMenu>
            </UncontrolledDropdown>
          </Nav>
          <Nav navbar>
            {
              login && (
                <>
                  <NavItem>
                    <NavLink tag={ReactLink} to="/user/profile-info">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <GrContactInfo style={{ marginRight: '5px' }} />
                        <span>Profile Info</span>
                      </div>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink tag={ReactLink} to="/user/dashboard">{user.name}</NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink tag={ReactLink} onClick={logout}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <CiLogout style={{ marginRight: '5px' }} />
                        <span>Logout</span>
                      </div>
                    </NavLink>
                  </NavItem>
                </>
              )
            }
            {
              !login && (
                <>
                  <NavItem>
                    <NavLink tag={ReactLink} to="/signup">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <AiOutlineUserAdd style={{ marginRight: '5px' }} />
                        <span>Signup</span>
                      </div>
                    </NavLink>
                  </NavItem>
                  <NavItem>
                    <NavLink tag={ReactLink} to="/login">
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <CiLogin style={{ marginRight: '5px' }} />
                        <span>Login</span>
                      </div>
                    </NavLink>
                  </NavItem>
                </>
              )
            }
          </Nav>
        </Collapse>
      </Navbar>
    </div>
  );
}

export default CustomNavbar;