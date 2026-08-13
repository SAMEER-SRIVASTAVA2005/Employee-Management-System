package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.request.DepartmentRequest;
import com.example.employeemanagement.dto.response.DepartmentResponseDto;

import java.util.List;

public interface DepartmentService {
    List<DepartmentResponseDto> getAllDepartments();
    DepartmentResponseDto getDepartmentById(Long id);
    DepartmentResponseDto createDepartment(DepartmentRequest departmentRequest);
    DepartmentResponseDto updateDepartment(Long id, DepartmentRequest departmentRequest);
    void deleteDepartment(Long id);
}
