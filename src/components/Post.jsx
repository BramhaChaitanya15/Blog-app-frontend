import { useContext, useEffect, useState } from "react";
import { FaTrashAlt } from "react-icons/fa";
import { GrUpdate } from "react-icons/gr";
import { Link } from 'react-router-dom';
import { Button, Card, CardBody, CardText, CardTitle } from 'reactstrap';
import { getCurrentUserDetail, isLoggedIn } from "../auth";
import userContext from "../context/userContext";
import { BASE_URL } from '../services/helper';

function Post({ post = { postId: 0, title: "Post Title", content: "Post Content" }, deletePost }) {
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
    const excerpt = getExcerpt(post.content, 100);

    const userContextData = useContext(userContext);
    const [user, setUser] = useState(null);
    const [login, setLogin] = useState(null);
    useEffect(() => {
        setUser(getCurrentUserDetail());
        setLogin(isLoggedIn());
        console.log(userContextData.user.login);
    }, []);

    return (
        <Card className="border-0 shadow-sm h-100 my-3 text-center card-bg1">
            <img
                alt="Card"
                src={BASE_URL + '/posts/image/' + post.imageName}
                height="200"
                width="300"
                className="d-block mx-auto my-2"
            />
            <CardBody>
                <CardTitle tag="h5">{post.title}</CardTitle>
                <CardText>
                    {excerpt}
                </CardText>
                <Link className='btn btn-dark' to={'/post/' + post.postId}>Read More</Link>
                {userContextData.user.login && (user && (user.userId === post.user.userId ?
                    <>
                        <Button onClick={(event) => deletePost(post)} className="ms-2" color="danger">
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <FaTrashAlt style={{ marginRight: '5px' }} />
                                <span>Delete</span>
                            </div>
                        </Button>
                        <Button tag={Link} to={`/user/update-blog/${post.postId}`} className="ms-2" color="warning">
                            <div style={{ display: 'flex', alignItems: 'center' }}>
                                <GrUpdate style={{ marginRight: '5px' }} />
                                <span>Update</span>
                            </div>
                        </Button>
                    </>
                    : ''))}
            </CardBody>
        </Card>
    )
}

export default Post;