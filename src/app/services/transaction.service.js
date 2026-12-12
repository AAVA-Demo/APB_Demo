(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q','AuthService',function($http,$q,AuthService){
var mockTransactions=[{transactionId:'txn-001',cardId:'card-001',amount:1200,category:'Food & Dining',merchant:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner'},{transactionId:'txn-002',cardId:'card-001',amount:3500,category:'Fuel',merchant:'Gas Station XYZ',transactionDate:new Date('2024-01-18'),description:'Fuel'},{transactionId:'txn-003',cardId:'card-002',amount:8500,category:'Shopping',merchant:'Mall Store',transactionDate:new Date('2024-01-20'),description:'Clothing'},{transactionId:'txn-004',cardId:'card-003',amount:15000,category:'Travel',merchant:'Airline',transactionDate:new Date('2024-01-25'),description:'Flight Booking'},{transactionId:'txn-005',cardId:'card-001',amount:2500,category:'Entertainment',merchant:'Cinema',transactionDate:new Date('2024-02-05'),description:'Movie Tickets'},{transactionId:'txn-006',cardId:'card-002',amount:1800,category:'Utilities',merchant:'Electric Company',transactionDate:new Date('2024-02-10'),description:'Electricity Bill'},{transactionId:'txn-007',cardId:'card-003',amount:5000,category:'Healthcare',merchant:'Hospital',transactionDate:new Date('2024-02-15'),description:'Medical Checkup'},{transactionId:'txn-008',cardId:'card-001',amount:12000,category:'Education',merchant:'University',transactionDate:new Date('2024-02-20'),description:'Course Fee'},{transactionId:'txn-009',cardId:'card-002',amount:800,category:'Miscellaneous',merchant:'Online Store',transactionDate:new Date('2024-03-01'),description:'Misc Purchase'}];
return{
getTransactions:function(dateRange){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions;
if(dateRange&&dateRange.startDate&&dateRange.endDate){
filtered=mockTransactions.filter(function(txn){
return txn.transactionDate>=dateRange.startDate&&txn.transactionDate<=dateRange.endDate;
});
}
deferred.resolve(angular.copy(filtered));
},400);
return deferred.promise;
},
getMonthlyData:function(){
var deferred=$q.defer();
var currentMonth=new Date().getMonth();
var currentYear=new Date().getFullYear();
var monthlyTransactions=mockTransactions.filter(function(txn){
return txn.transactionDate.getMonth()===currentMonth&&txn.transactionDate.getFullYear()===currentYear;
});
var totalSpend=monthlyTransactions.reduce(function(sum,txn){return sum+txn.amount;},0);
setTimeout(function(){
deferred.resolve({currentMonthSpend:totalSpend,totalOutstanding:37000});
},200);
return deferred.promise;
}
};
}]);
})();