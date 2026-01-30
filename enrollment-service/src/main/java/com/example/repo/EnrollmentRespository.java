package com.example.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.entity.Enrollment;

public interface EnrollmentRespository extends JpaRepository<Enrollment, Long> {

	 List<Enrollment> findByUserId(Long userId);
}
