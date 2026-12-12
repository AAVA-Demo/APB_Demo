angular.module('transactionModule').filter('transactionFilter', [function() {
return function(transactions, filterCriteria) {
if (!filterCriteria) {
return transactions;
}
return transactions.filter(function(txn) {
let match = true;
if (filterCriteria.merchant && txn.merchantName.toLowerCase().indexOf(filterCriteria.merchant.toLowerCase()) === -1) {
match = false;
}
if (filterCriteria.cardId && txn.cardId !== filterCriteria.cardId) {
match = false;
}
if (filterCriteria.startDate) {
const txnDate = new Date(txn.transactionDate);
const startDate = new Date(filterCriteria.startDate);
if (txnDate < startDate) {
match = false;
}
}
if (filterCriteria.endDate) {
const txnDate = new Date(txn.transactionDate);
const endDate = new Date(filterCriteria.endDate);
if (txnDate > endDate) {
match = false;
}
}
return match;
});
};
}]);