package com.example.rest;

import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.entity.Course;
import com.example.service.impl.ServiceImpl;

@RestController
public class Controller {

	@Autowired
	ServiceImpl service;

	@PostMapping("/courses")
	public ResponseEntity<Map<String, String>> addCourse(@RequestBody Course course) {
		Map<String, String> msg = service.addCourse(course);

		return new ResponseEntity<Map<String, String>>(msg, HttpStatus.CREATED);
	}

	@GetMapping("/courses")
	public ResponseEntity<List<Course>> getAll() {
		List<Course> all = service.getall();

		return new ResponseEntity<List<Course>>(all, HttpStatus.OK);

	}

	@GetMapping("/courses/{id}")
	public ResponseEntity<Course> getById(@PathVariable Long id) {
		Course course = service.getById(id);

		return new ResponseEntity<Course>(course, HttpStatus.OK);
	}

	@PutMapping("/courses/{id}") 
	public ResponseEntity<Map<String, String>> updatecourse(@PathVariable Long id, @RequestBody Course course) {
		Map<String, String> msg = service.updatecourse(id, course);

		return new ResponseEntity<Map<String, String>>(msg, HttpStatus.OK);
	}

	@DeleteMapping("/courses/{id}")
	public ResponseEntity<Map<String, String>> DeleteById(@PathVariable Long id) {
		Map<String, String> msg = service.deletecourse(id);
		return new ResponseEntity<Map<String, String>>(msg, HttpStatus.OK);

	}

}