import {useState, useEffect} from "react"

function useCustomPointer(content) {
    const [position, setPosition] = useState({x:0, y: 0})

    useEffect(() => {
        const handleMousePosition = (e) => {
            setPosition({ x: e.clientX, y: e.clientY})
        }

        document.addEventListener("mousemove", handleMousePosition)

        return () => document.removeEventListener("mousemove", handleMousePosition)
    }, [])

    return (
        <div style={{
            position: "fixed",
            top: position.y,
            left: position.x,
            transform: "translate(-50%, -50%)",
            pointerEvents: "none",
            cursor: "none",
        }}>
            
            {content}

        </div>

    )

}

export default useCustomPointer