package enocean.main.service;

import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import enocean.main.dao.MainDao;

@Service
public class MainServiceImpl implements MainService{

	@Autowired
	private MainDao mainDao;

	@Value("${custom.path.websocketUrl}")
	private String url;

	@Override
	public HashMap<String, Object> selectList() throws Exception {
		// TODO Auto-generated method stub
		HashMap<String,Object> resultMap = new HashMap<String,Object>();
		resultMap.put("list", mainDao.selectList());
		resultMap.put("url",url);
		return resultMap;
	}

	@Override
	public HashMap<String, Object> selectOne() throws Exception {
		// TODO Auto-generated method stub
		HashMap<String, Object> resultMap = new HashMap<String, Object>();
		resultMap.put("sensor",mainDao.selectOne());
		return resultMap;
	}

}
