import "../App.css"
import { PasswordCheckMenu } from "./PasswordCheckMenu";
import { PasswordGenerator } from "./PasswordGenerator";

export const App = () => {
    return (
        <div className="main-box">
            <PasswordCheckMenu />
            <PasswordGenerator />
        </div>
    );
}