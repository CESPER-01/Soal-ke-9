import React from "react";
import styles from "./Carditem.module.css";




function Carditem() {
  return (
    <div className={styles.card}>
      <img
        src="lokal host.jpg"
        alt="Foto"
        className={styles.foto}
      />
      <div className={styles.detail}>
        <h2>Azam Ganteng</h2>
        <p><b>NIK:</b> 1234567890123456</p>
        <p><b>Alamat:</b> Jl. Mawar No. 45, Jakarta</p>
        <p><b>Tanggal Lahir:</b> 01 Januari 2000</p>
        <p><b>Pekerjaan:</b> Mahasiswa</p>
      </div>
    </div>
  );
}

export default Carditem;
