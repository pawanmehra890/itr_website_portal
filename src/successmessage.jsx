"use client"

import { useEffect, useState } from "react"
import { ArrowRight, Check } from "lucide-react"
import Lottie from "lottie-react"

import sussanimation from '../Animation - 1750590072255.json'
export default function SuccessPage() {
    const [showContent, setShowContent] = useState(false)

    useEffect(() => {
        // Delay showing content for animation effect
        const timer = setTimeout(() => {
            setShowContent(true)
        }, 500)

        return () => clearTimeout(timer)
    }, [])

    // Lottie animation data for confetti with flowers
    const confettiAnimation = {
        v: "5.7.4",
        fr: 30,
        ip: 0,
        op: 120,
        w: 1920,
        h: 1080,
        nm: "Confetti Animation",
        ddd: 0,
        assets: [],
        layers: [
            {
                ddd: 0,
                ind: 1,
                ty: 4,
                nm: "Confetti",
                sr: 1,
                ks: {
                    o: { a: 0, k: 100 },
                    r: {
                        a: 1,
                        k: [
                            { i: { x: [0.833], y: [0.833] }, o: { x: [0.167], y: [0.167] }, t: 0, s: [0] },
                            { t: 120, s: [360] },
                        ],
                    },
                    p: {
                        a: 1,
                        k: [
                            { i: { x: 0.833, y: 0.833 }, o: { x: 0.167, y: 0.167 }, t: 0, s: [960, 100, 0] },
                            { t: 120, s: [960, 980, 0] },
                        ],
                    },
                    a: { a: 0, k: [0, 0, 0] },
                    s: { a: 0, k: [100, 100, 100] },
                },
                ao: 0,
                shapes: [
                    {
                        ty: "gr",
                        it: [
                            {
                                ty: "rc",
                                d: 1,
                                s: { a: 0, k: [20, 8] },
                                p: { a: 0, k: [0, 0] },
                                r: { a: 0, k: 4 },
                            },
                            {
                                ty: "fl",
                                c: { a: 0, k: [0.3, 0.6, 1, 1] },
                                o: { a: 0, k: 100 },
                            },
                        ],
                    },
                ],
                ip: 0,
                op: 120,
                st: 0,
            },
        ],
    }

    const handleOpenEmail = () => {
        // Open default email client
        window.location.href = "mailto:"
    }

    return (
        <div className="min-h-screen  bg-gray-50 relative overflow-hidden flex items-center justify-center">
            {/* Animated Confetti Background */}
            <div className="absolute inset-0 pointer-events-none">
                {/* Create multiple confetti pieces */}

            </div>

            {/* Main Content */}
            <div
                className={`text-center shadow-2xl p-10 rounded-2xl z-10 transition-all duration-1000 ${showContent ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
            >
                <div className="mb-8 flex justify-center">
                    <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-bounce">
                        <div className="">
                            <Lottie animationData={sussanimation} loop={false} />
                        </div>

                    </div>
                </div>
                {/* Success Icon */}


                {/* Success Message */}
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Successfully Submitted</h1>

                <p className="text-gray-600 mb-8 text-lg">Check for you email for further details</p>

                {/* Open Email Button */}

                <button
                    type="submit"
                    className="w-full flex justify-center items-center text-white  p-2 G-blue-bg text-blue rounded-sm cursor-pointer"
                >

                    Open Email
                    <ArrowRight className="w-5 h-5" />


                </button>
            </div>
        </div>
    )
}

// Individual confetti piece component
function ConfettiPiece({ delay = 0 }) {
    const [position, setPosition] = useState({
        x: Math.random() * 100,
        y: -10,
        rotation: Math.random() * 360,
        color: getRandomColor(),
        shape: getRandomShape(),
        size: Math.random() * 15 + 8,
    })

    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsAnimating(true)
        }, delay)

        return () => clearTimeout(timer)
    }, [delay])

    useEffect(() => {
        if (!isAnimating) return

        const animationDuration = 3000 + Math.random() * 2000
        const startTime = Date.now()

        const animate = () => {
            const elapsed = Date.now() - startTime
            const progress = elapsed / animationDuration

            if (progress < 1) {
                setPosition((prev) => ({
                    ...prev,
                    y: -10 + 110 * progress,
                    rotation: prev.rotation + 2,
                    x: prev.x + Math.sin(progress * Math.PI * 4) * 0.5,
                }))
                requestAnimationFrame(animate)
            } else {
                // Reset animation
                setTimeout(() => {
                    setPosition((prev) => ({
                        ...prev,
                        x: Math.random() * 100,
                        y: -10,
                        rotation: Math.random() * 360,
                        color: getRandomColor(),
                        shape: getRandomShape(),
                        size: Math.random() * 15 + 8,
                    }))
                    setIsAnimating(true)
                }, Math.random() * 2000)
            }
        }

        animate()
    }, [isAnimating])

    return (
        <div
            className="absolute pointer-events-none transition-all duration-100 ease-linear"
            style={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                transform: `rotate(${position.rotation}deg)`,
                width: `${position.size}px`,
                height: `${position.size}px`,
            }}
        >
            {position.shape === "flower" ? (
                <FlowerShape color={position.color} />
            ) : position.shape === "circle" ? (
                <div className="w-full h-full rounded-full" style={{ backgroundColor: position.color }} />
            ) : (
                <div className="w-full h-full rounded-sm" style={{ backgroundColor: position.color }} />
            )}
        </div>
    )
}

// Flower shape component
function FlowerShape({ color }) {
    return (
        <div className="relative w-full h-full">
            {/* Flower petals */}
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={index}
                    className="absolute w-2 h-4 rounded-full"
                    style={{
                        backgroundColor: color,
                        transformOrigin: "center bottom",
                        transform: `rotate(${index * 60}deg) translateY(-50%)`,
                        left: "50%",
                        top: "50%",
                        marginLeft: "-4px",
                    }}
                />
            ))}
            {/* Flower center */}
            <div
                className="absolute w-2 h-2 rounded-full left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2"
                style={{ backgroundColor: "#FFF59D" }}
            />
        </div>
    )
}

// Helper functions
function getRandomColor() {
    const colors = [
        "#FF6B6B",
        "#4ECDC4",
        "#45B7D1",
        "#96CEB4",
        "#FFEAA7",
        "#DDA0DD",
        "#98D8C8",
        "#F7DC6F",
        "#BB8FCE",
        "#85C1E9",
        "#F8C471",
        "#82E0AA",
        "#F1948A",
        "#85C1E9",
        "#D7BDE2",
    ]
    return colors[Math.floor(Math.random() * colors.length)]
}

function getRandomShape() {
    const shapes = ["flower", "circle", "rectangle"]
    return shapes[Math.floor(Math.random() * shapes.length)]
}
