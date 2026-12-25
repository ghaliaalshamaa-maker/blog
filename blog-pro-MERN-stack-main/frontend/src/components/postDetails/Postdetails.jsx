import { useParams } from "react-router-dom";
import posts from "../../dummyData"
const Postdetails=()=>{
    const {id}=useParams();
    const post=posts.find(p=>p.id===parseInt(id));
    return(
<>
</>
    );
};
export default Postdetails