
import { useEffect, useState } from 'react';
import { Button, Card, CardBody, CardFooter, CardHeader, Container, Table } from 'reactstrap';
import { getCurrentUserDetail, isLoggedIn } from '../auth';
import { BASE_URL } from '../services/helper';
const ViewUserProfile = ({ user, updateProfileClick }) => {


    const [currentUser, setCurrentUser] = useState(null)
    const [login, setLogin] = useState(false)
    useEffect(() => {
        setCurrentUser(getCurrentUserDetail())
        setLogin(isLoggedIn())
    }, [])
    return (
        <Card className='shadow-sm card-bg1'>
            <CardHeader>
                <h5 className='text-uppercase text-center'>user Information</h5>
            </CardHeader>
            <CardBody>
                <Container className='text-center'>
                    <img
                        src={BASE_URL + '/user/image/' + user.profileImage}
                        style={{ maxWidth: '120px', maxHeight: '120px' }}
                        className="d-block mx-auto img-fluid  rounded-circle" />
                </Container>
                <Table dark responsive striped hover bordered={true} className='text-center mt-1'>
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
                                {user.name}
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
                                {user.email}
                            </td>
                        </tr>
                        <tr>
                            <td >
                                ABOUT
                            </td>
                            <td>
                                {user.about}
                            </td>
                        </tr>
                        <tr>
                            <td>
                                ROLE
                            </td>
                            <td>
                                {user?.roles?.map((role) => {
                                    return (
                                        <div key={role.id}>{role.name}</div>
                                    )
                                })}
                            </td>
                        </tr>
                    </tbody>
                </Table>
            </CardBody>
            {currentUser ? (currentUser.id == user.id) ? (
                <CardFooter className='text-center'>
                    <Button onClick={updateProfileClick} color='warning' >Update Profile</Button>
                </CardFooter>
            ) : '' : ''}
        </Card>

    )
}

export default ViewUserProfile;
