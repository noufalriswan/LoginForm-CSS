import { useState, useEffect } from "react";
import "./Login.css";
import { FaGoogle, FaApple, FaEye, FaEyeSlash } from "react-icons/fa";

import background1 from "../assets/background-image1.png";
import background2 from "../assets/background-image2.png";
import background3 from "../assets/background-image3.png";

const slides = [
    { image: background1, title: "Capturing Moments,", subtitle: "Creating Memories" },
    { image: background2, title: "Explore Nature,", subtitle: "Find Your Peace" },
    { image: background3, title: "Adventure Awaits,", subtitle: "Live Every Journey" },
];

const SLIDE_DURATION = 6000;

export default function Login() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [showPassword, setShowPassword] = useState(false);

    // Restarts whenever the slide changes, so clicking a dot resets the timer.
    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length);
        }, SLIDE_DURATION);
        return () => clearTimeout(timer);
    }, [currentSlide]);

    return (
        <div className="login-page">
            <div className="blob blob-1" />
            <div className="blob blob-2" />
            <div className="blob blob-3" />

            <div className="login-container">
                <div className="left-panel">
                    {slides.map((slide, index) => (
                        <img
                            key={index}
                            src={slide.image}
                            alt=""
                            className={`left-image ${currentSlide === index ? "active" : ""}`}
                        />
                    ))}
                    <div className="left-overlay" />

                    <div className="left-content">
                        <h2 key={currentSlide}>
                            <span>{slides[currentSlide].title}</span>
                            <span className="accent">{slides[currentSlide].subtitle}</span>
                        </h2>
                        <div className="slider">
                            {slides.map((_, index) => (
                                <button
                                    type="button"
                                    key={currentSlide === index ? `active-${currentSlide}` : index}
                                    className={currentSlide === index ? "active" : ""}
                                    style={{ "--duration": `${SLIDE_DURATION}ms` }}
                                    onClick={() => setCurrentSlide(index)}
                                    aria-label={`Show slide ${index + 1}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                <div className="right-panel">
                    <h1>Create an account</h1>
                    <p className="subtitle">
                        Already have an account? <a href="/">Log in</a>
                    </p>
                    <form onSubmit={(e) => e.preventDefault()}>
                        <div className="name-group">
                            <input type="text" placeholder="First name" />
                            <input type="text" placeholder="Last name" />
                        </div>
                        <input type="email" placeholder="Email" />
                        <div className="password-box">
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                            />
                            <button
                                type="button"
                                className="eye-icon"
                                onClick={() => setShowPassword((v) => !v)}
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </button>
                        </div>
                        <label className="checkbox">
                            <input type="checkbox" />
                            <span>
                                I agree to the <a href="/">Terms &amp; Conditions</a>
                            </span>
                        </label>
                        <button type="submit" className="create-btn">
                            Create account
                        </button>
                        <div className="divider">
                            <span>Or register with</span>
                        </div>
                        <div className="social-buttons">
                            <button type="button">
                                <FaGoogle /> Google
                            </button>
                            <button type="button">
                                <FaApple /> Apple
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
