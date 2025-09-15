import { motion } from "framer-motion";
import { useContext, useEffect, useRef, useState } from "react";
import { FaPencil } from "react-icons/fa6";
import { toast } from "react-toastify";
import { Button, Card, CardBody, CardFooter, CardHeader, Col, Container, Form, Input, Row, Table } from "reactstrap";
import Base from "../../components/base";
import ViewUserProfile from "../../components/ViewUserProfile";
import userContext from "../../context/userContext";
import { BASE_URL } from "../../services/helper";
import { getUser, updateUser, uploadUserImage } from "../../services/user-service";

export const ProfileInfo = () => {

    const object = useContext(userContext);

    const [user, setUser] = useState({});

    const [updateFlag, setUpdateFlag] = useState(false);

    const [formData, setFormData] = useState({});

    const [image, setImage] = useState(null);

    useEffect(() => {
        console.log(object?.user?.data?.userId)
        getUser(object?.user?.data?.userId).then(data => {
            console.log(data);
            setUser({ ...data });
        }).catch((error) => {
            console.log(error);
        });
    }, []);

    useEffect(() => {
        setFormData({
            ...user
        });
    }, [user]);

    const toggleUpdateFlag = (value) => {
        setUpdateFlag(value);
    };

    //show update profile
    const showUpdateProfile = () => {
        toggleUpdateFlag(true);
    };

    //show view profile
    const showViewProfile = () => {
        toggleUpdateFlag(false);
    };

    const fileInputRef = useRef(null);
    const submitRef = useRef(null);

    const handleButtonClick = () => {
        fileInputRef.current.click();
    };

    const handleSubmitClick = () => {
        submitRef.current.click();
    };

    const handleFileChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            console.log('Selected file:', file);
            setImage(file);
        }
    };

    const handleSubmit = (event) => {
        event.preventDefault();
        console.log(formData);
        updateUser(user.userId, formData).then((data) => {
            console.log(data);
            toast.success("profile updated");
            showViewProfile();
            if (image) {
                uploadUserImage(image, user.userId).then((data) => {
                    toast.success('image uploaded');
                }).catch((error) => {
                    console.log(error);
                    toast.error('error in uploading image');
                });
            }
        }).catch((error) => {
            console.log(error);
            toast.error("something went wrong!");
        });

    };

    const handleFormDataChange = (event, field) => {
        setFormData({ ...formData, [field]: event.target.value });
    };

    /*  view user profile */
    const userView = () => {
        return (
            <ViewUserProfile updateProfileClick={showUpdateProfile} user={user} />
        );
    };


    const viewUserProfile = () => {
        return (
            <div>
                {user ? userView() : 'Loading user Data...'}
            </div>
        );
    };

    const updateUserProfile = () => {
        return (
            <>
                {/* display form */}
                <Row>
                    <Col>
                        <Card className='shadow-lg card-bg2'>
                            <CardHeader>
                                <h3 className="text-center text-uppercase">User Information</h3>
                            </CardHeader>
                            <CardBody>
                                <Container className="text-center my-1">
                                    <img
                                        src={BASE_URL + '/user/image/' + user.profileImage}
                                        style={{ maxWidth: '120px', maxHeight: '120px' }}
                                        className="d-block mx-auto my-2 img-fluid  rounded-circle" />
                                    <Button color="primary" onClick={handleButtonClick}>
                                        <div style={{ display: 'flex', alignItems: 'center' }}>
                                            <FaPencil style={{ marginRight: '5px' }} />
                                            <span>Choose Image</span>
                                        </div>
                                    </Button>
                                </Container>
                                <Table dark responsive striped hover bordered={true} className='text-center'>
                                    <tbody>
                                        <tr>
                                            <td >
                                                BLOGGER ID
                                            </td>
                                            <td>
                                                {user.userId}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td >
                                                NAME
                                            </td>
                                            <td>
                                                <Input
                                                    type='text'
                                                    value={formData.name}
                                                    onChange={(e) => handleFormDataChange(e, 'name')} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td >
                                                USERNAME
                                            </td>
                                            <td>
                                                {user.username}
                                            </td>
                                        </tr>
                                        <tr>
                                            <td >
                                                USER EMAIL
                                            </td>
                                            <td>
                                                <Input
                                                    type='text'
                                                    value={formData.email}
                                                    onChange={(e) => handleFormDataChange(e, 'email')} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td >
                                                ABOUT
                                            </td>
                                            <td>
                                                <Input
                                                    type='textarea'
                                                    value={formData.about}
                                                    onChange={(e) => handleFormDataChange(e, 'about')} />
                                            </td>
                                        </tr>
                                        <tr>
                                            <td>
                                                ROLE
                                            </td>
                                            <td>
                                                {user.roles?.map((role) => {
                                                    return (
                                                        <div key={role.id}>{role.name}</div>
                                                    )
                                                })}
                                            </td>
                                        </tr>
                                    </tbody>
                                </Table>
                            </CardBody>
                            <CardFooter className='text-center'>
                                <Button className="ms-2" color='success' onClick={handleSubmitClick}>Update Profile</Button>
                                <Button className="ms-2" color='secondary' onClick={showViewProfile}>Cancel</Button>
                            </CardFooter>
                        </Card>
                    </Col>
                </Row>
                {/* original form */}
                <Form onSubmit={handleSubmit} hidden >
                    <Input name="name" value={formData.name} onChange={(e) => handleFormDataChange(e, 'name')} />
                    <Input name="email" value={formData.email} onChange={(e) => handleFormDataChange(e, 'email')} />
                    <Input name="about" value={formData.about} onChange={(e) => handleFormDataChange(e, 'about')} />
                    <Input name="username" value={formData.username} onChange={(e) => handleFormDataChange(e, 'username')} />
                    <Input
                        type="file"
                        innerRef={fileInputRef}
                        onChange={handleFileChange}
                    />
                    <Button type="submit" innerRef={submitRef}></Button>
                </Form>
            </>
        );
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
                    <Col md={{ size: 6, offset: 3 }}>
                        <Container>
                            {updateFlag ? updateUserProfile() : viewUserProfile()}
                        </Container>
                    </Col>
                </Row>
            </motion.div>
        </Base>
    )

}

export default ProfileInfo