"use client"

import { useEffect, useId, useRef, useState } from "react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

interface AnimatedGridPatternProps {
    width?: number;
    height?: number;
    x?: number;
    y?: number;
    strokeDasharray?: any;
    numSquares?: number;
    className?: string;
    maxOpacity?: number;
    duration?: number;
    repeatDelay?: number;
    colors?: string[];
}

export function AnimatedGridPattern({
    width = 60,
    height = 60,
    x = -1,
    y = -1,
    strokeDasharray = 0,
    numSquares = 50,
    className,
    maxOpacity = 0.5,
    duration = 4,
    repeatDelay = 0.5,
    colors = ["#10b981", "#34d399", "#6ee7b7", "#059669"], // Shades of emerald/green
    ...props
}: AnimatedGridPatternProps) {
    const id = useId()
    const containerRef = useRef<SVGSVGElement>(null)
    const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
    const [squares, setSquares] = useState<Array<{ id: number; pos: [number, number]; color: string }>>([])

    // Helper to get grid positions
    const getPos = () => {
        return [
            Math.floor((Math.random() * dimensions.width) / width),
            Math.floor((Math.random() * dimensions.height) / height),
        ] as [number, number]
    }

    // Generate initial random squares
    const generateSquares = (count: number) => {
        return Array.from({ length: count }, (_, i) => ({
            id: i,
            pos: getPos(),
            color: colors[Math.floor(Math.random() * colors.length)],
        }))
    }

    // Set observer for container dimensions
    useEffect(() => {
        if (!containerRef.current) return

        const resizeObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                })
            }
        })

        resizeObserver.observe(containerRef.current)

        return () => resizeObserver.disconnect()
    }, [])

    // Update squares when dimensions change
    useEffect(() => {
        if (dimensions.width && dimensions.height) {
            setSquares(generateSquares(numSquares))
        }
    }, [dimensions, numSquares])

    // Interval to randomly update squares
    useEffect(() => {
        const interval = setInterval(() => {
            setSquares(prev => {
                if (prev.length === 0) return prev;
                const newSquares = [...prev];
                // Pick a random square to update and give it a new position
                const index = Math.floor(Math.random() * newSquares.length);
                newSquares[index] = {
                    ...newSquares[index],
                    pos: getPos(),
                    color: colors[Math.floor(Math.random() * colors.length)]
                };
                return newSquares;
            });
        }, (duration * 1000) / numSquares); // Update rate based on duration and number of squares

        return () => clearInterval(interval);
    }, [duration, numSquares, dimensions]);


    return (
        <svg
            ref={containerRef}
            aria-hidden="true"
            className={cn(
                "pointer-events-none absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30",
                className,
            )}
            {...props}
        >
            <defs>
                <pattern
                    id={id}
                    width={width}
                    height={height}
                    patternUnits="userSpaceOnUse"
                    x={x}
                    y={y}
                >
                    <path
                        d={`M.5 ${height}V.5H${width}`}
                        fill="none"
                        strokeDasharray={strokeDasharray}
                    />
                </pattern>
            </defs>
            <rect width="100%" height="100%" strokeWidth={0} fill={`url(#${id})`} />

            <svg x={x} y={y} className="overflow-visible">
                {squares.map((sq) => (
                    <motion.rect
                        initial={{ opacity: 0 }}
                        animate={{ opacity: maxOpacity }}
                        transition={{
                            duration,
                            repeat: Infinity,
                            repeatType: "reverse",
                            ease: "easeInOut",
                            repeatDelay,
                        }}
                        width={width - 2}
                        height={height - 2}
                        x={sq.pos[0] * width + 1}
                        y={sq.pos[1] * height + 1}
                        fill={sq.color}
                        strokeWidth="0"
                        key={`${sq.id}-${sq.pos[0]}-${sq.pos[1]}`}
                    />
                ))}
            </svg>
        </svg>
    )
}
