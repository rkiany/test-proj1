document.getElementById('greet-btn').addEventListener('click', function () {
    const output = document.getElementById('output');
    output.textContent = 'Hello! The time is ' + new Date().toLocaleTimeString();
});
