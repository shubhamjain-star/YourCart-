import { Outlet } from "react-router-dom";
import CustomNavbar from '../components/layout/CustomNavbar'
import CustomFooter from '../components/layout/CustomFooter'

export default function Mainlayout(){
    return (
        <>
            <CustomNavbar/>
            <main>
                <Outlet/>
            </main>
            <CustomFooter/>
        </>
    )
}