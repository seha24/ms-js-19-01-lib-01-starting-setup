const customers = ['Jack', 'James', 'Kate'];
const activeCustomers = ['Jack', 'James'];

const inactiveCustomers = _.difference(customers, activeCustomers);
console.log(inactiveCustomers);
