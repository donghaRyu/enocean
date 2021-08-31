
package enocean.api.controller;

import java.util.HashMap;

import javax.servlet.http.HttpServletRequest;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import enocean.api.service.RestApiServiceImpl;
import enocean.api.vo.RestRequestBodyVo;

@RestController
@RequestMapping("/api")
public class RestApiController {
	private static final Logger logger = LoggerFactory.getLogger(RestApiController.class);

	@Autowired
	RestApiServiceImpl restApiService;

	/*API 샘플 POST*/
	@PostMapping(path = "/client")
	public ResponseEntity<String> insertClient(HttpServletRequest req, @RequestBody RestRequestBodyVo restRequestBodyVo) throws Exception{
		System.out.println("@@@@@@"+restRequestBodyVo.toString());
		HashMap<String,Object> result = restApiService.insertClient(req,restRequestBodyVo);
		return new ResponseEntity<String>(result.get("data").toString(),HttpStatus.OK);
	}


//	/*API 샘플 PUT*/
//	@PutMapping(path = "/test")
//	public ResponseEntity<RestResultVo> putTest(HttpServletRequest req, @RequestBody RestRequestBodyVo restRequestBodyVo) throws Exception{
//		System.out.println(req.getHeader("test"));
//		return new ResponseEntity<RestResultVo>(new RestResultVo(),HttpStatus.OK);
//	}
//
//	/*API 샘플 DELETE*/
//	@DeleteMapping(path = "/test")
//	public ResponseEntity<RestResultVo> deleteTest(HttpServletRequest req, @RequestBody RestRequestBodyVo restRequestBodyVo) throws Exception{
//		System.out.println(req.getHeader("test"));
//		return new ResponseEntity<RestResultVo>(new RestResultVo(),HttpStatus.OK);
//	}

}
