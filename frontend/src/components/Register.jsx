import { FaMapMarkerAlt, FaTimes } from 'react-icons/fa';
import { useRef, useState } from 'react';
import axios from 'axios';
import './register.css';

const Register = ({ onCancel }) => {

    const [success, setSuccess] = useState(false);
    const [error, setError] = useState(false);

    const namerRef = useRef();
    const emailRef = useRef();
    const passwordRef = useRef();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newUser = {
            username: namerRef.current.value,
            email: emailRef.current.value,
            password: passwordRef.current.value
        };
  
        try {
            await axios.post('/api/users/register', newUser);
            setSuccess(true);
            setError(false);
        } catch (err) {
            setSuccess(false);
            setError(true);
        }
    };

    return (
        <div className="registerContainer" role="dialog" aria-label="Register">
            <div className="registerHeader">
                <div className="registerTitleGroup">
                    <div className="registerIcon" aria-hidden="true">
                        <FaMapMarkerAlt size={25} />
                    </div>
                    <div className="registerTitle">Pin It</div>
                </div>
                <button
                    className="registerClose"
                    type="button"
                    aria-label="Close register form"
                    onClick={onCancel}
                >
                    <FaTimes size={18} />
                </button>
            </div>
            <form className="registerForm" onSubmit={handleSubmit}>
                <input type="text" placeholder="Username" ref={namerRef} />
                <input type="email" placeholder="Email" ref={emailRef} />
                <input type="password" placeholder="Password" ref={passwordRef} />
                <button type="submit">Register</button>
            </form>
            {success && <span className="success">Successful. You can login now!</span>}
            {error && <span className="failure">Failed. Please try again.</span>}
        </div>
    );
}

export default Register;