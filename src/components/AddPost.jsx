import JoditEditor from 'jodit-react';
import { useEffect, useMemo, useRef, useState } from "react";
import { Bounce, Slide, toast } from 'react-toastify';
import { Button, Card, CardBody, CardTitle, Container, Form, FormGroup, Input, Label } from "reactstrap";
import { getCurrentUserDetail } from '../auth';
import { loadAllCategories } from "../services/category-service";
import { createPost, uploadPostImage } from "../services/post-service";

const AddPost = () => {

    const [post, setPost] = useState({
        title: '', content: '', categoryId: -1
    });

    const [image, setImage] = useState(null);

    const [categories, setCategories] = useState([]);
    const [user, setUser] = useState([]);

    //jodit editor configs
    const editor = useRef(null);
    const [content, setContent] = useState('');
    const config = useMemo(
        () => ({
            placeholder: 'Start Typing...',
            toolbarButtonSize: 'xsmall',
            buttons: 'bold,italic,underline,strikethrough,eraser,' +
                '|,undo,redo,|,ul,ol,font,fontsize,paragraph,lineHeight,' +
                'superscript,subscript,spellcheck,|,cut,copy,paste,selectall,' +
                'copyformat,|,table,link,symbols,brush,|,find,source,' +
                'fullsize,preview,|,indent,outdent,left',
        }),[]
    );

    //setting dynamic categories
    useEffect(() => {
        setUser(getCurrentUserDetail());
        loadAllCategories().then((data) => {
            setCategories(data);
        }).catch((error) => {
            console.log(error);
        });
    }, []);

    //field change handle
    const fieldChanged = (event) => {
        setPost({ ...post, [event.target.name]: event.target.value });
    };
    const postContentChange = (event) => {
        setPost({ ...post, 'content': event });
    };

    //reset posts data
    const resetPost = () => {
        setPost({ title: '', content: '', categoryId: -1 });
        setContent('');
    };

    //create post function
    const submitPost = (event) => {
        event.preventDefault();
        if (post.title === '') {
            toast.warn('Please enter a Title for the blog...', {
                position: "bottom-center",
                theme: "colored",
                autoClose: 1500,
                transition: Slide,
            }); return;
        }
        if (post.content === '') {
            toast.warn('Please enter some Content for the blog...', {
                position: "bottom-center",
                theme: "colored",
                autoClose: 1500,
                transition: Slide,
            }); return;
        }
        if (post.categoryId === -1) {
            toast.warn('Please select one Category...', {
                position: "bottom-center",
                theme: "colored",
                autoClose: 1500,
                transition: Slide,
            }); return;
        }

        //submit the form on server
        post['userId'] = user.userId;
        createPost(post).then((data) => {
            resetPost();
            uploadPostImage(image, data.postId).then((data) => {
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
            toast.success('Post created successfully', {
                position: "bottom-center",
                autoClose: 2000,
                theme: "colored",
                transition: Slide,
            });
        }).catch((error) => {
            toast.error('Some error occured', {
                position: "bottom-center",
                autoClose: 2000,
                theme: "colored",
                transition: Bounce,
            });
        });
    };

    //file upload
    const handleFileChange = (event) => {
        console.log(event.target.files[0]);
        setImage(event.target.files[0]);
    };

    return (
        <Card className='card-bg1'>
            <CardTitle className="bg-warning text-center">
                <h4>Whats on your mind?</h4>
            </CardTitle>
            <CardBody>
                <Form onSubmit={submitPost}>
                    {/* post title field */}
                    <FormGroup>
                        <Label for="title">Post Title</Label>
                        <Input type="text"
                            placeholder="Enter here...."
                            id="title"
                            name='title'
                            onChange={fieldChanged}
                            value={post.title} />
                    </FormGroup>
                    {/* post category field */}
                    <FormGroup>
                        <Label for="categoryId">Post Category</Label>
                        <Input type="select"
                            id="categoryId"
                            name='categoryId'
                            value={post.categoryId}
                            onChange={fieldChanged}>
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
                        <Input type='file' id='image' onChange={handleFileChange} />
                    </FormGroup>
                    {/* post content field */}
                    <FormGroup>
                        <Label for="content">Post Content</Label>
                        <JoditEditor
                            id='content'
                            ref={editor}
                            value={content}
                            config={config}
                            tabIndex={1}
                            onBlur={newContent => setContent(newContent)}
                            onChange={postContentChange}
                        />
                    </FormGroup>
                    <Container className="text-center">
                        <Button color="success" type="submit" className="ms-2">Post</Button>
                        <Button color="dark" type="reset" className="ms-2" onClick={resetPost}>Reset</Button>
                    </Container>
                </Form>
            </CardBody>
        </Card>
    )
}

export default AddPost