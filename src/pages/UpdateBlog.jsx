import { motion } from "framer-motion";
import JoditEditor from "jodit-react";
import { useContext, useEffect, useMemo, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { Bounce, Slide, toast } from "react-toastify";
import { Button, Card, CardBody, CardTitle, Container, Form, FormGroup, Input, Label } from "reactstrap";
import Base from "../components/base";
import userContext from "../context/userContext";
import { loadAllCategories } from "../services/category-service";
import { doUpdatePost, getPostById, uploadPostImage } from "../services/post-service";

function UpdateBlog() {
    //jodit editor configs
    const editor = useRef(null);
    const config = useMemo(
        () => ({
            placeholder: 'Start Typing...',
            toolbarButtonSize: 'small',
        }), []
    );
    const { postId } = useParams();
    const object = useContext(userContext);
    const [categories, setCategories] = useState([]);
    const [post, setPost] = useState(null);
    const [image, setImage] = useState(null);


    useEffect(() => {

        loadAllCategories().then((data) => {
            console.log(data)
            setCategories(data);
        }).catch(error => {
            console.log(error);
        })


        //load the blog from database
        getPostById(postId).then(data => {
            console.log(data)
            setPost({ ...data, categoryId: data.category.categoryId })
        })
            .catch(error => {
                console.log(error);
                toast.error("error in loading the blog")
            })
    }, []);

    useEffect(() => {
        console.log(post);
        if (post) {
            if (post.user.id != object.user.data.id) {
                toast.error("This is not your post !!");
            }
        }
    }, [post]);

    const handleChange = (event, fieldName) => {
        setPost({
            ...post,
            [fieldName]: event.target.value
        });
    };

    const updatePost = (event) => {
        event.preventDefault()
        doUpdatePost({ ...post, category: { categoryId: post.categoryId } }, post.postId)
            .then(res => {
                if (image) {
                    uploadPostImage(image, post.postId).then((data) => {
                        toast.success("Image Uploaded !!", {
                            position: "bottom-center",
                            autoClose: 2000,
                            theme: "colored",
                            transition: Slide
                        })
                    }).catch(error => {
                        toast.error("Error in uploading image", {
                            position: "bottom-center",
                            autoClose: 2000,
                            theme: "colored",
                            transition: Bounce
                        })
                        console.log(error)
                    });
                }
                console.log(res)
                toast.success("Post updated", {
                    position: "bottom-center",
                    autoClose: 2000,
                    theme: "colored",
                    transition: Bounce
                })
            }).catch(error => {
                console.log(error);
                toast.error("Error in updating post", {
                    position: "bottom-center",
                    autoClose: 2000,
                    theme: "colored",
                    transition: Bounce
                })
            });
    };

    //file upload
    const handleFileChange = (event) => {
        console.log(event.target.files[0]);
        setImage(event.target.files[0]);
    };

    const updateHtml = () => {
        return (
            <Card className='card-bg1'>
                <CardTitle className="bg-warning text-center">
                    <h4>Update post from here</h4>
                </CardTitle>
                <CardBody>
                    <Form onSubmit={updatePost}>
                        {/* post title field */}
                        <FormGroup>
                            <Label for="title">Post Title</Label>
                            <Input type="text"
                                placeholder="Enter here...."
                                id="title"
                                name='title'
                                value={post.title}
                                onChange={(event) => handleChange(event, 'title')}
                            />
                        </FormGroup>
                        {/* post category field */}
                        <FormGroup>
                            <Label for="categoryId">Post Category</Label>
                            <Input type="select"
                                id="categoryId"
                                name='categoryId'
                                value={post.categoryId}
                                onChange={(event) => handleChange(event, 'categoryId')}
                            >
                                <option value={-1} disabled>--select one--</option>
                                {categories?.map((category) => (
                                    <option value={category.categoryId}
                                        key={category.categoryId}>{category.categoryTitle}
                                    </option>
                                ))}
                            </Input>
                        </FormGroup>
                        {/* image upload */}
                        <FormGroup>
                            <Label for='image'>Select Post Banner</Label>
                            <Input type='file'
                                id='image'
                                onChange={handleFileChange} />
                        </FormGroup>
                        {/* post content field */}
                        <FormGroup>
                            <Label for="content">Post Content</Label>
                            <JoditEditor
                                id='content'
                                ref={editor}
                                value={post.content}
                                config={config}
                                tabIndex={1}
                                onChange={newContent => setPost({ ...post, content: newContent })}
                            />
                        </FormGroup>
                        <Container className="text-center">
                            <Button color="success" type="submit" className="ms-2">Update Post</Button>
                        </Container>
                    </Form>
                </CardBody>
            </Card>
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
                <Container>
                    {post && updateHtml()}
                </Container>
            </motion.div>
        </Base>
    )
}

export default UpdateBlog;