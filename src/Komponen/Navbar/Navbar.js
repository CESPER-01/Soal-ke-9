import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
    return (
        <div className={styles.wrapper}>
            <nav className={styles.navbarContainer}>
                <div className={styles.brand} >MyApp</div>


                <NavLink to="/" className={styles.link}>Home</NavLink>
                <NavLink to="/profile" className={styles.link}>Profile</NavLink>
                <NavLink to="/post" className={styles.link}>Post</NavLink>
                <NavLink to="/search" className={styles.link}>Search</NavLink>
            </nav>
        </div>
    );
}

export default Navbar;

