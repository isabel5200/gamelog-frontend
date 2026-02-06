import { useState } from "react";
import { getHealth } from "../../../api/health";

export function HealthPage() {
    const [result, setResult] = useState<string>("");

    async function handlePing() {
        try {
            const data = await getHealth();
            setResult(JSON.stringify(data, null, 2));
        } catch (err) {
            setResult("Error pegándole al backend. Revisa consola/network.");
            console.error(err);
        }
    }

    return (
        <div>
            <h2>Health</h2>
            <button onClick={handlePing}>Ping backend</button>
            {result && (
                <pre style={{ marginTop: 12, padding: 12, background: "#f5f5f5" }}>
                    {result}
                </pre>
            )}
        </div>
    );
}
