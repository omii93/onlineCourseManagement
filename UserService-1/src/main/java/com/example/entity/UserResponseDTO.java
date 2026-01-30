package com.example.entity;


import com.fasterxml.jackson.annotation.JsonProperty;

public class UserResponseDTO {

    private Long userId;
    private String name;
    private String email;
    private String role;

    public UserResponseDTO(User user) {
        this.userId = user.getUserId();
        this.name = user.getName();
        this.email = user.getEmail();
        this.role = user.getRole();
    }

    @JsonProperty("userId")
    public Long getUserId() { return userId; }

    @JsonProperty("name")
    public String getName() { return name; }

    @JsonProperty("email")
    public String getEmail() { return email; }

    @JsonProperty("role")
    public String getRole() { return role; }
}

