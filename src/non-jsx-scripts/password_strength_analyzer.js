
import { zxcvbn } from "./zxcvbn.js";

const strengthLabels = [
    "Very Weak",
    "Weak",
    "Fair",
    "Strong",
    "Very Strong"
];

export function analyzePassword(password, userInputs = []) {
    //userInputs is not done yet, mb will be added in future versions
    //needed to provide additional information about user(name, date of birth etc.), to know how strong password is

    if (!password || typeof password !== "string") {
        return null;
    }

    const result = zxcvbn.check(password, userInputs);

    const composition = {
        length: password.length,
        lowercase: /[a-z]/.test(password),
        uppercase: /[A-Z]/.test(password),
        numbers: /[0-9]/.test(password),
        special: /[^a-zA-Z0-9]/.test(password)
    };

    const patterns = result.sequence.map(match => ({
        type: match.pattern,
        token: match.token,
        guesses: match.guesses
    }));

    const estimatedEntropy =
        result.guessesLog10 * Math.log2(10);

    return {
        score: result.score,

        strength: strengthLabels[result.score],

        guesses: result.guesses,

        guessesLog10: result.guessesLog10,

        estimatedEntropy,

        crackTimes: result.crackTimes,

        feedback: {
            warning: result.feedback.warning,
            suggestions: result.feedback.suggestions
        },

        composition,

        patterns,

        calculationTime: result.calcTime
    };
}
