package com.example.feign;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

import com.example.dto.CourseDto;

@FeignClient(name="COURSE-SERVICE")
public interface CourseClient {
	
	@GetMapping("/courses/{id}")
	CourseDto getCourseById(@PathVariable Long id);

}
