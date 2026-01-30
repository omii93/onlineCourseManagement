package com.example.service;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import com.example.entity.User;

public interface Service {

	Map<String, String> Register(User user);

	List<User> allUser();

	User getById(Long id);

	User login(String name, String email);

	
	
}
