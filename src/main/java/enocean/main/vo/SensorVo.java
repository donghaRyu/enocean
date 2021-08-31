package enocean.main.vo;

import org.apache.ibatis.type.Alias;

import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Data
@Alias("sensorVo")
@Getter @Setter
public class SensorVo {
	private int clientId;
	private String clientName;
	private String clientMacAddress;
	private String clientType;

	private int memberId;
	private String memberName;
}
