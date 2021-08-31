/**
 *
 */
console.log("log.js...");

var webSocket;
window.onload = function() {
	init();
}

function init(){
	webSocket = new WebSocket(url);
	console.log("Connection Socket Success");
	webSocket.onmessage = function(e) {
		var message = JSON.parse(e.data);
		console.log(message);
		addData(message);
	}

	webSocket.onerror = function(e){
	};

	webSocket.onclose = function(e){
	  setTimeout(function(){
	    init();
	  },3000);
	}
}
//날짜 포맷 맞춰주기
Date.prototype.hhmmss = function() {
    var hh = this.getHours().toString();
    var mm = this.getMinutes().toString();
    var ss = this.getSeconds().toString();
    return (hh[1] ? hh : "0" + hh[0]) + ":" + (mm[1] ? mm : "0" + mm[0]) + ":" + (ss[1] ? ss : "0" + ss[0]);
}
var cnt =1;
function addData(data) {

	let result = "";
	var time = data.timeStamp;
	var date = new Date(time);
	time = date.hhmmss();
	if(data.device.type.startsWith("E5")){
		//받은 데이터
		let energyData = data.energyLevel;
		let illuminanceData = data.sensorIlluminance;
		let temperatureData = data.temperature;
		let humidityData = data.relativeHumidity;

		let accelerationStatus = data.accelerationVectorUpdateStatus;
		let accX = data.accelerationVectorX;
		let accY = data.accelerationVectorY;
		let accZ = data.accelerationVectorZ;
		let contactSensor = data.contactSensor;
		let rssi = data.rssi;
		let payload = data.payload;

		result += "["+time+"]";
		result += " Data [EnergyData : "+energyData;
		result += " illuminanceData : "+illuminanceData;
		result += " temperatureData : "+temperatureData;
		result += " humidityData : "+humidityData;
		result += " accelerationStatus : "+accelerationStatus;
		result += " accX : "+accX;
		result += " accY : "+accY;
		result += " accZ : "+accZ;
		result += " contactSensor : "+contactSensor;
		result += " rssi : "+rssi;
		result += " payload :"+payload + "]";
	}
	if(data.device.type.startsWith("E2")){
		let deviceInfo = data.device;
		let isPress = data.isPress;
		let payload = data.payload;
		let rssi = data.rssi;
		let timeStamp = data.timeStamp;
		result += "["+time+"]";
		result += " deviceInfo : "+deviceInfo;
		result += " isPress : "+isPress;
		result += " payload : "+payload;
		result += " rssi : "+rssi;
		result += " timeStamp : "+timeStamp;
	}
	if(cnt<=100){
		cnt++;
	}else{
		$("#textConsole").find("p")[0].remove();
	}

	var html="";
	html+="<p>"+result+"</p>"
	$("#textConsole").append(html);
	var height = $("#textConsole").scrollTop();
	var scrollHeight = $("#textConsole")[0].scrollHeight;
	if(scrollHeight==720 || (scrollHeight-height-2)%24==0){
		$("#textConsole").scrollTop(scrollHeight);
	}
}

