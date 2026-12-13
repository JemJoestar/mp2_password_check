import { useState } from "react"
import { generatePassword } from "../non-jsx-scripts/generatePassword"

export const PasswordGenerator = () => {
    const [password, setPassword] = useState("")
    const [copied, setCopied] = useState(false)
    const [passwordLength, setPasswordLength] = useState(12)

    const handleCopie = async () => {
        try {
            await navigator.clipboard.writeText(password)
            setCopied(true);
            console.log("Copie succesful")
            setTimeout(() => setCopied(false), 2000)
        } catch (e) {
            console.error(e)
        }
    }

    return (<div className="password-generator-menu menu">
        <h1>Generate strong password</h1>
        <div className="password-length-slider-box">
            <span>Password length: {passwordLength}</span>
            <input type="range" name="range" min={10} max={20} value={passwordLength} onChange={(e) => setPasswordLength(e.target.value)} />
        </div>
        <button type="button" onClick={() => setPassword(generatePassword(passwordLength))}>Generate Strong Password</button>
        {password == "" ? <></> : <div className="output-box">
            <span className="output" onClick={handleCopie}>{password}</span>
            {copied && <span className="copied-status">Copied</span>}
        </div>}
    </div>)
}