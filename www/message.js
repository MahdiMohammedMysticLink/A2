var nickName;
var bodyPart;


var ws = new WebSocket('ws://' + window.document.location.host);
ws.onmessage = function(message) {
  var msgDiv = document.createElement('div');
  msgDiv.innerHTML = message.data;
  var messageObj = JSON.parse(message.data);
  console.log("message from server" + messageObj.nickName);

};


function handleKeyPress(event){
  if(event.keyCode == 13){
    console.log('calling join...');
    join();
    return false; //don't propogate event
  }
}



function join() {
  console.log('join he');
  console.log(document.getElementById('nickName').value);
  if (document.getElementById('nickName').value != '') {
    console.log('join here2');
    nickName = document.getElementById('nickName').value;
    console.log('nickName: ' + nickName);

    let bodyParts = document.getElementById("mySelect");
    bodyPart = bodyParts.options[bodyParts.selectedIndex].id;
    console.log('bodyPart: ' + bodyPart);

    let messageObj = {nickName : nickName, bodyPart : bodyPart};
    var messageJSON = JSON.stringify(messageObj);
    ws.send(messageJSON);

  }
}
