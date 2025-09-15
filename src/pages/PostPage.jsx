import { motion } from "framer-motion";
import parse from "html-react-parser";
import { useEffect, useState } from "react";
import { FaComment } from "react-icons/fa";
import { Link, useParams } from "react-router-dom";
import { Slide, toast } from "react-toastify";
import { Button, Card, CardBody, CardText, Col, Container, Input, Row } from "reactstrap";
import { getCurrentUserDetail, isLoggedIn } from "../auth";
import Base from "../components/base";
import { BASE_URL } from "../services/helper";
import { createComment, getPostById } from "../services/post-service";

function PostPage() {

    const { postId } = useParams();
    const [postData, setPostData] = useState(null);

    const [user, setUser] = useState(undefined);

    const [comment, setComment] = useState({
        content: ''
    })

    useEffect(() => {

        //get current user
        setUser(getCurrentUserDetail());

        //load post data from databese
        getPostById(postId).then((data) => {
            setPostData(data);
        }).catch((error) => {
            console.log(error);
            toast.error("something went wrong");
        });
    }, []);

    const printDate = (number) => {
        return new Date(number).toLocaleString();
    };

    const submitComment = () => {

        if (!isLoggedIn()) {
            toast.error("Need to login first !!")
            return
        }

        if (comment.content.trim() === '') {
            return
        }
        createComment(comment, postData.postId, user.userId)
            .then(data => {
                toast.success("comment added ..", {
                    position: "bottom-center",
                    theme: "colored",
                    autoClose: 2000,
                    transition: Slide,
                })
                setPostData({
                    ...postData,
                    comments: [...postData.comments, data.data]
                })
                setComment({
                    content: ''
                })
            }).catch(error => {
                console.log(error);
            })
    }

    return (
        <Base>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
            >
                <Container>
                    <Link to="/feed">feed</Link>/{(postData) && (<Link>{postData.title}</Link>)}
                    <Row>
                        <Col md="12">
                            <Card className="shadow-lg card-bg1">

                                {(postData) && (
                                    <CardBody>
                                        <CardText>
                                            Posted By <b>{postData?.user?.name}</b> on <b>{printDate(postData.addedDate)}</b>
                                        </CardText>
                                        <CardText>
                                            <span className="text-muted">{postData.category.categoryTitle}</span>
                                        </CardText>
                                        <CardText>
                                            {postData.title}
                                        </CardText>
                                        {(postData.imageName !== "default.png") && (
                                            <Container className="text-center">
                                                <img
                                                    alt="Card image cap"
                                                    src={BASE_URL + '/posts/image/' + postData.imageName}
                                                    className="mx-auto"
                                                    width='300'
                                                />
                                            </Container>
                                        )}
                                        <CardText>{parse(postData.content)}</CardText>
                                    </CardBody>
                                )}
                            </Card>
                        </Col>
                    </Row>
                    <Container className="my-4">
                        <Row>
                            <Col md={{ size: 10, offset: 1 }}>
                                <Card className="card-bg2 p-2">
                                    <Card className="bg-transparent px-4">
                                        <h3>
                                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                                <FaComment style={{ marginRight: '5px' }} />
                                                <span>Comments ({postData ? postData.comments.length : 0})</span>
                                            </div>
                                        </h3>
                                    </Card>
                                    {postData?.comments && [...postData.comments].reverse().map((c, index) => (
                                        <Card className="border-0 bg-transparent my-1" key={index}>
                                            <CardBody>
                                                <Row>
                                                    <Col md='1'>
                                                        <img
                                                            src={BASE_URL + '/user/image/' + c.user.profileImage}
                                                            alt="Profile picture"
                                                            className="rounded-circle"
                                                            style={{ width: '50px', height: '50px', objectFit: 'cover' }}
                                                        />
                                                    </Col>
                                                    <Col>
                                                        <Row>
                                                            <CardText><b>{c.user.name}</b></CardText>
                                                        </Row>
                                                        <Row>
                                                            <CardText>{c.content}</CardText>
                                                        </Row>
                                                    </Col>
                                                </Row>
                                            </CardBody>
                                        </Card>
                                    ))}
                                </Card>
                                <Card className="text-center card-bg2">
                                    <CardBody>
                                        <Input
                                            type='textarea'
                                            placeholder='Enter comment here....'
                                            value={comment.content}
                                            onChange={(event) => setComment({ content: event.target.value })}
                                        />
                                        <Button onClick={submitComment} className="mt-2">Submit</Button>
                                    </CardBody>
                                </Card>
                            </Col>
                        </Row>
                    </Container>
                </Container>
            </motion.div>
        </Base>
    )
}

export default PostPage;