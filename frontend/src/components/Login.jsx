import { FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { useRef, useState } from 'react';
import axios from 'axios';
import './login.css';

const Login = ({ onCancel, myStorage, setCurrentUser }) => {

    const [error, setError] = useState(false);

    const namerRef = useRef();
    const passwordRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const user = {
            username: namerRef.current.value,
            password: passwordRef.current.value
        };
  
        try {
            const res = await axios.post('/api/users/login', user);
            myStorage.setItem('user', res.data.username);
            setCurrentUser(res.data.username)
            onCancel();
            setError(false);
        } catch (err) {
            setError(true);
        }
    };

    return (
        <div className="loginContainer" role="dialog" aria-label="Login">
            <div className="loginHeader">
                <div className="loginTitleGroup">
                    <div className="loginIcon" aria-hidden="true">
                        <FaMapMarkerAlt size={25} />
                    </div>
                    <div className="loginTitle">Pin It</div>
                </div>
                <button
                    className="loginClose"
                    type="button"
                    aria-label="Close login form"
                    onClick={onCancel}
                >
                    <FaTimes size={18} />
                </button>
            </div>
            <form className="loginForm" onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" ref={namerRef} />
                <input type="password" placeholder="Password" ref={passwordRef} />
                <button type="submit">Login</button>
            </form>
            {error && <span className="failure">Failed. Please try again.</span>}
        </div>
    );
}

export default Login;