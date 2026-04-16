
export function validateUserNumber(input) {
    const n = Number(input);

    validator(n, n=> Number.isNaN(n), "Ha de ser un numero");
    validator(n, n=> !Number.isInteger(n), "Ha de ser un integro");
    validator(n, n=> n < 1 || n > 10, "Ha de ser entre 1 y 10");

    return n;
}

function validator(value, conditionFn, errorMessage){
    if (conditionFn(value)) {
        throw new Error(errorMessage);
    }
}