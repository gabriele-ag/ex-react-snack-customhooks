import {useState, useEffect} from "react"

function useKeyPress(targetKey) {
    const [isPressed, setPressed] = useState(false)

    useEffect(() => {
        const handleKeyDown = (e) => {
            if(e.key === targetKey) {
                setPressed(true)
            }
        }

        const handleKeyUp = (e) => {
            if(e.key === targetKey) {
                setPressed(false)
            }
        }

        document.addEventListener("keydown", handleKeyDown)
        document.addEventListener("keyup", handleKeyUp)
        return () => {
          document.removeEventListener("keydown", handleKeyDown);
          document.removeEventListener("keyup", handleKeyUp);
        };
    }, [targetKey])

    return isPressed

}

export default useKeyPress