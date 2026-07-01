package com.amrit.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amrit.modal.License;

public interface LicenseRepository extends JpaRepository<License, Integer> {

}
