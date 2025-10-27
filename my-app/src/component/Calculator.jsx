import React, { useState } from "react";

export default function Calculator() {
    const [num1, setNum1] = useState(0);
    const [num2, setNum2] = useState(0);
    const [result, setResult] = useState("");

    const calculator = (operation) => {
        const n1 = parseFloat(num1);
        const n2 = parseFloat(num2);
        let res = "";

        switch (operation) {
            case "+":
                res = n1 + n2;
                break;
            case "-":
                res = n1 - n2;
                break;
            case "x":
                res = n1 * n2;
                break;
            case "/":
                res = n2 !== 0 ? n1 / n2 : "Error: Division by zero";
                break;
            default:
                res = "Invalid operation";
        }
        setResult(res);
    };

    return (
        <div
            style={{
                border: "1px solid black",
                width: "200px",
                padding: "10px",
                fontFamily: "Arial",
            }}
        >
            <input type="number" value={num1} onChange={(e) => setNum1(e.target.value)}
                style={{ width: "100%", marginBottom: "5px" }}
            />
            <input type="number" value={num2} onChange={(e) => setNum2(e.target.value)}
                style={{ width: "100%", marginBottom: "10px" }}
            />
            <div>
                <strong>Result:</strong> {result}
            </div>
            <div style={{ marginTop: "8px" }}>
                {["+", "-", "x", "/"].map((operation) => (
                    <button
                        key={operation}
                        onClick={() => calculator(operation)}
                        style={{
                            margin: "2px",
                            width: "35px",
                            height: "30px",
                            cursor: "pointer",
                        }}
                    >
                        {operation}
                    </button>
                ))}
            </div>
        </div>
    );
}