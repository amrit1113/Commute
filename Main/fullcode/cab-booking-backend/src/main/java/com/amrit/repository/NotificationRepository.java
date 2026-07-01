package com.amrit.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amrit.modal.Notification;

public interface NotificationRepository extends JpaRepository<Notification, Integer>{

}
