package com.example.service;

import java.util.List;
import java.util.Map;

import com.example.entity.Course;

public interface Service {

	Map<String, String> addCourse(Course course);

	List<Course> getall();

	Course getById(Long id);

	Map<String, String> updatecourse(Long id, Course course);

	Map<String, String> deletecourse(Long id);

}
