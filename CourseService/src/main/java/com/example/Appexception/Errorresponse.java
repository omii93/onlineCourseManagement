package com.example.Appexception;

import java.time.LocalDateTime;

import lombok.Data;

@Data
public class Errorresponse {

	String msg;
	
	LocalDateTime datetime;

}
