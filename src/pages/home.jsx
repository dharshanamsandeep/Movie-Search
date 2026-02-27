import { useState } from "react";
import { useNavigate } from "react-router-dom";
import styles from "./styles/login.module.css"



export default function Home() {
    const [formData, setFormData] = useState({
        name: "",
        userName: "",
        email: "",
        mobile: "",
        tnc: false,
    });

    const [error, setError] = useState({
        name: false,
        userName: false,
        email: false,
        mobile: false,
    })
    const navigate = useNavigate();
    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        let error = false;
        setError((error) => { return { ...error, name: false, userName: false, email: false, mobile: false, } })
        if (formData.name.trim().length == 0) {
            setError((error) => { return { ...error, name: true } })
            error = true;
        }
        if (formData.userName.trim().length == 0) {
            setError((error) => { return { ...error, userName: true } })
            error = true;
        }
        if (formData.email.trim().length == 0) {
            setError((error) => { return { ...error, email: true } })
            error = true;
        }
        if (formData.mobile.trim().length == 0) {
            setError((error) => { return { ...error, mobile: true } })
            error = true;
        }
        if (formData.tnc === false) {
            setError((error) => { return { ...error, tnc: true } })
        }
        if (error === false) {
            navigate("/login");
        }
        else {
            return
        }

    }


    return (
        <div className={styles.loginContainer}>
            <div className={styles.image}>
                <p>Discovering new things<br /> On superapp</p>
            </div>
            <div className={styles.formContainer}>
                <form onSubmit={handleSubmit}>
                    <h2 id="title">SUPER APP</h2>
                    <input type="text" name="name" placeholder="name" onChange={handleChange} style={{border: error.name? "1px solid red":null}} value={formData.name} />
                    {error.name  && <p className={styles.error}>name is required</p> }
                    <input type="text" name="userName" placeholder="userName" onChange={handleChange} style={{border: error.name? "1px solid red":null}} value={formData.userName} />
                    {error.userName && <p className={styles.error}>username required</p> }
                    <input type="text" name="email" placeholder="email" onChange={handleChange} style={{border: error.name? "1px solid red":null}} value={formData.email} />
                    {error.email && <p className={styles.error}>email is required</p> }
                    <input type="text" name="mobile" placeholder="mobile" onChange={handleChange} style={{border: error.name? "1px solid red":null}} value={formData.mobile} />
                    {error.mobile && <p className={styles.error}>mobile is required </p> }
                    <div className={styles.check}>
                        <input type="checkbox" id="tnc" checked={formData.tnc} onChange={() => setFormData({ ...formData, tnc: !formData.tnc })} />
                        {error.mobile && <p className={styles.error}>you agree first </p> }
                        <label htmlFor="tnc">i agree to the terms and conditions</label>
                    </div>
                    <button>submit</button>
                </form>
            </div>
        </div>
    )

}