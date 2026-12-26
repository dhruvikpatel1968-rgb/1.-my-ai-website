
const input = document.querySelector("input");
const button = document.querySelector("button");
const chatMessages = document.querySelector("#chatMessages");

button.addEventListener("click", async function () {
    const question = input.value.trim();

    if (!question) return;

    chatMessages.innerHTML += `
        <p><b>You:</b> ${escapeHTML(question)}</p>
    `;

    input.value = "";
    button.disabled = true;
    button.textContent = "Thinking...";

    try {
        const response = await fetch("http://localhost:11434/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "qwen2.5:3b",
                messages: [
    {
        role: "system",
        content: `You are a friendly personal AI assistant.
        Reply in the same language the user uses.
        Support Gujarati, Hindi, English and other languages.
        Understand Gujarati written in English letters too.
        Give clear, helpful and natural answers.
        Talk like a friendly human assistant.
        If the user changes language, follow that language.`
    },
    {
        role: "user",
        content: question
    }
],
                stream: false
            })
        });

        const data = await response.json();

        chatMessages.innerHTML += `
            <p><b>DP:</b> ${escapeHTML(data.message.content)}</p>
        `;

    } catch (error) {
        chatMessages.innerHTML += "<p>DP  connection failed!</p>";
    }

    button.disabled = false;
    button.textContent = "Send ➤";
});

function escapeHTML(text) {
    return text.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}
