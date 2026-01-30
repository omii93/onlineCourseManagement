package com.example.service.impl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;

import com.example.Appexception.CourseNotfoundExcption;
import com.example.entity.Course;
import com.example.repo.CourseRepository;
import com.example.service.Service;

@org.springframework.stereotype.Service
public class ServiceImpl implements Service {

	@Autowired
	private CourseRepository courseRepo;

	@Override
	public Map<String, String> addCourse(Course course) {
		// TODO Auto-generated method stub
		courseRepo.save(course);
		Map<String, String> map = new HashMap<>();
		map.put("message", "course saved");
		return map;
	}

	@Override
	public List<Course> getall() {

		return courseRepo.findAll();
	}

	@Override
	public Course getById(Long id) {

		Optional<Course> byId = courseRepo.findById(id);

		if (byId.isPresent()) {
			return byId.get();
		}
		throw new CourseNotfoundExcption("course not found that ID");
	}

	@Override
	public Map<String, String> updatecourse(Long id, Course course) {

		Optional<Course> byId = courseRepo.findById(id);

		if (byId.isPresent()) {
			Course course2 = byId.get();
			course2.setCourseName(course.getCourseName());
			course2.setDescription(course.getDescription());
			course2.setDuration(course.getDuration());
			course2.setPrice(course.getPrice());
			course2.setInstructorName(course.getInstructorName());

			courseRepo.save(course2);
			Map<String, String> map = new HashMap<>();
			map.put("message", "course updating");
			return map;
		}
		throw new CourseNotfoundExcption("course not found that ID");
	}

	@Override
	public Map<String, String> deletecourse(Long id) {

		boolean existsById = courseRepo.existsById(id);
		if (existsById == true) {
			courseRepo.deleteById(id);
			Map<String, String> map = new HashMap<>();
			map.put("message", "course Deleted Successfully");
			return map;
		}
		throw new CourseNotfoundExcption("course not found that ID");

	}

}
