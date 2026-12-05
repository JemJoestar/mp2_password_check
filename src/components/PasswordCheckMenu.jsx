import { useState } from "react";
import { analyzePassword } from "../non-jsx-scripts/password_strength_analyzer";

export const PasswordCheckMenu = () => {
    const [password, setPassword] = useState("");
    let canBeDispayed = true
    const passwordCheckResult = analyzePassword(password)

    if (!passwordCheckResult) {
        canBeDispayed = false
    }

    return (<div className="password-input-menu menu">
        <h1 className="title">Check your password</h1>
        <input type="text" className="password-input" onInput={(input) => setPassword(input.target.value)} />

        <span>Password Score: {canBeDispayed && passwordCheckResult.score}</span>

        <span>Strength level: {canBeDispayed && passwordCheckResult.strength}</span>

        <span>Guesses needed: {canBeDispayed && passwordCheckResult.guesses}</span>

        <span>Entropy: {canBeDispayed && (passwordCheckResult.estimatedEntropy.toFixed(2))}</span>

        <span>Estimated Crack time(sec): {canBeDispayed && passwordCheckResult.crackTimes.offlineSlowHashingXPerSecond.display}</span>

        {canBeDispayed && passwordCheckResult.feedback.warning ? <span>
            warning: {canBeDispayed && passwordCheckResult.feedback.warning}
        </span> : <></>}

        {canBeDispayed && passwordCheckResult.feedback.suggestions.length ?
            <ul> Suggestions: {passwordCheckResult.feedback.suggestions.map((e) => (<li>{e}</li>))}</ul> :
            <></>}


    </div>)
}