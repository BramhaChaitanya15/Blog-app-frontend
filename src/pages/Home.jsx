import { motion } from "framer-motion";
import { useContext, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { Card, CardBody, CardImg, CardText, CardTitle, Col, Container, Row } from "reactstrap";
import Base from "../components/base";
import Post from "../components/Post";
import userContext from "../context/userContext";
import { BASE_URL } from "../services/helper";
import { deletePostService, getAllPosts } from "../services/post-service";

function Home() {
    const [postContent, setPostContent] = useState({
        content: [], totalPages: '', totalElements: '', pageSize: '', lastPage: false, pageNumber: ''
    });
    const user = useContext(userContext);
    useEffect(() => {
        //load all posts
        getAllPosts(0, 6, '').then((data) => {
            setPostContent({
                content: [...postContent.content, ...data.content],
                totalPages: data.totalPages,
                totalElements: data.totalElements,
                pageSize: data.pageSize,
                lastPage: data.lastPage,
                pageNumber: data.pageNumber
            });
        }).catch((error) => {
            console.log(error);
        });
    }, []);

    function deletePost(post) {
        //going to delete post
        console.log(post)

        deletePostService(post.postId).then(res => {
            console.log(res);
            toast.success("post is deleted..");
            let newPostContents = postContent.content.filter(p => p.postId != post.postId);
            setPostContent({ ...postContent, content: newPostContents });

        }).catch(error => {
            console.log(error);
            toast.error("error in deleting post");
        });
    }

    const stripHtmlTags = (htmlString) => {
        const div = document.createElement("div");
        div.innerHTML = htmlString;
        return div.textContent || div.innerText || "";
    };

    const getExcerpt = (htmlString, maxLength = 100) => {
        const plainText = stripHtmlTags(htmlString);
        if (plainText.length <= maxLength) {
            return plainText;
        }
        return plainText.substring(0, maxLength) + "......";
    };
    const excerpt = getExcerpt(postContent?.content[0]?.content, 100);

    return (
        <Base>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
            >
                {/* Hero Section */}
                <div className="text-center my-5">
                    <h1 className="display-4 fw-bold">Welcome to My Blog</h1>
                    <p className="lead text-muted">Insights, tutorials, and stories about web development</p>
                </div>
                <h6 className="text-center p-2">Welcome : {user.user?.data?.name}</h6>
                {/* Featured Post */}
                <Card className="mb-5 shadow border-0 card-bg1 text-center">
                    <Row className="g-0">
                        <Col md="4">
                            <CardImg
                                src={BASE_URL + '/posts/image/' + postContent?.content[0]?.imageName}
                                alt="Featured Post"
                                style={{  maxHeight: '230px', width: 'auto' }}
                                className="img-fluid rounded-start"
                            />
                        </Col>
                        <Col md="8">
                            <CardBody>
                                <CardTitle tag="h3" className="fw-bold">{postContent?.content[0]?.title}</CardTitle>
                                <CardText>
                                    {excerpt}
                                </CardText>
                                <Link className='btn btn-warning' to={'/post/' + postContent?.content[0]?.postId}>Read More</Link>
                            </CardBody>
                        </Col>
                    </Row>
                </Card>

                {/* Recent Posts */}
                <h2 className="mb-4">Recent Posts</h2>
                <Container>
                    <Row>
                        {postContent?.content?.map((post) => (
                            <Col md="4" className="my-3">
                                <Post post={post} key={post.postId} deletePost={deletePost} />
                            </Col>
                        ))}
                    </Row>
                </Container>
            </motion.div>
        </Base>
    )
}

export default Home;