var webSocket;
var timeTmp=60;

window.onload = function() {
	init();
	timeFlow();
	var selected = $("#sensors").val();
	$("#selectSensor").val(selected);
	if(selected.startsWith("E5")){
		  	$("#row4").hide();
	}
	if(selected.startsWith("E2")){
		$("#row1").hide();
		$("#row2").hide();
		$("#row3").hide();
		for (var i = 1; i < 5; i++) {
			$("#sw"+i+"Off").show();
			$("#sw"+i+"On").hide();
		}
	}
}

function init(){
	webSocket = new WebSocket(url);
	console.log("Connection Socket Success");
	webSocket.onmessage = function(e) {
		if(e=="updateClient"){
			$.ajax({
				type : "GET"
				,url : "/sensor"
				,success	: function(data){
					if(data.msg=="WSUCCESS"){
						console.log(data.sensor);
						//다시뿌려주기
						var option = $("<option value='"+data.sensor.clientType+"'>"+data.sensor.clientName+"</option>");
						$("#sensors").append(option);
					}else{
						return;
					}
				}
				,error	: function(jqXHR, textStatus, errorThrown){
					console.log(jqXHR);
					console.log(textStatus);
					console.log(errorThrown);
				}
			});
			return;
		}else{
			var message = JSON.parse(e.data);
			console.log(message);
			var selected = $("#selectSensor").val();
			if(selected==message.device.macAddress){
				updateData(message);
			}
		}
	}
	webSocket.onerror = function(e){
		console.log("Error");
	};

	webSocket.onclose = function(e){
		tmpTmp=0;
	  setTimeout(function(){
	    init();
	  },3000);
	}
}

//시간 흐름 만들기
function timeFlow(){
	setInterval(() => {
		//min 시간보다 tick x값이 작다면 삭제
		let timeVal = energyOption.options.scales.xAxes[0].ticks.min>=energy.datasets[0].data[0];
		if(timeVal){
			energy.datasets[0].data.splice(0,1);
			illuminance.datasets[0].data.splice(0,1);
			temperature.datasets[0].data.splice(0,1);
			humidity.datasets[0].data.splice(0,1);
			rssi.datasets[0].data.splice(0,1);
		}
		let dataList = [energyOption,illuminanceOption,temperatureOption,humidityOption,rssiOption];
		dataList.forEach(function(item) {
			item.options.scales.xAxes[0].ticks.min+=1;
			item.options.scales.xAxes[0].ticks.max+=1;
		});
		myChart1.update();
		myChart2.update();
		myChart3.update();
		myChart4.update();
		myChart5.update();
		timeTmp++;
		listDelete();
	}, 1000);
}

/////////////////////////////chart/////////////////////////
//Chart 만들기
var ctx1 = document.getElementById('myChart1');
var ctx2 = document.getElementById('myChart2');
var ctx3 = document.getElementById('myChart3');
var ctx4 = document.getElementById('myChart4');
var ctx5 = document.getElementById('myChart5');

var energy = {
		datasets: [{
			label: 'Energy Level',
			backgroundColor: 'rgba(153, 000, 153, 1)',
			borderColor: 'rgba(153, 000, 153, 1)',
			    showLine: true,
			       fill: false,
			data: [
			]
		}]
	};

var energyOption =  {
		data: energy,
		options: {
			title: {
			   display: true,
			},
			scales: {
				xAxes: [{
					type: 'linear',
					position: 'bottom',
					ticks: {
						beginAtZero: true,
						stepSize: 1,
						min:0,
						max:60,
						fontSize :10,
						userCallback: function(tick) {
						//들어온 x축 tick 값으로 분단위 표시
								return '';
						},
					},
					scaleLabel: {
						labelString: 'TIME(60~0sec)',
						display: true,
					}
				}],
				yAxes: [{
					type: 'linear',
					ticks: {
						userCallback: function(tick) {
							return tick.toString() + '%';
						},
						stepSize: 10,
						max : 100,
					    min : 0
					},
					scaleLabel: {
						labelString: 'Value',
						display: true
					}
				}]
			}
		}
};

var illuminance = {
		datasets: [{
			label: 'Sensor Illuminance',
			backgroundColor: 'rgba(000, 255, 000, 1)',
			borderColor: 'rgba(000, 255, 000, 1)',
			    showLine: true,
			       fill: false,
			data: [
			]
		}]
	};

var illuminanceOption =  {
		data: illuminance,
		options: {
			title: {
			   display: true,
			},
			scales: {
				xAxes: [{
					type: 'linear',
					position: 'bottom',
					ticks: {
						beginAtZero: true,
						stepSize: 1,
						min:0,
						max:60,
						fontSize :10,
						userCallback: function(tick) {
						//들어온 x축 tick 값으로 분단위 표시
								return '';
						},
					},
					scaleLabel: {
						labelString: 'TIME(60~0sec)',
						display: true,
					}
				}],
				yAxes: [{
					type: 'linear',
					ticks: {
						userCallback: function(tick) {
							return tick.toString() + 'lx';
						},
					},
					scaleLabel: {
						labelString: 'Value',
						display: true
					}
				}]
			}
		}
};

var temperature = {
		datasets: [{
	    	label: 'Temperature',
	    	backgroundColor: 'rgba(255, 051, 000, 1)',
	    	borderColor: 'rgba(255, 051, 000, 1)',
			    showLine: true,
			       fill: false,
			data: [
			]
		}]
};

var temperatureOption =  {
		data: temperature,
		options: {
			title: {
			   display: true,
			},
			scales: {
				xAxes: [{
					type: 'linear',
					position: 'bottom',
					ticks: {
						beginAtZero: true,
						stepSize: 1,
						min:0,
						max:60,
						fontSize :10,
						userCallback: function(tick) {
						//들어온 x축 tick 값으로 분단위 표시
								return '';
						},
					},
					scaleLabel: {
						labelString: 'TIME(60~0sec)',
						display: true,
					}
				}],
				yAxes: [{
					type: 'linear',
					ticks: {
						userCallback: function(tick) {
							return tick.toString() + '˚C';
						},
					},
					scaleLabel: {
						labelString: 'Value',
						display: true
					}
				}]
			}
		}
};

var humidity = {
		datasets: [{
			label: 'Relative Humidity',
			backgroundColor: 'rgba(000, 051, 255, 1)',
		    borderColor: 'rgba(000, 051, 255, 1)',
			    showLine: true,
			       fill: false,
			data: [
			]
		}]
};

var humidityOption =  {
		data: humidity,
		options: {
			title: {
			   display: true,
			},
			scales: {
				xAxes: [{
					type: 'linear',
					position: 'bottom',
					ticks: {
						beginAtZero: true,
						stepSize: 1,
						min:0,
						max:60,
						fontSize :10,
						userCallback: function(tick) {
						//들어온 x축 tick 값으로 분단위 표시
								return '';
						},
					},
					scaleLabel: {
						labelString: 'TIME(60~0sec)',
						display: true,
					}
				}],
				yAxes: [{
					type: 'linear',
					ticks: {
						userCallback: function(tick) {
							return tick.toString() + '%r.h.';
						},
					},
					scaleLabel: {
						labelString: 'Value',
						display: true
					}
				}]
			}
		}
};

var rssi = {
		datasets: [{
			  label: 'RSSI',
			  backgroundColor: 'rgba(255, 255, 000, 1)',
		      borderColor: 'rgba(255, 255, 000, 1)',
			    showLine: true,
			       fill: false,
			data: [

			]
		}]
};

var rssiOption =  {
		data: rssi,
		options: {
			title: {
			   display: true,
			},
			scales: {
				xAxes: [{
					type: 'linear',
					position: 'bottom',
					ticks: {
						beginAtZero: true,
						stepSize: 1,
						min:0,
						max:60,
						fontSize :10,
						userCallback: function(tick) {
						//들어온 x축 tick 값으로 분단위 표시
								return '';
						},
					},
					scaleLabel: {
						labelString: 'TIME(60~0sec)',
						display: true,
					}
				}],
				yAxes: [{
					type: 'linear',
					ticks: {
						userCallback: function(tick) {
							return tick.toString() + 'dBm';
						},
					},
					scaleLabel: {
						labelString: 'Value',
						display: true
					}
				}]
			}
		}
};

//차트 그리기
window.myChart1 = Chart.Scatter(ctx1,energyOption);
window.myChart2 = Chart.Scatter(ctx2,illuminanceOption);
window.myChart3 = Chart.Scatter(ctx3,temperatureOption);
window.myChart4 = Chart.Scatter(ctx4,humidityOption);
window.myChart5 = Chart.Scatter(ctx5,rssiOption);

//list 갯수 체크
function listDelete(){
	let energyDatasetData = energy.datasets[0].data;
	if(energyDatasetData.length>20){
		energyDatasetData.splice(0,1);
	}
}

//y축 최대 최소값 정하기
function yAxesChk() {
	let energyDatasetData = energy.datasets[0].data;
	if(energyDatasetData.length>0){
		var eMinY = energy.datasets[0].data[0].y;
		var iMinY = illuminance.datasets[0].data[0].y;
		var tMinY = temperature.datasets[0].data[0].y;
		var hMinY = humidity.datasets[0].data[0].y;
		var rMinY = rssi.datasets[0].data[0].y;

		var eMaxY = energy.datasets[0].data[0].y;
		var iMaxY = illuminance.datasets[0].data[0].y;
		var tMaxY = temperature.datasets[0].data[0].y;
		var hMaxY = humidity.datasets[0].data[0].y;
		var rMaxY = rssi.datasets[0].data[0].y;

		for (var i = 1; i < energyDatasetData.length; i++) {
			//양수일때
			if(eMinY>energy.datasets[0].data[i].y){
				eMinY=energy.datasets[0].data[i].y;
				console.log("energy");
			}
			if(iMinY>illuminance.datasets[0].data[i].y){
				iMinY=illuminance.datasets[0].data[i].y;
				console.log("illuminance");
			}
			if(tMinY>temperature.datasets[0].data[i].y){
				tMinY=temperature.datasets[0].data[i].y;
				console.log("temperature");
			}
			if(hMinY>humidity.datasets[0].data[i].y){
				hMinY=humidity.datasets[0].data[i].y;
				console.log("hMinY"+hMinY);
			}
			if(rMinY>rssi.datasets[0].data[i].y){
				rMinY=rssi.datasets[0].data[i].y;
				console.log("rMinY"+rMinY);
			}

			if(eMaxY<energy.datasets[0].data[i].y){
				eMaxY=energy.datasets[0].data[i].y;
			}
			if(iMaxY<illuminance.datasets[0].data[i].y){
				iMaxY=illuminance.datasets[0].data[i].y;
			}
			if(tMaxY<temperature.datasets[0].data[i].y){
				tMaxY=temperature.datasets[0].data[i].y;
			}
			if(hMaxY<humidity.datasets[0].data[i].y){
				hMaxY=humidity.datasets[0].data[i].y;
				console.log("hMaxY"+hMaxY);
			}
			if(rMaxY<rssi.datasets[0].data[i].y){
				rMaxY=rssi.datasets[0].data[i].y;
				console.log("rMaxY"+rMaxY);
			}
		}
		energyOption.options.scales.yAxes[0].ticks.min=parseInt(eMinY-(eMinY*0.1));
		energyOption.options.scales.yAxes[0].ticks.max=parseInt(eMaxY+(eMaxY*0.1));
		illuminanceOption.options.scales.yAxes[0].ticks.min=parseInt(iMinY-(iMinY*0.1));
		illuminanceOption.options.scales.yAxes[0].ticks.max=parseInt(iMaxY+(iMaxY*0.1));
		temperatureOption.options.scales.yAxes[0].ticks.min=parseInt(tMinY-(tMinY*0.1));
		temperatureOption.options.scales.yAxes[0].ticks.max=parseInt(tMaxY+(tMaxY*0.1));
		humidityOption.options.scales.yAxes[0].ticks.min=parseInt(hMinY-(hMinY*0.1));
		humidityOption.options.scales.yAxes[0].ticks.max=parseInt(hMaxY+(hMaxY*0.1));
		rssiOption.options.scales.yAxes[0].ticks.min=parseInt(rMinY-(rMinY*0.1));
		rssiOption.options.scales.yAxes[0].ticks.max=parseInt(rMaxY+(rMaxY*0.1));
	}
}

var a0 = false;
var a1 = false;
var b0 = false;
var b1 = false;
//데이터 변경
function updateData(data){
	//센서선택
	var sensor = $("#selectSensor").val();
	if(sensor.startsWith("E5")){
		//MultiSensor받은 데이터
		if(data.device.type.startsWith("E5")){
			let energyData = data.energyLevel;
			let illuminanceData = data.sensorIlluminance;
			let temperatureData = data.temperature;
			let humidityData = data.relativeHumidity;
			let rssiData;
			rssiData = data.rssi;
			let time = timeTmp;
			let accelerationStatus = data.accelerationVectorUpdateStatus;
			let accX = data.accelerationVectorX;
			let accY = data.accelerationVectorY;
			let accZ = data.accelerationVectorZ;
			let contactSensor = data.contactSensor;

			let energyDataset = energy.datasets;
			let energyDatasetData = energyDataset[0].data;

			let illuminanceDataset = illuminance.datasets;
			let illuminanceDatasetData = illuminanceDataset[0].data;

			let temperatureDataset = temperature.datasets;
			let temperatureDatasetData = temperatureDataset[0].data;

			let humidityDataset = humidity.datasets;
			let humidityDatasetData = humidityDataset[0].data;

			let rssiDataset = rssi.datasets;
			let rssiDatasetData = rssiDataset[0].data;

			//데이터 입력
			energyDatasetData.push({
				x:time,
				y:parseInt(energyData)
			});
			illuminanceDatasetData.push({
				x:time,
				y:parseInt(illuminanceData)
			});
			temperatureDatasetData.push({
				x:time,
				y:parseInt(temperatureData)
			});
			humidityDatasetData.push({
				x:time,
				y:parseInt(humidityData)});
			rssiDatasetData.push({
				x:time,
				y:parseInt(rssiData)
			});
			//yAxesChk();
			window.myChart1.update();	//차트 업데이트
			window.myChart2.update();	//차트 업데이트
			window.myChart3.update();	//차트 업데이트
			window.myChart4.update();	//차트 업데이트
			window.myChart5.update();	//차트 업데이트
			//Accelaration Vector
			$("#upChk").html(accelerationStatus);
			$("#accX").html("X="+accX);
			$("#accY").html("Y="+accY);
			$("#accZ").html("Z="+accZ);

			//Contact Sensor
			if(contactSensor==1){
				$("#contact").find("p").css("color","blue");
				$("#contact").find("p").html("Contacted");
			}else{
				$("#contact").find("p").css("color","red");
				$("#contact").find("p").html("Non-Contacted");
			}
		}
	}
	if(sensor.startsWith("E2")){
		if(data.device.type.startsWith("E2")){
			var switchData = data.buttons;
			console.log(switchData);
			var chkA0 = switchData.substring(0,1);
			var chkA1 = switchData.substring(1,2);
			var chkB0 = switchData.substring(2,3);
			var chkB1 = switchData.substring(3,4);
			if(chkA0==1){
				if(a0==false){
					a0=true;
				}else{
					a0=false;
				}
			}
			if(chkA1==1){
				if(a1==false){
					a1=true;
				}else{
					a1=false;
				}
			}
			if(chkB0==1){
				if(b0==false){
					b0=true;
				}else{
					b0=false;
				}
			}
			if(chkB1==1){
				if(b1==false){
					b1=true;
				}else{
					b1=false;
				}
			}

			if(a0){
				$("#sw1Off").hide();
				$("#sw1On").show();
			}else{
				$("#sw1Off").show();
				$("#sw1On").hide();
			}
			if(a1){
				$("#sw2Off").hide();
				$("#sw2On").show();
			}else{
				$("#sw2Off").show();
				$("#sw2On").hide();
			}
			if(b0){
				$("#sw3Off").hide();
				$("#sw3On").show();
			}else{
				$("#sw3Off").show();
				$("#sw3On").hide();
			}
			if(b1){
				$("#sw4Off").hide();
				$("#sw4On").show();
			}else{
				$("#sw4Off").show();
				$("#sw4On").hide();
			}
		}
	}
}

//센서 선택 => 차트 초기화
function selectSensor(obj) {
	var vals = $(obj).val();
	$("#selectSensor").val(vals);
	if(vals.startsWith("E5")){
		$("#row1").show();
		$("#row2").show();
		$("#row3").show();
		$("#row4").hide();
		//차트 데이터초기화
		let energyDatasetData = energy.datasets[0].data;
		let illuminanceDatasetData = illuminance.datasets[0].data;
		let temperatureDatasetData = temperature.datasets[0].data;
		let humidityDatasetData = humidity.datasets[0].data;
		let rssiDatasetData = rssi.datasets[0].data;
		energyDatasetData.splice(0,energyDatasetData.length);
		illuminanceDatasetData.splice(0,illuminanceDatasetData.length);
		temperatureDatasetData.splice(0,temperatureDatasetData.length);
		humidityDatasetData.splice(0,humidityDatasetData.length);
		rssiDatasetData.splice(0,rssiDatasetData.length);

		window.myChart1.update();
		window.myChart2.update();
		window.myChart3.update();
		window.myChart4.update();
		window.myChart5.update();
		//차트 초기화 END

		//Acceleration 초기화
		$("#accX").html("X=0");
		$("#accY").html("Y=0");
		$("#accZ").html("Z=0");
		//Contact Sensor 초기화
		$("#contact").find("p").css("color","red");
		$("#contact").find("p").html("Non-Contacted");
		$(".h3").html("CHART");
	}else if(vals.startsWith("E2")){
		$("#row1").hide();
		$("#row2").hide();
		$("#row3").hide();
		$("#row4").show();
		for (var i = 1; i < 5; i++) {
			$("#sw"+i+"Off").show();
			$("#sw"+i+"On").hide();
		}
		$(".h3").html("SWITCH");
	}else{
		for (var i = 1; i < 5; i++) {
			$("#row"+i).hide();
		}
		$(".h3").html("There's no selected Device");
	}
}

