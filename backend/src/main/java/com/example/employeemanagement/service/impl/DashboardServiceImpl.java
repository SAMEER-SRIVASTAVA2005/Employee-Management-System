package com.example.employeemanagement.service.impl;

import com.example.employeemanagement.dto.response.DashboardStatsDto;
import com.example.employeemanagement.entity.Department;
import com.example.employeemanagement.entity.Role;
import com.example.employeemanagement.repository.DepartmentRepository;
import com.example.employeemanagement.repository.EmployeeRepository;
import com.example.employeemanagement.repository.UserRepository;
import com.example.employeemanagement.service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class DashboardServiceImpl implements DashboardService {

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private UserRepository userRepository;

    @Override
    public DashboardStatsDto getDashboardStats() {
        long totalEmployees = employeeRepository.count();
        long totalDepartments = departmentRepository.count();
        long totalUsers = userRepository.count();

        Map<String, Long> roleDistribution = new HashMap<>();
        for (Role role : Role.values()) {
            roleDistribution.put(role.name(), userRepository.countByRole(role));
        }

        Map<String, Long> departmentCounts = new HashMap<>();
        List<Department> departments = departmentRepository.findAll();
        for (Department dept : departments) {
            long count = employeeRepository.findByDepartmentId(dept.getId()).size();
            departmentCounts.put(dept.getName(), count);
        }

        return DashboardStatsDto.builder()
                .totalEmployees(totalEmployees)
                .totalDepartments(totalDepartments)
                .totalUsers(totalUsers)
                .roleDistribution(roleDistribution)
                .departmentEmployeeCounts(departmentCounts)
                .build();
    }
}
