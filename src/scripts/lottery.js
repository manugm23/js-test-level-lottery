import { validateUserNumber } from "./validate.js";
import { random1to10 } from "./random.js";

export function lottery(userInput) {

    const userNumber = validateUserNumber(userInput);
    const randomNumber = random1to10();
    const isWin = userNumber === randomNumber;
    const result = isWin ? "Ganaste" : "Perdiste";
    return {
        message: result,
        data: {
            userNumber,
            randomNumber
        }
    };
}