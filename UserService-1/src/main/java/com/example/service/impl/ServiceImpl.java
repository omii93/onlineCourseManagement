package com.example.service.impl;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;

import com.example.Appexception.UserNotfoundExcption;
import com.example.entity.User;
import com.example.repo.UserRepository;
import com.example.service.Service;

@org.springframework.stereotype.Service
public class ServiceImpl implements Service {

	@Autowired
	UserRepository userRepo;

	@Override
	public Map<String, String> Register(User user) {

		userRepo.save(user);

		Map<String, String> map = new HashMap<>();
		map.put("message", "User Registered");
		return map;
	}

	// Login user: verify username + password

	@Override
	public User login(String name, String email) {
		return userRepo.findByNameAndEmail(name, email)
				.orElseThrow(() -> new UserNotfoundExcption("User not found with given name and email"));
	}

	@Override
	public List<User> allUser() {
		return userRepo.findAll();
	}

	@Override
	public User getById(Long id) {
		Optional<User> byId = userRepo.findById(id);

		if (byId.isPresent()) {
			return byId.get();
		}

		throw new UserNotfoundExcption("User Not found that ID");

	}

}
