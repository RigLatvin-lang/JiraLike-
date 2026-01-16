import { useRouteError } from "react-router-dom";

export default function NotFoundPage(){
    const error = useRouteError();
    console.error(error);
    return(
        <div>
            <h1>
                Oops! An error occured
            </h1>
        </div>
    )
}