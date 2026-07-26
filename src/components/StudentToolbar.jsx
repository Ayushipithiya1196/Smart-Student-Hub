import React from "react";
import "../styles/StudentToolbar.css";

import {
FiSearch,
FiFilter
} from "react-icons/fi";

function StudentToolbar(){

return(

<div className="toolbar">

<div className="search-box">

<FiSearch/>

<input
placeholder="Search student..."
/>

</div>

<div className="toolbar-right">

<button className="filter-btn">

<FiFilter/>

Department

</button>

</div>

</div>

);

}

export default StudentToolbar;