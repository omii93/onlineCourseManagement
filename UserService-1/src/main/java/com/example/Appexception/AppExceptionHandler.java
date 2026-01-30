 package com.example.Appexception;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class AppExceptionHandler {

	@ExceptionHandler
	public ResponseEntity<Errorresponse> handlerException(Exception e) {
		Errorresponse resp = new Errorresponse();

		resp.setMsg(e.getMessage());
		resp.setDatetime(LocalDateTime.now());

		return new ResponseEntity<Errorresponse>(resp, HttpStatus.INTERNAL_SERVER_ERROR);
	}
}
