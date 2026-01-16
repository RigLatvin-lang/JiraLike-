import Header from "./components/Header";
import "./Styles/ProjectPageStyles.css";

function ProjectPage() {
    return (
        <div>
            <Header title="Project" isAuth={true} userName="User" />
        </div>
    )
}

export default ProjectPage;