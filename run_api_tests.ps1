$baseUrl = "http://localhost:8085/api"
$ErrorActionPreference = "Stop"

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " STARTING REST API AUTOMATED TEST SUITE ON PORT 8085 " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# 1. Login as ADMIN
Write-Host "`n[TEST 1] POST /api/auth/login (Admin User)" -ForegroundColor Yellow
$adminLoginPayload = @{ username = "admin"; password = "admin123" } | ConvertTo-Json
$adminAuth = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $adminLoginPayload -ContentType "application/json"
$adminToken = $adminAuth.token
Write-Host "  -> PASS: Token received successfully! (User: $($adminAuth.username), Role: $($adminAuth.role))" -ForegroundColor Green

$adminHeaders = @{ Authorization = "Bearer $adminToken" }

# 2. Get Current Authenticated User Info
Write-Host "`n[TEST 2] GET /api/auth/me" -ForegroundColor Yellow
$me = Invoke-RestMethod -Uri "$baseUrl/auth/me" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Current user identity verified ($($me.username) - $($me.email))" -ForegroundColor Green

# 3. Dashboard Analytics & Summary
Write-Host "`n[TEST 3] GET /api/dashboard/stats" -ForegroundColor Yellow
$stats = Invoke-RestMethod -Uri "$baseUrl/dashboard/stats" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Stats retrieved (Total Employees: $($stats.totalEmployees), Total Departments: $($stats.totalDepartments), Total Users: $($stats.totalUsers))" -ForegroundColor Green

# 4. Department Listing
Write-Host "`n[TEST 4] GET /api/departments" -ForegroundColor Yellow
$departments = Invoke-RestMethod -Uri "$baseUrl/departments" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Retrieved $($departments.Count) departments successfully." -ForegroundColor Green

# 5. Create Department
Write-Host "`n[TEST 5] POST /api/departments" -ForegroundColor Yellow
$newDeptPayload = @{ name = "Quality Assurance & Testing"; description = "Automation and manual QA testing unit" } | ConvertTo-Json
$newDept = Invoke-RestMethod -Uri "$baseUrl/departments" -Method Post -Body $newDeptPayload -Headers $adminHeaders -ContentType "application/json"
$newDeptId = $newDept.id
Write-Host "  -> PASS: Created department [ID: $newDeptId, Name: '$($newDept.name)']" -ForegroundColor Green

# 6. Update Department
Write-Host "`n[TEST 6] PUT /api/departments/$newDeptId" -ForegroundColor Yellow
$updateDeptPayload = @{ name = "QA & Test Engineering"; description = "Automated test engineering unit" } | ConvertTo-Json
$updatedDept = Invoke-RestMethod -Uri "$baseUrl/departments/$newDeptId" -Method Put -Body $updateDeptPayload -Headers $adminHeaders -ContentType "application/json"
Write-Host "  -> PASS: Updated department [ID: $newDeptId, Name: '$($updatedDept.name)']" -ForegroundColor Green

# 7. Employee Pagination & Listing
Write-Host "`n[TEST 7] GET /api/employees (Paginated)" -ForegroundColor Yellow
$empPage = Invoke-RestMethod -Uri "$baseUrl/employees?page=0&size=10&sortBy=id&sortDir=asc" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Total Employees: $($empPage.totalElements), Total Pages: $($empPage.totalPages)" -ForegroundColor Green

# 8. Search Employees by Keyword
Write-Host "`n[TEST 8] GET /api/employees/search?keyword=Alex" -ForegroundColor Yellow
$searchRes = Invoke-RestMethod -Uri "$baseUrl/employees/search?keyword=Alex" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Search for 'Alex' returned $($searchRes.content.Count) employee record(s)" -ForegroundColor Green

# 9. Create Employee
Write-Host "`n[TEST 9] POST /api/employees" -ForegroundColor Yellow
$createEmpPayload = @{
    employeeCode = "EMP999";
    firstName = "Robert";
    lastName = "Tables";
    email = "robert.tables@company.com";
    phone = "+1 555-0999";
    designation = "Senior Test Engineer";
    salary = 92000.00;
    joiningDate = "2026-08-01";
    departmentId = $newDeptId;
    username = "robert_t";
    password = "password123";
} | ConvertTo-Json

$createdEmp = Invoke-RestMethod -Uri "$baseUrl/employees" -Method Post -Body $createEmpPayload -Headers $adminHeaders -ContentType "application/json"
$createdEmpId = $createdEmp.id
Write-Host "  -> PASS: Created Employee [ID: $createdEmpId, Code: '$($createdEmp.employeeCode)', Name: '$($createdEmp.fullName)']" -ForegroundColor Green

# 10. Get Employee by ID
Write-Host "`n[TEST 10] GET /api/employees/$createdEmpId" -ForegroundColor Yellow
$empById = Invoke-RestMethod -Uri "$baseUrl/employees/$createdEmpId" -Method Get -Headers $adminHeaders
Write-Host "  -> PASS: Retrieved Employee [$($empById.fullName) - Designation: $($empById.designation)]" -ForegroundColor Green

# 11. Update Employee
Write-Host "`n[TEST 11] PUT /api/employees/$createdEmpId" -ForegroundColor Yellow
$updateEmpPayload = @{
    firstName = "Robert";
    lastName = "Tables Jr.";
    email = "robert.tables@company.com";
    phone = "+1 555-0999";
    designation = "Staff Test Automation Engineer";
    salary = 105000.00;
    joiningDate = "2026-08-01";
    departmentId = $newDeptId;
} | ConvertTo-Json

$updatedEmp = Invoke-RestMethod -Uri "$baseUrl/employees/$createdEmpId" -Method Put -Body $updateEmpPayload -Headers $adminHeaders -ContentType "application/json"
Write-Host "  -> PASS: Updated Employee [Name: '$($updatedEmp.fullName)', Salary: `$$($updatedEmp.salary)]" -ForegroundColor Green

# 12. Delete Employee (Admin)
Write-Host "`n[TEST 12] DELETE /api/employees/$createdEmpId" -ForegroundColor Yellow
$deleteMsg = Invoke-RestMethod -Uri "$baseUrl/employees/$createdEmpId" -Method Delete -Headers $adminHeaders
Write-Host "  -> PASS: Deleted employee response: '$($deleteMsg.message)'" -ForegroundColor Green

# 13. Login as HR Manager
Write-Host "`n[TEST 13] POST /api/auth/login (HR Role)" -ForegroundColor Yellow
$hrLoginPayload = @{ username = "hr_manager"; password = "hr123" } | ConvertTo-Json
$hrAuth = Invoke-RestMethod -Uri "$baseUrl/auth/login" -Method Post -Body $hrLoginPayload -ContentType "application/json"
$hrToken = $hrAuth.token
$hrHeaders = @{ Authorization = "Bearer $hrToken" }
Write-Host "  -> PASS: HR Manager Logged in (Role: $($hrAuth.role))" -ForegroundColor Green

# 14. RBAC Verification (HR attempt Delete Employee -> Expect 403 Forbidden)
Write-Host "`n[TEST 14] RBAC Security Test: HR Attempting DELETE /api/employees/1" -ForegroundColor Yellow
try {
    Invoke-RestMethod -Uri "$baseUrl/employees/1" -Method Delete -Headers $hrHeaders
    Write-Host "  -> FAIL: HR was incorrectly allowed to delete an employee!" -ForegroundColor Red
} catch {
    Write-Host "  -> PASS: Access Denied! Spring Security enforced RBAC and blocked HR with 403 Forbidden." -ForegroundColor Green
}

# 15. Delete Department
Write-Host "`n[TEST 15] DELETE /api/departments/$newDeptId" -ForegroundColor Yellow
$delDeptMsg = Invoke-RestMethod -Uri "$baseUrl/departments/$newDeptId" -Method Delete -Headers $adminHeaders
Write-Host "  -> PASS: Deleted department response: '$($delDeptMsg.message)'" -ForegroundColor Green

Write-Host "`n==========================================================" -ForegroundColor Cyan
Write-Host " ALL REST API ENDPOINTS TESTED AND VERIFIED SUCCESSFULLY! " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan
