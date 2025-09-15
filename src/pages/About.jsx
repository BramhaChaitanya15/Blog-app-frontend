import { motion } from "framer-motion";
import {
    Card,
    CardBody,
    CardSubtitle,
    CardText,
    CardTitle,
    Col,
    Container,
    Row
} from 'reactstrap';
import Base from "../components/base";
import userContext from "../context/userContext";
// Sample author data
const authors = [
    {
        id: 1,
        name: 'Alex Johnson',
        bio: 'Alex is the founder and lead writer of this blog. With a passion for technology and years of experience, he covers the latest trends in software development.',
        image: 'https://via.placeholder.com/150', // Replace with author's image
        social: {
            twitter: '#',
            linkedin: '#'
        }
    },
    {
        id: 2,
        name: 'Maria Garcia',
        bio: 'Maria specializes in front-end development and user experience. Her articles focus on creating beautiful and accessible web interfaces.',
        image: 'https://via.placeholder.com/150', // Replace with author's image
        social: {
            twitter: '#',
            linkedin: '#'
        }
    },
    {
        id: 3,
        name: 'David Lee',
        bio: 'A data science enthusiast, David writes about machine learning, data visualization, and artificial intelligence in an easy-to-understand manner.',
        image: 'https://via.placeholder.com/150', // Replace with author's image
        social: {
            twitter: '#',
            linkedin: '#'
        }
    }
];

function About() {
    return (
        <userContext.Consumer>
            {(user) => (
                <Base>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div className="about-page">
                            {/* Hero Section */}
                            <div className="about-hero text-center d-flex align-items-center justify-content-center">
                                <Container>
                                    <h1 className="display-3">Our Story</h1>
                                    <p className="lead mt-3">Sharing knowledge and sparking conversations with every post.</p>
                                    <b>Welcome : {user.name}</b>
                                </Container>
                            </div>

                            {/* Blog Mission Section */}
                            <Container className="my-5">
                                <Row className="py-4">
                                    <Col md="6" className="d-flex align-items-center">
                                        <img src="https://via.placeholder.com/600x400" alt="Our Mission" className="img-fluid rounded shadow-sm" />
                                    </Col>
                                    <Col md="6" className="mt-4 mt-md-0">
                                        <h2 className="mb-4">Our Mission</h2>
                                        <p>
                                            We believe in the power of well-written content to inform and inspire. This blog was created to be a platform for in-depth articles, tutorials, and insights into the world of technology, creativity, and beyond. Our goal is to empower our readers by providing valuable and engaging content.
                                        </p>
                                        <p>
                                            From beginners to seasoned professionals, we strive to offer something for everyone. We cover a wide range of topics, ensuring our content is fresh, relevant, and comprehensive.
                                        </p>
                                    </Col>
                                </Row>
                            </Container>

                            {/* Meet the Authors Section */}
                            <div className="bg-light py-5">
                                <Container>
                                    <h2 className="text-center mb-5">Meet the Authors</h2>
                                    <Row>
                                        {authors.map(author => (
                                            <Col md="4" className="mb-4" key={author.id}>
                                                <Card className="text-center h-100 shadow-sm">
                                                    <img
                                                        src={author.image}
                                                        alt={author.name}
                                                        className="rounded-circle mx-auto mt-4"
                                                        style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                                                    />
                                                    <CardBody>
                                                        <CardTitle tag="h5" className="mt-3">{author.name}</CardTitle>
                                                        <CardSubtitle className="mb-2 text-muted">{author.title}</CardSubtitle>
                                                        <CardText>{author.bio}</CardText>
                                                    </CardBody>
                                                </Card>
                                            </Col>
                                        ))}
                                    </Row>
                                </Container>
                            </div>

                            {/* Contact Call to Action */}
                            <div className="about-cta text-center py-5">
                                <Container>
                                    <h2 className="mb-4">Questions or Feedback?</h2>
                                    <p className="lead">We'd love to hear from you. Get in touch with us!</p>
                                    {/* Use React Router Link or a standard button depending on your setup */}
                                    <a href="/contact" className="btn btn-lg btn-outline-light mt-3">Contact Us</a>
                                </Container>
                            </div>
                        </div>
                    </motion.div>
                </Base>
            )}
        </userContext.Consumer>
    )
}

export default About;