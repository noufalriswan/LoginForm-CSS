import { useState, useEffect } from "react";
import "./Login.css";
import {
    FaArrowRight,
    FaGoogle,
    FaApple,
    FaEye,
} from "react-icons/fa";

import background1 from "../assets/background-image1.png";
import background2 from "../assets/background-image2.png";
import background3 from "../assets/background-image3.png";
import backgroundVideo from "../assets/background.mp4";

export default function Login() {

    const slides = [
        {
            image: background1,
            title: "Capturing Moments,",
            subtitle: "Creating Memories"
        },
        {
            image: background2,
            title: "Explore Nature,",
            subtitle: "Find Your Peace"
        },
        {
            image: background3,
            title: "Adventure Awaits,",
            subtitle: "Live Every Journey"
        }
    ];

    const [currentSlide, setCurrentSlide] = useState(0);
    const [slideClass, setSlideClass] = useState("slide-in");

    useEffect(() => {
        const interval = setInterval(() => {
            setSlideClass("slide-out");
            setTimeout(() => {
                setCurrentSlide((prev) => (prev + 1) % slides.length);
                setSlideClass("slide-in");
            }, 500);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="login-page">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="background-video"
            >
                <source src={backgroundVideo} type="video/mp4" />
            </video>
            
            <div className="login-container">
                <div className="left-panel">
                    <img
                        src={slides[currentSlide].image}
                        alt="Background"
                        className={`left-image ${slideClass}`}
                    />

                    <div className={`left-content ${slideClass}`}>
                        <h2>
                            {slides[currentSlide].title}
                            <br />
                            {slides[currentSlide].subtitle}
                        </h2>
                        <div className="slider">
                            {slides.map((_, index) => (
                                <span
                                    key={index}
                                    className={currentSlide === index ? "active" : ""}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <div className="right-panel">
                    <h1>Create an account</h1>
                    <p>
                        Already have an account ?
                        <a href="/"> Log in</a>
                    </p>
                    <form>
                        <div className="name-group">
                            <input
                                type="text"
                                placeholder="First name"
                            />
                            <input
                                type="text"
                                placeholder="Last name"
                            />
                        </div>
                        <input
                            type="email"
                            placeholder="Email"
                        />
                        <div className="password-box">
                            <input
                                type="password"
                                placeholder="Enter your password"
                            />
                            <FaEye className="eye-icon" />
                        </div>
                        <div className="checkbox">
                            <input type="checkbox" />
                            <label>
                                I agree to the
                                <a href="/"> Terms & Conditions</a>
                            </label>
                        </div>
                        <button className="create-btn">
                            Create account
                        </button>
                        <div className="divider">
                            <span>Or register with</span>
                        </div>
                        <div className="social-buttons">
                            <button type="button">
                                <FaGoogle />
                                Google
                            </button>
                            <button type="button">
                                <FaApple />
                                Apple
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}