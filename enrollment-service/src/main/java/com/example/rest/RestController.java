package com.example.rest;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

import com.example.dto.UserCourseResponse;
import com.example.entity.Enrollment;
import com.example.service.EnrollmentServiceImpl;

@org.springframework.web.bind.annotation.RestController
public class RestController {

	@Autowired
	private EnrollmentServiceImpl enrollmentservice;

	@PostMapping("/enroll")
	public ResponseEntity<Enrollment> enroll(@RequestBody Enrollment enrollment) {
		Enrollment enrollCourse = enrollmentservice.enrollCourse(enrollment);
		return new ResponseEntity<Enrollment>(enrollCourse, HttpStatus.CREATED);

	}

	@GetMapping("/enroll/user/{userId}")
	public ResponseEntity<List<Enrollment>> getUserEnrollments(@PathVariable Long userId) {
		List<Enrollment> enrollments = enrollmentservice.getEnrollmentsByUser(userId);

		return new ResponseEntity<List<Enrollment>>(enrollments, HttpStatus.OK);
	}

	@GetMapping("/enroll/userWithCourses/{userId}")
	public ResponseEntity<UserCourseResponse> getUserWithCourses(@PathVariable Long userId) {

		UserCourseResponse UserCourseResponse = enrollmentservice.getUserWithCourses(userId);

		return new ResponseEntity<UserCourseResponse>(UserCourseResponse, HttpStatus.OK);
	}

}
