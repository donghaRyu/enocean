package enocean.main.service;

import java.util.HashMap;

public interface MainService {
	public abstract HashMap<String,Object> selectOne() throws Exception;
	public abstract HashMap<String,Object> selectList() throws Exception;
}
