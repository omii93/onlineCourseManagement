package com.example.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.dto.CourseDto;
import com.example.dto.UserCourseResponse;
import com.example.dto.UserDto;
import com.example.entity.Enrollment;
import com.example.feign.CourseClient;
import com.example.feign.UserClient;
import com.example.repo.EnrollmentRespository;

@Service
public class EnrollmentServiceImpl implements EnrollmentService {

	@Autowired
	private EnrollmentRespository Repo;

	@Autowired
	private UserClient userclient;

	@Autowired
	private CourseClient courseclient;
	
	
	
	

	@Override
	public Enrollment enrollCourse(Enrollment enrollment) {

		UserDto user = userclient.getUserById(enrollment.getUserId());

		CourseDto course = courseclient.getCourseById(enrollment.getCourseId());

		enrollment.setEnrollmentDate(LocalDate.now());

		return Repo.save(enrollment);
	}
	
	
	

	@Override
	public List<Enrollment> getEnrollmentsByUser(Long userId) {
		// TODO Auto-generated method stub
		return Repo.findByUserId(userId);
	}

	
	
	
	@Override
	public UserCourseResponse getUserWithCourses(Long userId) {
		
		UserDto user = userclient.getUserById(userId);

		List<Enrollment> enrollment = Repo.findByUserId(userId);

		List<CourseDto> courses = enrollment.stream().map(e -> courseclient.getCourseById(e.getCourseId())).toList();

		// Response build
		UserCourseResponse response = new UserCourseResponse();
		response.setUser(user);
		response.setCourses(courses);

		return response;
	}

}
