package com.example.employeemanagement.dto.response;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Map;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DashboardStatsDto {
    private long totalEmployees;
    private long totalDepartments;
    private long totalUsers;
    private Map<String, Long> roleDistribution;
    private Map<String, Long> departmentEmployeeCounts;
}
