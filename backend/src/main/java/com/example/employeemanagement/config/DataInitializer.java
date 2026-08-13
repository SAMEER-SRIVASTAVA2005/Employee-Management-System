package com.example.employeemanagement.config;

import com.example.employeemanagement.entity.Department;
import com.example.employeemanagement.entity.Employee;
import com.example.employeemanagement.entity.Role;
import com.example.employeemanagement.entity.User;
import com.example.employeemanagement.repository.DepartmentRepository;
import com.example.employeemanagement.repository.EmployeeRepository;
import com.example.employeemanagement.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private DepartmentRepository departmentRepository;

    @Autowired
    private EmployeeRepository employeeRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public void run(String... args) throws Exception {
        if (userRepository.count() == 0) {
            // 1. Create Users
            User adminUser = User.builder()
                    .username("admin")
                    .email("admin@company.com")
                    .password(passwordEncoder.encode("admin123"))
                    .role(Role.ROLE_ADMIN)
                    .build();

            User hrUser = User.builder()
                    .username("hr_manager")
                    .email("hr@company.com")
                    .password(passwordEncoder.encode("hr123"))
                    .role(Role.ROLE_HR)
                    .build();

            User empUser1 = User.builder()
                    .username("john_doe")
                    .email("john.doe@company.com")
                    .password(passwordEncoder.encode("emp123"))
                    .role(Role.ROLE_EMPLOYEE)
                    .build();

            User empUser2 = User.builder()
                    .username("jane_smith")
                    .email("jane.smith@company.com")
                    .password(passwordEncoder.encode("emp123"))
                    .role(Role.ROLE_EMPLOYEE)
                    .build();

            adminUser = userRepository.save(adminUser);
            hrUser = userRepository.save(hrUser);
            empUser1 = userRepository.save(empUser1);
            empUser2 = userRepository.save(empUser2);

            // 2. Create Departments
            Department engineering = Department.builder()
                    .name("Engineering")
                    .description("Software Development, QA, Infrastructure, and DevOps")
                    .build();

            Department hrDept = Department.builder()
                    .name("Human Resources")
                    .description("Talent Acquisition, Employee Relations, and Payroll")
                    .build();

            Department sales = Department.builder()
                    .name("Sales & Marketing")
                    .description("Client Acquisition, Product Branding, and Revenue")
                    .build();

            Department finance = Department.builder()
                    .name("Finance")
                    .description("Accounting, Financial Planning, and Auditing")
                    .build();

            engineering = departmentRepository.save(engineering);
            hrDept = departmentRepository.save(hrDept);
            sales = departmentRepository.save(sales);
            finance = departmentRepository.save(finance);

            // 3. Create Employees
            Employee emp1 = Employee.builder()
                    .employeeCode("EMP001")
                    .firstName("Alex")
                    .lastName("Vance")
                    .email("admin@company.com")
                    .phone("+1 555-0192")
                    .designation("VP of Technology & Systems")
                    .salary(new BigDecimal("125000.00"))
                    .joiningDate(LocalDate.of(2022, 1, 15))
                    .department(engineering)
                    .user(adminUser)
                    .build();

            Employee emp2 = Employee.builder()
                    .employeeCode("EMP002")
                    .firstName("Sarah")
                    .lastName("Conner")
                    .email("hr@company.com")
                    .phone("+1 555-0184")
                    .designation("Head of Talent & Culture")
                    .salary(new BigDecimal("95000.00"))
                    .joiningDate(LocalDate.of(2022, 3, 1))
                    .department(hrDept)
                    .user(hrUser)
                    .build();

            Employee emp3 = Employee.builder()
                    .employeeCode("EMP003")
                    .firstName("John")
                    .lastName("Doe")
                    .email("john.doe@company.com")
                    .phone("+1 555-0145")
                    .designation("Senior Java Developer")
                    .salary(new BigDecimal("88000.00"))
                    .joiningDate(LocalDate.of(2023, 5, 10))
                    .department(engineering)
                    .user(empUser1)
                    .build();

            Employee emp4 = Employee.builder()
                    .employeeCode("EMP004")
                    .firstName("Jane")
                    .lastName("Smith")
                    .email("jane.smith@company.com")
                    .phone("+1 555-0177")
                    .designation("Frontend UI Specialist")
                    .salary(new BigDecimal("82000.00"))
                    .joiningDate(LocalDate.of(2023, 8, 20))
                    .department(engineering)
                    .user(empUser2)
                    .build();

            Employee emp5 = Employee.builder()
                    .employeeCode("EMP005")
                    .firstName("Michael")
                    .lastName("Scott")
                    .email("m.scott@company.com")
                    .phone("+1 555-0111")
                    .designation("Regional Sales Director")
                    .salary(new BigDecimal("90000.00"))
                    .joiningDate(LocalDate.of(2021, 11, 5))
                    .department(sales)
                    .build();

            employeeRepository.save(emp1);
            employeeRepository.save(emp2);
            employeeRepository.save(emp3);
            employeeRepository.save(emp4);
            employeeRepository.save(emp5);

            System.out.println(">>> Demo data seeded successfully for Employee Management Application <<<");
        }
    }
}
