import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { toast } from "react-toastify";
import { Card, CardBody, CardImg, Col, Container, Placeholder, PlaceholderButton, Row } from "reactstrap";
import { getCurrentUserDetail } from "../../auth";
import AddPost from "../../components/AddPost";
import Base from "../../components/base";
import Post from "../../components/Post";
import { deletePostService, loadPostUserWise } from "../../services/post-service";


const Dashboard = () => {

    const [postContent, setPostContent] = useState({
        content: [],
        totalPages: '',
        totalElements: '',
        pageSize: '',
        lastPage: false,
        pageNumber: ''
    });

    const [currentPage, setCurrentPage] = useState(0);
    useEffect(() => {
        changePage(currentPage)
    }, [currentPage]);

    const changePage = (pageNumber = 0, pageSize = 5) => {
        loadPostUserWise(getCurrentUserDetail().userId, pageNumber, pageSize).then(data => {
            setPostContent({
                content: [...postContent.content, ...data.content],
                totalPages: data.totalPages,
                totalElements: data.totalElements,
                pageSize: data.pageSize,
                lastPage: data.lastPage,
                pageNumber: data.pageNumber
            });
            console.log(data);
        }).catch(error => {
            console.log(error);
            toast.error("Error in loading posts");
        });
    };

    const changePageInfinite = () => {
        console.log("page changed")
        setCurrentPage(currentPage + 1)
    }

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

    return (
        <Base>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
            >
                <AddPost />
                <h1 className='my-3 text-center'>Posts Count : ({postContent?.totalElements})</h1>
                <InfiniteScroll
                    dataLength={postContent.content.length}
                    next={changePageInfinite}
                    hasMore={!postContent.lastPage}
                    loader={
                        <Row>
                            <Col md={{ size: 8, offset: 2 }} className="my-3">
                                <Card
                                    style={{
                                        width: '18rem'
                                    }}
                                >
                                    <CardImg
                                        alt="Card image cap"
                                        src="https://picsum.photos/id/135/318/180?grayscale&blur=10"
                                        top
                                        width="100%"
                                    />
                                    <CardBody>
                                        <Placeholder
                                            animation="wave"
                                            tag={function noRefCheck() { }}
                                        >
                                            <Placeholder xs={8} />
                                        </Placeholder>
                                        <Placeholder
                                            animation="wave"
                                            tag={function noRefCheck() { }}
                                        >
                                            <Placeholder xs={12} />
                                            <Placeholder xs={7} />
                                        </Placeholder>
                                        <PlaceholderButton xs={8} />
                                    </CardBody>
                                </Card>
                            </Col>
                        </Row>
                    }
                    endMessage={
                        <Container className="text-center p-3">
                            <h4>Yay! You have seen it all</h4>
                        </Container>
                    }>
                    <Container className="px-5">
                        {postContent?.content.map((post) => {
                            return (
                                <Post post={post} key={post.postId} deletePost={deletePost} />
                            )
                        })}
                    </Container>
                </InfiniteScroll>
            </motion.div>
        </Base>
    )
}

export default Dashboard;