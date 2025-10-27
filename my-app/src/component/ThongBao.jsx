import { useEffect } from "react";

export default function Hello() {
    useEffect(() => {
        return () => {
            alert("Cảm ơn đã click vào thông báo");
        }
    }, []);

    return <h1>Hello</h1>
}