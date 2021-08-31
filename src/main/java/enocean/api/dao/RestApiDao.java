package enocean.api.dao;

import java.sql.SQLException;

import org.apache.ibatis.annotations.Mapper;

import enocean.api.vo.RestRequestBodyVo;

@Mapper
public interface RestApiDao {
	public abstract int insertClient(RestRequestBodyVo restRequestBodyVo) throws SQLException;
}
