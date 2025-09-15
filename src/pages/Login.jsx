import { motion } from "framer-motion";
import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Slide, toast } from "react-toastify";
import { Button, Card, CardBody, CardHeader, Col, Container, Form, FormGroup, Input, Label, Row } from "reactstrap";
import { doLogin } from "../auth";
import Base from "../components/base";
import userContext from "../context/userContext";
import { login } from "../services/user-service";

function Login() {

    const userContextData = useContext(userContext);

    const navigate = useNavigate();

    const [loginCredentials, setLoginCredentials] = useState({ username: '', password: '' });

    const handleChange = (event, field) => {
        setLoginCredentials({ ...loginCredentials, [field]: event.target.value });
    };

    const handleReset = () => {
        setLoginCredentials({ username: '', password: '' });
    };

    const handleLoginForm = (event) => {
        event.preventDefault();
        //validation
        if (loginCredentials.username.trim() === '' || loginCredentials.password.trim() === '') {
            toast.warn('Username and Password are required',
                {
                    position: "bottom-center",
                    theme: "colored",
                    autoClose: 2000,
                    transition: Slide,
                });
            return;
        }
        //submit data to backend for login
        login(loginCredentials).then((jwtTokenData) => {
            //save data to local storage
            doLogin(jwtTokenData, () => {
                console.log(localStorage.getItem("data") + " save on local storage");
                //redirect to dashboard
                userContextData.setUser({
                    data: jwtTokenData.user,
                    login: true
                });
                navigate('/user/dashboard');
            });
        }).catch((error) => {
            toast.error(error.response?.data?.message,
                {
                    position: "bottom-center",
                    theme: "colored",
                    autoClose: 5000,
                    transition: Slide,
                });
        });
    };

    return (
        <Base>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
            >
                <Row>
                    <Col sm={{ size: 4, offset: 4 }}>
                        <Card color="warning" outline className="shadow-lg card-bg1">
                            <CardHeader className="bg-warning text-center">
                                <h3>Login</h3>
                            </CardHeader>
                            <CardBody>{/* Login form */}
                                <Form onSubmit={handleLoginForm}>
                                    {/* Username field */}
                                    <FormGroup>
                                        <Label for="Username">Enter Username</Label>
                                        <Input type="text"
                                            placeholder="Enter here...."
                                            id="Username"
                                            onChange={(e) => handleChange(e, 'username')}
                                            value={loginCredentials.username} />
                                    </FormGroup>
                                    {/* password field */}
                                    <FormGroup>
                                        <Label for="password">Enter Password</Label>
                                        <Input type="password"
                                            placeholder="Enter here...."
                                            id="password"
                                            onChange={(e) => handleChange(e, 'password')}
                                            value={loginCredentials.password} />
                                    </FormGroup>
                                    {/* buttons */}
                                    <Container className="text-center">
                                        <Button color="success">Login</Button>
                                        <Button color="dark" type="reset" className="ms-2" onClick={handleReset}>reset</Button>
                                    </Container>
                                </Form>
                            </CardBody>
                        </Card>
                    </Col>
                </Row>
            </motion.div>
        </Base>
    )
}

export default Login;