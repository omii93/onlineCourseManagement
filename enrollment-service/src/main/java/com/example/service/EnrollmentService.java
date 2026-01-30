package com.example.service;

import java.util.List;

import com.example.dto.UserCourseResponse;
import com.example.entity.Enrollment;

public interface EnrollmentService {
	Enrollment enrollCourse(Enrollment enrollment);

	List<Enrollment> getEnrollmentsByUser(Long userId);
	
	UserCourseResponse getUserWithCourses(Long userId);

}
