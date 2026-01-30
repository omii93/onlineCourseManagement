package com.example.dto;

import java.util.List;

import lombok.Data;

@Data
public class UserCourseResponse {

	private UserDto user;
	private List<CourseDto> courses;

}
