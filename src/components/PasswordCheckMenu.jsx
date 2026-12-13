import { useState } from "react";
import { analyzePassword } from "../non-jsx-scripts/password_strength_analyzer";
import { passwordMetrics } from "../non-jsx-scripts/passwordMetrics";
import { InfoButton } from "./InfoButton";


export const PasswordCheckMenu = () => {
    const [password, setPassword] = useState("");
    const [isPasswordVisible, setIsPasswordVisible] = useState(false)
    const [currentExplanation, setCurrentExplanation] = useState(passwordMetrics.length)
    let canBeDispayed = true
    const passwordCheckResult = analyzePassword(password)



    if (!passwordCheckResult) {
        canBeDispayed = false
    }


    return (<div className="password-input-menu menu">

        <h1 className="title">Check your password</h1>

        <div className="password-imput-box">
            <input type={isPasswordVisible ? "text" : "password"} className="password-input" onInput={(input) => setPassword(input.target.value)} />
            <button className="password-toggle-button" onClick={(e) => setIsPasswordVisible(!isPasswordVisible)}>{isPasswordVisible ? "🐵" : "🙈"} </button>
        </div>
        <div className="metric-box">
            <InfoButton value={0} setFunction={setCurrentExplanation} />
            <span>Password Score: {canBeDispayed && passwordCheckResult.score}</span>
        </div>
        <div className="metric-box">
            <InfoButton value={1} setFunction={setCurrentExplanation} />
            <span>Strength level: {canBeDispayed && passwordCheckResult.strength}</span>
        </div>
        <div className="metric-box">
            <InfoButton value={2} setFunction={setCurrentExplanation} />
            <span>Guesses needed: {canBeDispayed && passwordCheckResult.guesses}</span>
        </div>
        <div className="metric-box">
            <InfoButton value={3} setFunction={setCurrentExplanation} />
            <span>Entropy: {canBeDispayed && (passwordCheckResult.estimatedEntropy.toFixed(2))}</span>
        </div>
        <div className="metric-box">
            <InfoButton value={4} setFunction={setCurrentExplanation} />
            <span>Estimated Crack time(sec): {canBeDispayed && passwordCheckResult.crackTimes.offlineSlowHashingXPerSecond.display}</span>
        </div>

        {canBeDispayed && passwordCheckResult.feedback.warning ? <div className="metric-box">
            <InfoButton value={5} setFunction={setCurrentExplanation} />
            <span>Warning: {canBeDispayed && passwordCheckResult.feedback.warning}
            </span> </div> : <></>}

        {canBeDispayed && passwordCheckResult.feedback.suggestions.length ?
            <div className="metric-box">
                <InfoButton value={6} setFunction={setCurrentExplanation} />
                <ul> Suggestions: {passwordCheckResult.feedback.suggestions.map((e) => (<li>{e}</li>))}</ul> </div> :
            <></>}

        {currentExplanation < passwordMetrics.length && <div className="explanation-box">
            <h3>Explanation</h3>
            <span className="name">{passwordMetrics[currentExplanation].name}</span>
            <span>{passwordMetrics[currentExplanation].explain}</span>
            <button className="close-btn" onClick={()=>setCurrentExplanation(passwordMetrics.length)}>X</button>
        </div>}


    </div>)
}