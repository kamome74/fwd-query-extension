document.addEventListener('DOMContentLoaded', () => {
    try {
        chrome.storage.local.get(["userId", "secret"]).then((res) => {
            document.getElementById('userId').value = res['userId'];
            document.getElementById('secret').value = "";
        });
    } catch {
        document.getElementById('userId').value = "";
        document.getElementById('secret').value = "";
    } finally {
        document.getElementById('cancelSetting').addEventListener('click', () => {
            document.getElementById('userId').disabled = true;
            document.getElementById('secret').disabled = true;
            document.getElementById('saveSetting').disabled = true;

            window.location.href = "index.html";
        });

        document.getElementById('saveSetting').addEventListener('click', () => {
            document.getElementById('userId').disabled = true;
            document.getElementById('secret').disabled = true;
            document.getElementById('cancelSetting').disabled = true;

            if(document.getElementById('userId').value === "" || document.getElementById('secret').value === "") {
                alert("User ID or secret is mising!");

                document.getElementById('userId').disabled = false;
                document.getElementById('secret').disabled = false;
                document.getElementById('cancelSetting').disabled = false;
            } else {
                const data = {
                    userId : document.getElementById('userId').value,
                    secret : document.getElementById('secret').value
                }

                chrome.runtime.sendMessage({type : "SAVE_SETTING", data : data});

                alert("Setting Saved!");
                window.location.href = "index.html";
            }
        });
    }
})