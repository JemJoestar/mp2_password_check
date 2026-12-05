import { asciiSymbols } from "./asciiGroups"

export const generatePassword = (length = 12) => {
    let generatedPassword = "";
    const asciiGroups = [asciiSymbols.LOWERCASE, asciiSymbols.UPPERCASE, asciiSymbols.DIGITS, asciiSymbols.SPECIAL_SYMBOLS]

    for (let i = 0; i < length; i++) {
        const chosenGroupNumber = Math.floor(Math.random() * 4)
        generatedPassword += asciiGroups[chosenGroupNumber][Math.floor(Math.random() * (asciiGroups[chosenGroupNumber].length))]
    }
    return generatedPassword

}