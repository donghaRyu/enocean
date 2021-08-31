package enocean.main.controller;

import java.util.HashMap;
import java.util.Locale;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.ResponseBody;

import enocean.main.service.MainService;

@Controller
public class MainController {

	@Autowired
	MainService mainService;

	@GetMapping("/")
	public String home(Model model, Locale locale)throws Exception {
		System.out.println("main!!!!!!!!!!!!!!!");
		return "home";
	}

	@GetMapping("/chart")
	public String chart(HttpServletRequest req, HttpServletResponse resp, Model model, Locale locale)throws Exception {
		System.out.println("chart!!!!!!!!!!!!!!!");
		resp.addHeader("datatype", "user");
		model.addAttribute("data",mainService.selectList());
		return "chart";
	}

	@GetMapping("/log")
	public String log(Model model, Locale locale)throws Exception {
		System.out.println("log!!!!!!!!!!!!!!!");
		model.addAttribute("data",mainService.selectList());
		return "log";
	}

	@RequestMapping(value = "/sensor", method = RequestMethod.POST)
	@ResponseBody
	public HashMap<String,Object> sensorData(HttpServletRequest req, Locale locale) throws Exception{
		System.out.println("sensor!!!!!!!!!!!!!!!");
		return mainService.selectOne();
	}
}
