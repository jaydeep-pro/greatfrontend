let name = {
  firstName: "Jaydeep",
  lastName: "Jangid",
};

let printName = function (hometown) {
  console.log(this.firstName + " " + this.lastName + " " + hometown);
};

const printMyName = printName.bind(name, "Jaipur");
printMyName();

Function.prototype.mybind = function (...args) {
  let obj = this;
  params = args.slice(1)
  return function (...args2) {
    obj.apply(args[0], [...params, ...args2]);
  };
};

const printMyName2 = printName.mybind(name, "Jaipur");
printMyName2();
