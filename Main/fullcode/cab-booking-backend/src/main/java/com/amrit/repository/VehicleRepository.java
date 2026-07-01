package com.amrit.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.amrit.modal.Vehicle;

public interface VehicleRepository extends JpaRepository<Vehicle, Integer> {

}
