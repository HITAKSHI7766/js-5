 class Pencile{
 
  name;
  com;
  type;
  price;

  createPencile(name,com, type, price){
    console.log(name,com, type, price)
  }  
}

let p1 = new Pencile();
p1.createPencile("Apsara", "Apsara", "Normal", 12)
p1.createPencile("Nataraj", "Nataraj", "Red", 8)
p1.createPencile("Doms", "Doms", "Extra Dark", 15)
<!-- ----------------------- -->

class Person{
 
  name;
  age;
  color;
  salary;
 
  getPersonData(name, age, color, salary){
    console.log(name, age, color, salary)
  }
 
}

let p1 = new Person();
p1.getPersonData("Bravo", 55, "Kalua", 12000);
p1.getPersonData("Bravo", 55, "Kalua", 12000);
p1.getPersonData("Bravo", 55, "Kalua", 12000);
<!-- ------------------------------------------------------- -->

class Mobile{
  name;
  com;
  call;
  cam;
  price;
 
  constructor(name, com, call, cam, price){
    this.name = name;
    this.com = com;
    this.call = call;
    this.cam = cam;
    this.price = price;
  }
}

let m1 = new Mobile("S 22 Ultra", "Samsung", "YES", "YES", 12000);
let m2 = new Mobile("J-2", "Samsung", "YES", "YES", 12000);
console.log(m1,"\n\n",m2);
<!-- ----------------------------- -->
class Employee{
  id;
  name;
  age;
  sal;
  dept;
 
  constructor(id, name, age, sal, dept){
    this.id = id;
    this.name = name;
    this.age = age;
    this.sal = sal;
    this.dept = dept;
  }
}

class Manager extends Employee {
 
 
 
  constructor(id, name, age, sal, dept, inn, cab){
    super(id, name, age, sal, dept)
    this.inn = inn;
    this.cab = cab;
  }
 
}

//let e1 = new Employee(101, "Sachin", 99, 12000, "A & A");
let obj = new Manager(111, "Santram P", 31, 12000, "M", 500, "YES")
console.log(obj)



<!-- ------------------------------------------------------------------------- -->

class A{
  x;
  constructor(x){
    this.x = x;
  }
}

let obj = new A(10);
console.log(obj)
<!-- ___________________ -->

class Test{
 
  show(a){
    console.log(a)
  }
 
  show(a,b){
    console.log(a,b)
  }
  show(a,b,c){
    console.log(a,b,c)
  }
  show(a,b,c,d){
    console.log(a,b,c,d)
  }
}

let obj = new Test();
obj.show(12);
obj.show(12, 12);
obj.show(12,12,12);
obj.show(12,12,12,12);