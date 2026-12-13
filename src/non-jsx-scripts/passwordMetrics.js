export const passwordMetrics = [
  {
    name: "Password Score",
    explain: "A numeric rating from 0 to 4 indicating overall password strength (0 = very weak, 4 = very strong). It serves as a quick summary for developers to set minimum security requirements."
  },
  {
    name: "Strength level",
    explain: "A human-readable text label corresponding to the numeric score (Weak, Fair, Strong etc.). It translates the technical score into a clear status for the end user."
  },
  {
    name: "Guesses needed",
    explain: "The estimated number of attempts an attacker would need to crack the password using smart guessing techniques. This is the core metric calculated by the algorithm based on detected patterns."
  },
  {
    name: "Entropy",
    explain: "The password's unpredictability measured in bits (log2 of guesses needed). Higher bit values mean exponentially greater resistance to brute-force and dictionary attacks."
  },
  {
    name: "Estimated Crack time(sec)",
    explain: "The projected time in seconds it would take to guess the password."
  },
  {
    name: "Warning",
    explain: "A direct message explaining the main vulnerability found in the password (e.g., 'This is a top-10 common password' or 'Dates are often easy to guess'). It is empty if no major flaws are detected."
  },
  {
    name: "Suggestions",
    explain: "Actionable advice provided to help the user make their password stronger (e.g., 'Add another word or two' or 'Avoid repeated words and characters')."
  }
];