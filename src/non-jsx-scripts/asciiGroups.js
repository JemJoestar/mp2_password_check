export const asciiSymbols = {
    LOWERCASE: getAsciiInRange(97, 26),
    UPPERCASE: getAsciiInRange(65, 26),
    DIGITS: getAsciiInRange(48, 10),
    SPECIAL_SYMBOLS: [...getAsciiInRange(33, 15), ...getAsciiInRange(58, 7), ...getAsciiInRange(91, 6), ...getAsciiInRange(123, 4)],
    

}

function getAsciiInRange(start, amount) {
    const asciiSymbols = Array.from({ length: amount }, (_, i) => (String.fromCharCode(start + i)))
    return asciiSymbols
}