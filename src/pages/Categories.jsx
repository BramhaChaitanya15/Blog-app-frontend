import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { Card, CardBody, CardImg, Col, Container, Placeholder, PlaceholderButton, Row } from "reactstrap";
import Base from "../components/base";
import CategorySideMenu from "../components/CategorySideMenu";
import Post from "../components/Post";
import { loadPostCategoryWise } from "../services/post-service";

function Categories() {

    const [postContent, setPostContent] = useState({
        content: [],
        totalPages: '',
        totalElements: '',
        pageSize: '',
        lastPage: false,
        pageNumber: ''
    });

    const { categoryId } = useParams();

    const [currentPage, setCurrentPage] = useState(0)

    useEffect(() => {
        console.log("loading posts")
        console.log(currentPage)
        changePage(currentPage)

    }, [currentPage]);

    const changePage = (pageNumber = 0, pageSize = 5) => {
        console.log(categoryId)
        loadPostCategoryWise(categoryId, pageNumber, pageSize).then(data => {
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
                <Container className="mt-3">
                    <Row>
                        <Col md={2} className="pt-5">
                            <CategorySideMenu />
                        </Col>
                        <Col md={10}>
                            <h1>Blogs Count ( {postContent?.totalElements} )</h1>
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
                                <Container>
                                    <Row>
                                        {
                                            postContent?.content && postContent?.content?.map((post) => {
                                                return (
                                                    <Col md={{ size: 10, offset: 1 }} key={post.postId} className="my-3">
                                                        <Post deletePost={deletePost} key={post.postId} post={post} />
                                                    </Col>
                                                )
                                            })
                                        }
                                        {postContent?.content?.length <= 0 ? <h1>No post in this category</h1> : ''}
                                    </Row>
                                </Container>
                            </InfiniteScroll>
                        </Col>
                    </Row>
                </Container>
            </motion.div>
        </Base>
    );
}

export default Categories;