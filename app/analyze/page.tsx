"use client"
import Header from "../component/Header";
import withAuth from "../hoc/authHoc";
function Analyze(){
    return(
        <>
            <Header isLoggedIn={true}/>
            Hello from main page
        </>
    )
}
export default withAuth(Analyze);