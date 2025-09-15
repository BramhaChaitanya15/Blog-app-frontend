import { motion } from "framer-motion";
import Base from "../components/base";
import userContext from "../context/userContext";

function Services() {
    return (
        <userContext.Consumer>
            {(user)=>(
                <Base>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50 }}
                    transition={{ duration: 0.5 }}
                >
                    <h1>Services</h1>
                    <h6 className="text-center p-2">Welcome : {user.user.loggedIn && (<>hahahaha</>)}</h6>
                </motion.div>
            </Base>
            )}
        </userContext.Consumer>
    )
}

export default Services;