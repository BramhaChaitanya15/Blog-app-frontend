import CustomNavbar from "./CustomNavbar";

const Base = ({ title = "blog website", children }) => {
    return (
        <div>
            {/* navbar */}
            <CustomNavbar color="warning" expand="md" fixed="top" className="bg-warning w-100 shadow px-3" />
            <div className="container" style={{ paddingTop: '75px', paddingBottom: '75px' }}>
                {children}
            </div>
            {/* Footer
            <footer className="text-center py-4 mt-5 border-top fixed-bottom">
                <p className="mb-0 text-muted">&copy; {new Date().getFullYear()} My Blog Website. All Rights Reserved.</p>
            </footer> */}
        </div>
    );
};

export default Base;