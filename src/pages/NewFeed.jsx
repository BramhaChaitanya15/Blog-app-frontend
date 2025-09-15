import { motion } from "framer-motion";
import { Col, Row } from "reactstrap";
import Base from "../components/base";
import CategorySideMenu from "../components/CategorySideMenu";
import Feed from "../components/Feed";


function NewFeed() {
    return (
        <Base>
            <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.5 }}
            >
                <Row>
                    <Col md={2} className="pt-5">
                        <CategorySideMenu />
                    </Col>
                    <Col md={10}>
                        <Feed />
                    </Col>
                </Row>
            </motion.div>
        </Base>
    )
}

export default NewFeed;