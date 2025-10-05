class Employee {
    constructor(name, department){
        this.name = name;
        this.department = department;
    }
    describe(){
        return `${this.name}: ${this.department}`;
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }
    describe(){
        return `${this.name} has a team size of ${this.teamSize} for the people in ${this.department}`;
    }
}

let mgr1 = new Manager("Misty Smith", "Marketing", 10);
let mgr2 = new Manager("Sally Cross", "IT", 15);

let emp1 = new Employee("Harley", "Marketing");
let emp2 = new Employee("Zach", "IT");
let emp3 = new Employee("Max", "Customer Service");


class Company {
    constructor(){
        this.employee = [];
    }

    addEmployee(employee) {
        this.employee.push(employee);
    }

    listEmployees(){
        this.employee.forEach(emp => {
            console.log(emp.describe());
        });
    }
}
// cpy means Company
let cpy = new Company();

cpy.addEmployee(mgr1);
cpy.addEmployee(mgr2);
cpy.addEmployee(emp1);
cpy.addEmployee(emp2);
cpy.addEmployee(emp3);

cpy.listEmployees();
