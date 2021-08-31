package enocean.api.vo;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RestRequestBodyVo {
	private int clientId;
	private String macAddress;
	private String name;
	private String type;

	@Override
	public String toString() {
		return "RestRequestBodyVo [clientId=" + clientId + ", macAddress=" + macAddress + ", name=" + name + ", type="
				+ type + "]";
	}


}