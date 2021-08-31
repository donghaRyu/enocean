package enocean.api.service;

import java.util.ArrayList;
import java.util.HashMap;

import javax.servlet.http.HttpServletRequest;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.google.gson.JsonObject;

import enocean.Socket.SocketHandler;
import enocean.api.dao.RestApiDao;
import enocean.api.vo.RestRequestBodyVo;
import enocean.main.dao.MainDao;
import enocean.main.vo.SensorVo;

@Service
public class RestApiServiceImpl implements RestApiService{

	@Autowired
	RestApiDao dao;
	@Autowired
	MainDao mDao;
	@Override
	public HashMap<String, Object> insertClient(HttpServletRequest req, RestRequestBodyVo restRequestBodyVo) throws Exception {
		// TODO Auto-generated method stub
		HashMap<String, Object> resultMap = new HashMap<String, Object>();
		ArrayList<SensorVo> clientList = mDao.selectList();
		System.out.println("@@@@@@@@@@@"+restRequestBodyVo.toString());
		int result=0;
		boolean isc = false;
		for (int i = 0; i < clientList.size(); i++) {
			if(clientList.get(i).getClientMacAddress().equals(restRequestBodyVo.getMacAddress())) {
				isc=true;
				break;
			}
		}
		if(!isc) {
			result = dao.insertClient(restRequestBodyVo);
		}
		JsonObject json = new JsonObject();
		if(result>=0) {
			SocketHandler.sendMessageAllSession("updateClient");
			json.addProperty("resultMsg","OK");
			json.addProperty("result","TRUE");
		}else {
			json.addProperty("resultMsg","FAIL");
			json.addProperty("result","FALSE");
		}
		resultMap.put("data",json);
		return resultMap;
	}
}
