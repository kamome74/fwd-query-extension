function isEmpty(obj) {
    if(typeof obj == undefined || obj == null)
        return true;
    else
        return false;
};

function setNetworkList(refresh) {
    chrome.storage.local.get("networks").then((res) => {
        if(isEmpty(res['networks'])) {
            disableInputs();
        } else {
            const contentSelect = document.getElementById('network');

            if(refresh) {
                contentSelect.innerHTML = "";
            }

            res['networks'].forEach(element => {
                const option = document.createElement('option');
                option.innerText = element['name'];
                option.value = element['id'];
                contentSelect.appendChild(option); 
            });

            document.getElementById('port').disabled = true;
        }
    });
}

function disableInputs() {
    document.getElementById('network').disabled = true;
    document.getElementById('srcIP').disabled = true;
    document.getElementById('dstIP').disabled = true;
    document.getElementById('protocol').disabled = true;
    document.getElementById('port').disabled = true;
    document.getElementById('query').disabled = true;
    document.getElementById('settings').disabled = true;
}

document.addEventListener('DOMContentLoaded', () => {
    setNetworkList(false);

    document.getElementById('settings').addEventListener('click', () => {
        disableInputs();
        window.location.href = "settings.html";
    });

    document.getElementById('refresh').addEventListener('click', () => {
        document.getElementById('network').disabled = true;
        chrome.runtime.sendMessage({type : "REFRESH"});
        setNetworkList(true);
        document.getElementById('network').disabled = false;
    });

    document.getElementById('protocol').addEventListener('change', (e) => {
        if (e.target.value <= 1 ) {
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
    
    disableInputs();

    chrome.runtime.sendMessage({type : "QUERY", data : data}, function(response) {
        window.location.href = "query.html";
    });

}, true);
