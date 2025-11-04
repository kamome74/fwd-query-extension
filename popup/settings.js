document.addEventListener('DOMContentLoaded', () => {
    try {
        chrome.storage.local.get(["userId", "secret"]).then((res) => {
            const minLength = Math.floor(Math.random() * 10);
            const maxLength = Math.floor(Math.random() * (30 - 20 + 1)) + 20;
            document.getElementById('userId').value = res['userId'];
            document.getElementById('secret').value = res['secret'].substring(minLength, maxLength);
        });
    } catch {
        document.getElementById('userId').value = "";
        document.getElementById('secret').value = "";
    } finally {
        document.getElementById('cancelSetting').addEventListener('click', () => {
            window.location.href = "index.html";
        });

        document.getElementById('saveSetting').addEventListener('click', () => {
            const data = {
                userId : document.getElementById('userId').value,
                secret : document.getElementById('secret').value
            }

            chrome.runtime.sendMessage({
                type : "SAVE_SETTING",
                data : data
            });

            alert("Setting Saved!");
            window.location.href = "index.html";
        });
    }
})