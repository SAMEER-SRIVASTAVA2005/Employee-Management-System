package com.example.employeemanagement.service;

import com.example.employeemanagement.dto.request.EmployeeCreateRequest;
import com.example.employeemanagement.dto.request.EmployeeUpdateRequest;
import com.example.employeemanagement.dto.response.EmployeeResponseDto;
import com.example.employeemanagement.dto.response.PageResponse;

import java.util.List;

public interface EmployeeService {
    PageResponse<EmployeeResponseDto> getAllEmployees(int pageNo, int pageSize, String sortBy, String sortDir, Long departmentId, String keyword);
    EmployeeResponseDto getEmployeeById(Long id);
    EmployeeResponseDto getEmployeeByUserId(Long userId);
    EmployeeResponseDto createEmployee(EmployeeCreateRequest request);
    EmployeeResponseDto updateEmployee(Long id, EmployeeUpdateRequest request);
    void deleteEmployee(Long id);
    List<EmployeeResponseDto> getEmployeesByDepartment(Long departmentId);
}
