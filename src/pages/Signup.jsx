import { motion } from "framer-motion";
import { useState } from "react";
import { Slide, toast } from "react-toastify";
import { Button, Card, CardBody, CardFooter, CardHeader, Col, Collapse, Container, Form, FormFeedback, FormGroup, Input, Label, Row } from "reactstrap";
import Base from "../components/base";
import { signup } from "../services/user-service";

function Signup() {

    // State to track the current step of the form
    const [step, setStep] = useState(1);
    // New state to track the animation direction
    const [direction, setDirection] = useState(1);

    const [isOpen, setIsOpen] = useState(false);

    const toggle = () => setIsOpen(!isOpen);

    // Function to go to the next step
    const nextStep = () => {
        setStep(step + 1);
        setDirection(1);
    };

    // Function to go to the previous step
    const prevStep = () => {
        setStep(step - 1);
        setDirection(-1);
    };

    //store data from form
    const [data, setData] = useState({
        name: '', email: '', username: '', password: '', rpassword: '', about: ''
    });

    const [error, setError] = useState({
        errors: {}, isError: false
    });

    //reenter password error
    const [passError, setPassError] = useState({
        errors: {}, isError: false, msg: ""
    });

    //handling change
    const handleChange = (event, property) => {
        //dynamically assign value to data
        setData({ ...data, [property]: event.target.value });
    };

    const [isActive, setIsActive] = useState({
        isUpper: false,
        isDigit: false,
        is8Char: false,
        isSpecial: false,
    });

    //check password validations
    const checkPass = (e) => {
        let pass = e.target.value;

        setIsActive({
            isUpper: /[A-Z]/.test(pass),
            isDigit: /[0-9]/.test(pass),
            isSpecial: /[^A-Za-z0-9]/.test(pass),
            is8Char: (pass.length > 7),
        });
    }

    //check reentered password matches
    const checkRePass = (e) => {
        if (data.password === data.rpassword) {
            setPassError({
                errors: {},
                isError: false,
                msg: null
            });
        } else {
            setPassError({
                errors: {
                    rpassword: data.rpassword
                },
                isError: true,
                msg: "Password does not match"
            });
        }
    };

    //reset data
    const resetData = () => {
        setData({ name: '', email: '', username: '', password: '', rpassword: '', about: '' });
        setStep(1);
        setDirection(1);
    };

    //submitting the form
    const submitForm = (event) => {
        event.preventDefault();
        console.log(data);
        //pass data to server
        signup(data).then((resp) => {
            console.log(resp);
            toast.success('User is registered successfully', {
                position: "bottom-center",
                theme: "colored",
                transition: Slide
            });
            resetData();
            setError({
                error: {},
                isError: false
            });
        }).catch((error) => {
            console.log(error);
            setError({
                errors: error,
                isError: true
            });
            setStep(1);
        });
    };

    // Animation variants for the steps
    const stepVariants = {
        enter: (direction) => ({
            x: direction > 0 ? '0%' : '0%',
            opacity: 1,
            transition: { duration: 0.5 }
        }),
        exit: (direction) => ({
            x: direction > 0 ? '-50%' : '50%',
            opacity: 0,
            transition: { duration: 0.5 }
        }),
        initial: (direction) => ({
            x: direction > 0 ? '50%' : '-50%',
            opacity: 0,
            transition: { duration: 0.5 }
        })
    };

    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <motion.div
                        key="step1"
                        variants={stepVariants}
                        custom={direction}
                        initial="initial"
                        animate="enter"
                        exit="exit"
                    >
                        <FormGroup>
                            {/* name field */}
                            <Label for="name">Enter Name</Label>
                            <Input
                                type="text"
                                placeholder="Enter here...."
                                id="name"
                                bsSize="sm"
                                onChange={(e) => handleChange(e, 'name')}
                                value={data.name}
                                invalid={error.errors?.response?.data?.name ? true : false}
                                valid={(error.errors?.response?.data?.name || data.name === '') ? false : true}
                            />
                            <FormFeedback>
                                {error.errors?.response?.data?.name}
                            </FormFeedback>
                        </FormGroup>
                        <FormGroup>
                            {/* email field */}
                            <Label for="email">Enter Email</Label>
                            <Input
                                type="email"
                                placeholder="Enter here...."
                                id="email"
                                bsSize="sm"
                                onChange={(e) => handleChange(e, 'email')}
                                value={data.email}
                                invalid={error.errors?.response?.data?.email ? true : false}
                                valid={(error.errors?.response?.data?.email || data.email === '') ? false : true}
                            />
                            <FormFeedback>
                                {error.errors?.response?.data?.email}
                            </FormFeedback>
                        </FormGroup>
                        {/* username field */}
                        <FormGroup>
                            <Label for="username">Enter Username</Label>
                            <Input
                                type="text"
                                placeholder="Enter here...."
                                id="username"
                                bsSize="sm"
                                onChange={(e) => handleChange(e, 'username')}
                                value={data.username}
                                invalid={error.errors?.response?.data?.username ? true : false}
                                valid={(error.errors?.response?.data?.username || data.username === '') ? false : true}
                            />
                            <FormFeedback>
                                {error.errors?.response?.data?.username}
                            </FormFeedback>
                        </FormGroup>
                    </motion.div>
                );
            case 2:
                return (
                    <motion.div
                        key="step2"
                        variants={stepVariants}
                        custom={direction}
                        initial="initial"
                        animate="enter"
                        exit="exit"
                    >
                        {/* password field */}
                        <FormGroup>
                            <Label for="password">Enter Password</Label>
                            <Input
                                type="password"
                                placeholder="Enter here...."
                                id="password"
                                bsSize="sm"
                                onChange={(e) => handleChange(e, 'password')}
                                onKeyUp={(e) => checkPass(e)}
                                onFocus={toggle}
                                onBlur={toggle}
                                value={data.password}
                                invalid={error.errors?.response?.data?.password ? true : false}
                                valid={(error.errors?.response?.data?.password || data.password === '') ? false : true}
                            />
                            <FormFeedback>
                                {error.errors?.response?.data?.password}
                            </FormFeedback>
                            <Collapse isOpen={isOpen}>
                                <Card color="info">
                                    <CardBody className="password-policies">
                                        <div className={
                                            `policy-length ${isActive.is8Char ? 'success' : ''}`
                                        }>
                                            Password must have 8 Characters
                                        </div>
                                        <div className={
                                            `policy-number ${isActive.isDigit ? 'success' : ''}`
                                        }>
                                            Password must have a Number
                                        </div>
                                        <div className={
                                            `policy-uppercase ${isActive.isUpper ? 'success' : ''}`
                                        }>
                                            Password must have a UpperCase Character
                                        </div>
                                        <div className={
                                            `policy-special ${isActive.isSpecial ? 'success' : ''}`
                                        }>
                                            Password must have a Special Character
                                        </div>
                                    </CardBody>
                                </Card>
                            </Collapse>
                        </FormGroup>
                        {/* reenter password field */}
                        <FormGroup className="position-relative">
                            <Label for="rpassword">Re-enter Password</Label>
                            <Input
                                type="password"
                                placeholder="Enter here...."
                                id="rpassword"
                                bsSize="sm"
                                onChange={(e) => handleChange(e, 'rpassword')}
                                onKeyUp={(e) => checkRePass(e)}
                                value={data.rpassword}
                                invalid={passError.isError ? true : false}
                                valid={(passError.isError || data.rpassword === '') ? false : true}
                            />
                            <FormFeedback tooltip>
                                {passError.msg}
                            </FormFeedback>
                        </FormGroup>
                    </motion.div>
                );
            case 3:
                return (
                    <motion.div
                        key="step3"
                        variants={stepVariants}
                        custom={direction}
                        initial="initial"
                        animate="enter"
                        exit="exit"
                    >
                        {/* about field */}
                        <FormGroup>
                            <Label for="about">Enter About</Label>
                            <Input
                                type="textarea"
                                placeholder="Enter here...."
                                id="about"
                                bsSize="sm"
                                rows={6}
                                onChange={(e) => handleChange(e, 'about')}
                                value={data.about}
                            />
                        </FormGroup>
                        <Container className="text-center">
                            <Button color="success" type="submit">
                                Register
                            </Button>
                        </Container>
                    </motion.div>
                );
            default:
                return null;
        }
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
                    <Col sm={{ size: 6, offset: 3 }}>
                        <Card color="warning" outline style={{ minHeight: '375px', overflow: "hidden" }} className="shadow-lg card-bg1">
                            <CardHeader className="bg-warning">
                                <h5>Fill information to register.....!</h5>
                            </CardHeader>
                            <CardBody className="d-flex flex-column">
                                {/* signup form */}
                                <Form onSubmit={step === 3 ? submitForm : (e) => e.preventDefault()}>
                                    {/* Wrap the form fields with AnimatePresence */}

                                    {renderStep(step)}
                                </Form>
                            </CardBody>
                            <CardFooter className="d-flex justify-content-between bg-warning">
                                {step > 1 ? (
                                    <Button color="secondary" onClick={prevStep}>
                                        Previous
                                    </Button>
                                ) : (
                                    // Empty div to keep the space for alignment
                                    <div></div>
                                )}
                                {step < 3 ? (
                                    <Button color="primary" onClick={nextStep}>
                                        Next
                                    </Button>
                                ) : (
                                    <div>
                                        <Button color="dark" type="reset" className="ms-2" onClick={resetData}>
                                            Reset
                                        </Button>
                                    </div>
                                )}
                            </CardFooter>
                        </Card>
                    </Col>
                </Row>
            </motion.div>
        </Base>
    )
}

export default Signup;