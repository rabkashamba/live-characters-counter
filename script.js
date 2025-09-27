const inputField = document.getElementById("text-input");
const resultField = document.getElementById("char-count");



function displayCharsCount(str) {
    const limit = 50;
    const currentLength = str.length;

    if(currentLength < limit) {

        resultField.textContent = `Character Count: ${currentLength}/${limit}`;
        resultField.style.color = "";

    } else {
        resultField.textContent = `Character Count: ${limit}/${limit}`;
        inputField.value = str.slice(0, limit);
        resultField.style.color = "red";
    }
    
}

inputField.addEventListener("input", () => {
    const inputText = inputField.value;
    displayCharsCount(inputText);
});
