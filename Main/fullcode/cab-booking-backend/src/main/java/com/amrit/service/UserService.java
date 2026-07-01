package com.amrit.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.amrit.exception.DriverException;
import com.amrit.exception.UserException;
import com.amrit.modal.Ride;
import com.amrit.modal.User;


public interface UserService {
	
	public User createUser(User user) throws UserException;
	
	public User getReqUserProfile(String token) throws UserException;
	
	public User findUserById(Integer Id) throws UserException;
	
	public User findUserByEmail(String email) throws UserException;
	
	public User findUserByToken(String token) throws UserException;
	
	public List<Ride> completedRids(Integer userId) throws UserException;
	

}
