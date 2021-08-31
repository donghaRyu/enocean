package enocean.api.service;

import java.util.HashMap;

import javax.servlet.http.HttpServletRequest;

import enocean.api.vo.RestRequestBodyVo;

public interface RestApiService {
	public abstract HashMap<String,Object> insertClient(HttpServletRequest req, RestRequestBodyVo restRequestBodyVo) throws Exception;
}
