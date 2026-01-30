package com.example.rest;

import java.util.List;
import java.util.Map;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;


import com.example.entity.LoginRequestDTO;
import com.example.entity.User;
import com.example.entity.UserResponseDTO;
import com.example.service.Service;
import com.example.service.impl.ServiceImpl;

@RestController
public class Restcontroller {

	@Autowired
	Service service;

	@PostMapping("/users")
	public ResponseEntity<Map<String, String>> Register(@RequestBody User user) {
		Map<String, String> msg = service.Register(user);

		return new ResponseEntity<Map<String, String>>(msg, HttpStatus.CREATED);
	}

	@PostMapping("/users/login")
	public ResponseEntity<UserResponseDTO> login(@RequestBody LoginRequestDTO request) {

		User user = service.login(request.getName(), request.getEmail());
		return ResponseEntity.ok(new UserResponseDTO(user));

	}

	@GetMapping("/users")
	public ResponseEntity<List<User>> getAllUser() {
		List<User> msg = service.allUser();

		return new ResponseEntity<List<User>>(msg, HttpStatus.OK);
	}

	@GetMapping("/users/{id}")
	public ResponseEntity<User> getUserDetails(@PathVariable Long id) {
		User byId = service.getById(id);
		return new ResponseEntity<User>(byId, HttpStatus.OK);
	}

}
