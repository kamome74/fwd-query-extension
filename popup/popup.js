document.addEventListener('DOMContentLoaded', () => {
    chrome.runtime.sendMessage ({type : "GET_NETWORK"}, function(response) {
        if (response['status'] === "OK") {
            const contentSelect = document.getElementById('network');

            response['data'].forEach(element => {
                const option = document.createElement('option');
                option.innerText = element['name'];
                option.value = element['id'];
                contentSelect.appendChild(option); 
            });
        } else if (response['status'] === "FAILED") {
            document.getElementById('network').disabled = true;
            document.getElementById('srcIP').disabled = true;
            document.getElementById('dstIP').disabled = true;
            document.getElementById('protocol').disabled = true;
            document.getElementById('port').disabled = true;
            document.getElementById('query').disabled = true;
        }
    });

    document.getElementById('settings').addEventListener('click', () => {
        window.location.href = "settings.html";
    });

    document.getElementById('protocol').addEventListener('change', (e) => {
        if (e.target.value == 1) {
            document.getElementById('port').disabled = true;
        } else {
            document.getElementById('port').disabled = false;
        }
    });
});

document.addEventListener('submit', (event) => {
    event.preventDefault();

    const form = event.target;
    const formData = new FormData(form);

    const data = {};
    for(let [key, value] of formData.entries()) {
        data[key] = value;
    }
    document.getElementById('network').disabled = true;
    document.getElementById('srcIP').disabled = true;
    document.getElementById('dstIP').disabled = true;
    document.getElementById('protocol').disabled = true;
    document.getElementById('port').disabled = true;
    document.getElementById('query').disabled = true;
    document.getElementById('settings').disabled = true;

    chrome.runtime.sendMessage({type : "QUERY", data : data}, function(response) {
        window.location.href = "query.html";
    });

}, true);
