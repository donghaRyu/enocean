package enocean.Socket;

import java.util.ArrayList;
import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.web.socket.CloseStatus;
import org.springframework.web.socket.TextMessage;
import org.springframework.web.socket.WebSocketSession;
import org.springframework.web.socket.handler.TextWebSocketHandler;

import com.google.gson.JsonObject;
import com.google.gson.JsonParser;

import enocean.main.service.MainService;
import enocean.main.vo.SensorVo;

@Component
public class SocketHandler extends TextWebSocketHandler{

	@Autowired
	MainService mainService;

	//관리자 소켓 세션 Map
	public static HashMap<String,WebSocketSession> subscribeSessionMap = new HashMap<String,WebSocketSession>();
	//기기 소켓 세션 Map
	public static HashMap<String,WebSocketSession> publishSessionMap = new HashMap<String,WebSocketSession>();

	@Override
	public void handleTextMessage(WebSocketSession session, TextMessage message) throws Exception {
		//메시지 발송
		String msg = message.getPayload();
		System.out.println("=====================MSG:"+msg+"=====================");
		JsonObject responseMessage = new JsonObject();

		JsonParser jParser = new JsonParser();
		JsonObject msgJson = (JsonObject) jParser.parse(msg);
		JsonObject deviceList = (JsonObject) msgJson.get("device");

		String mac = deviceList.get("macAddress").getAsString();
		HashMap<String, Object> clientListMap = mainService.selectList();

		@SuppressWarnings("unchecked")
		ArrayList<SensorVo> clientList =  (ArrayList<SensorVo>) clientListMap.get("list");
		boolean isc = false;
		for (int i = 0; i < clientList.size(); i++) {
			if(clientList.get(i).getClientMacAddress().equals(mac)) {
				isc=true;
				break;
			}
		}
		//등록된 기기가 있는지 체크 후 없으면 해당기기에 Fail
		if(!isc) {
			System.out.println("notContains");
			responseMessage.addProperty("topic","checkClientResult");
			responseMessage.addProperty("result","FAIL");
			sendMessage(session,responseMessage.toString());
		}else {
			System.out.println("Contains");
			sendMessageAllSession(msg);
		}
		System.out.println(subscribeSessionMap);
	}

	@Override
	public void afterConnectionEstablished(WebSocketSession session) throws Exception {
		//소켓 연결
		System.out.println("=====================Connection Socket Success=====================");
		System.out.println(session.getHandshakeHeaders().get("datatype"));

		//일반유저이면
		if(session.getHandshakeHeaders().get("type")==null) {
			subscribeSessionMap.put(session.getId(), session);
		}else {
			if(session.getHandshakeHeaders().get("type").contains("E5") || session.getHandshakeHeaders().get("type").contains("E2")) {
				publishSessionMap.put(session.getId(), session);
			}
		}
		System.out.println("@@sessionMap"+subscribeSessionMap);
		System.out.println("@@sessionList"+publishSessionMap);
		//기기확인 필요
		super.afterConnectionEstablished(session);
	}

	@Override
	public void afterConnectionClosed(WebSocketSession session, CloseStatus status) throws Exception {
		System.out.println("=====================Disconnection Socket Success=====================");
		//소켓 종료
		if(session.getHandshakeHeaders().get("datatype")==null) {
			subscribeSessionMap.remove(session.getId());
		}else {
			publishSessionMap.remove(session.getId());
		}
		super.afterConnectionClosed(session, status);
	}

    //모든 접속 클라이언트에게 메세지 전송
    public static void sendMessageAllSession (String message){
    	subscribeSessionMap.forEach((sessionId, session) -> {
    		if (session.isOpen()){
    			try{
    				session.sendMessage(new TextMessage(message));
    			}catch (Exception ignored){
    				System.out.println("fail to send message!");
    			}
    		}
        });
    }

    // 특정 접속 클라이언트에게 메세지 전송
    public static void sendMessage (WebSocketSession session, String message){
		if (session.isOpen()){
			try{
				session.sendMessage(new TextMessage(message));
			}catch (Exception ignored){
				System.out.println("fail to send message!");
			}
		}
    }
}
