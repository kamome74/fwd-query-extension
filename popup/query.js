function openTab(evt, tabno) {
  var i, tabcontent, tablinks;
  const tabname = "tab" + tabno;

  // Get all elements with class="tabcontent" and hide them
  tabcontent = document.getElementsByClassName("tabcontent");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Get all elements with class="tablinks" and remove the class "active"
  tablinks = document.getElementsByClassName("tablinks");
  for (i = 0; i < tablinks.length; i++) {
    tablinks[i].className = tablinks[i].className.replace(" active", "");
  }

  // Show the current tab, and add an "active" class to the button that opened the tab
  document.getElementById(tabname).style.display = "block";
  evt.currentTarget.className += " active";
}

document.addEventListener('DOMContentLoaded', () => {
    chrome.storage.local.get(["queryParams", "queryResult"]).then((res) => {
        try {
            console.log(res);
            const paths = res['queryResult']['info']['paths'];

            const tabButtons = document.getElementById('tabs');
            const tabContents = document.getElementById('result');

            var i = 0;
            
            paths.forEach(element => {
                const button = document.createElement('button');
                button.textContent = "Path " + (i+1);
                button.id = i;
                button.classList.add("tablinks");
                tabButtons.appendChild(button);


                const tab = document.createElement('div');
                tab.id = "tab" + i;
                tab.classList.add("tabcontent");

                var protocol = null;

                switch(res['queryParams']['ipProto']) {
                    case "6":
                        protocol = "tcp/" + res['queryParams']['dstPort'];
                        break;
                    case "17":
                        protocol = "udp/" + res['queryParams']['dstPort'];
                        break;
                    case "1":
                        protocol = "icmp";
                        break;
                    default:
                        protocol = "None";
                }

                const tabheader = document.createElement('fieldset');

                tabheader.innerHTML = "<p>Source : " + res['queryParams']['srcIp'] +
                                    "</p><p>Destination : " + res['queryParams']['dstIp'] +
                                    "</p><p>Protocol/Port : " + protocol +
                                    "</p><p>Delivery : " + element['forwardingOutcome'] +
                                    "</p><p>Security : " + element['securityOutcome'] + "</p>";
                tab.append(tabheader);
                

                element['hops'].forEach(e => {
                    const pathHop = document.createElement('fieldset');
                    pathHop.innerHTML = "<p>Device : " + e['deviceName'] + 
                                    "</p><p>Ingress : " + e['egressInterface'] + 
                                    "</p><p>Egress : " + e['ingressInterface'] + 
                                    "</p><p> Behavior : " + e['behaviors'] + "</p>";
                    
                    if(e['behaviors'].some(i => i.includes("DENY"))) {
                        pathHop.classList.add("denied");
                    } else {
                        pathHop.classList.add("permitted");
                    }

                    tab.appendChild(pathHop);
                });

                tabContents.appendChild(tab);
            });

            document.getElementById("0").click();
        } catch {
            const tabContents = document.getElementById('result');
            const tab = document.createElement('div');
            const pathHop = document.createElement('fieldset');
            pathHop.innerHTML = "<h2>No Query Results</h2>";
            tab.appendChild(pathHop);
            tabContents.appendChild(tab);
        }
    });

    chrome.storage.local.remove("queryResult");
    chrome.storage.local.remove("queryParams");
});

document.addEventListener("click", (event) => {
    if (event.target.id === "return") {
        window.location.href = "index.html";
    } else if (event.target.className === "tablinks") {
        openTab(event, event.target.id);
    }    
});