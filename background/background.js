chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.type === "SAVE_SETTING") {
        const data = request.data;
        
        chrome.storage.local.set({
            userId : data['userId'],
            secret : data['secret']
        });
    } else if (request.type === "GET_NETWORK") {
        try {
            chrome.storage.local.get(["userId", "secret"]).then((res) => {
                const secret = "Basic " + btoa(res['userId'] + ":" + res['secret']);
                const baseURL = "https://fwd.app/api/networks"

                const args = {
                    headers : {
                        "accept" : "application/json",
                        "Authorization" : secret,
                        "Content-Type" : "application/json"
                    },
                    method : "GET"
                };

                fetch(baseURL, args).then((response) => {
                    response.json().then((data) => {
                        sendResponse({
                            status : "OK",
                            data : data
                        });
                    });
                });
            });
        } catch {
            sendResponse({
                status : "FAILED"
            });
        }
        return true;
    } else if (request.type === "QUERY") {
        const data = request.data;
   
        chrome.storage.local.get(["userId", "secret"]).then((res) => {
            const secret = "Basic " + btoa(res['userId'] + ":" + res['secret']);
            var params = {
                queries : [
                    {
                        srcIp : data['srcIP'],
                        dstIp : data['dstIP']
                    }
                ],
                intent : "PREFER_DELIVERED",
                includeTags : false,
                includeNetworkFunctions : false,
                maxReturnPathResults : 0,
                maxSeconds : 30
            };

            if(data['protocol'] == 1) {
                params['queries'][0]['icmpType'] = data['protocol'];
            } else {
                params['queries'][0]['ipProto'] = data['protocol'];
                params['queries'][0]['dstPort'] = data['port'];
            }
            
            const baseURL = "https://fwd.app/api/networks/" + data['network'] + "/paths-bulk";

            const args = {
                headers : {
                    "accept" : "application/json",
                    "Authorization" : secret,
                    "Content-Type" : "application/json"
                },
                method : "POST",
                body : JSON.stringify(params)
            };

            fetch(baseURL, args).then((response) => {
                response.json().then((data) => {
                    chrome.storage.local.set({queryParams : params['queries'][0]});
                    chrome.storage.local.set({queryResult : data[0]});
                });

                sendResponse({
                    status : "OK",
                });
            });
        });

        return true;
    }
});
