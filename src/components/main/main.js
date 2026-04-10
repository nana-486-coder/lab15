import "./main.css"
import {Section} from "../Footer/mcomps/section/section";
import {Article} from "../Footer/mcomps/article/article";
import {Aside} from "../Footer/mcomps/aside/aside";

export default function Main() {
    return (
        <div className="main">
            <Section />
            <Article />
            <Aside />
        </div>
    );
}
