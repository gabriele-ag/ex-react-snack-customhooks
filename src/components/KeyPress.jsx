import useKeyPress from "./useKeyPress";

const KeyPress = () => {
    const isEnterPressed = useKeyPress("Enter");

    return (
        <div>
        <h1>Tieni premuto "Enter" per testare il custom hook</h1>
        <p>{isEnterPressed ? "Enter premuto! ✅" : "Aspettando input... ⌨️"}</p>
        </div>
    );
}

export default KeyPress