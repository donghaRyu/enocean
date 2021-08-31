package enocean.main.dao;

import java.sql.SQLException;
import java.util.ArrayList;

import org.apache.ibatis.annotations.Mapper;

import enocean.main.vo.SensorVo;

@Mapper
public interface MainDao {
	public abstract SensorVo selectOne() throws SQLException;
	public abstract ArrayList<SensorVo> selectList() throws SQLException;
}
