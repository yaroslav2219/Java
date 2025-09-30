const firstRow = 'Slow and steady wins the race';
const secondRow = 'You can say that again';

function countLetter(row, letter) {
    let count = 0;
    for (let i = 0; i < row.length; i++) {
        if (row.charAt(i).toLowerCase() === letter.toLowerCase()) {
            count++;
        }
    }
    return count;
}

function getRow(firstRow, secondRow, letter) {
    const firstCount = countLetter(firstRow, letter);
    const secondCount = countLetter(secondRow, letter);

    return (firstCount > secondCount) ? firstRow : secondRow;
}

function runTask() {
    let letter = prompt("Введіть літеру, яку хочете порахувати:");
    if (!letter || letter.length !== 1) {
        alert("Потрібно ввести одну літеру!");
        return;
    }

    let result = getRow(firstRow, secondRow, letter);
    alert(`Більше літер "${letter}" у рядку:\n"${result}"`);
}
