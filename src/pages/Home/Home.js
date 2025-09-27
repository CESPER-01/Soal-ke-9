import { Link, useNavigate } from 'react-router-dom'
import style from './Home.module.css'
import Carditem from "../Carditem/Carditem";



function Home() {
    const navigate = useNavigate();
    function goToProfile() {
        navigate("/Profile")

    }
    function goToPost() {

        navigate("/Post")
    }


    return (
        <div className={style.container}>
            <h1>Home </h1>
            <div className={style.wrapper}>
                <div className={style.kotak}>link Gacor</div>


                <div className={style.kotak}>Link Murah</div>
            </div>
            <Carditem />
            <Carditem />
            <Carditem />
            






        </div >

    )
}

export default Home;