(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',TransactionService);
TransactionService.$inject=['$http','$q','AuthService'];
function TransactionService($http,$q,AuthService){
var vm=this;
var mockTransactions=[{transactionId:'txn_001',cardId:'card_001',amount:85.50,category:'Food & Dining',merchantName:'Starbucks',transactionDate:new Date('2024-01-15'),description:'Coffee'},{transactionId:'txn_002',cardId:'card_001',amount:120.00,category:'Fuel',merchantName:'Shell',transactionDate:new Date('2024-01-16'),description:'Gas'},{transactionId:'txn_003',cardId:'card_002',amount:250.00,category:'Shopping',merchantName:'Amazon',transactionDate:new Date('2024-01-17'),description:'Electronics'},{transactionId:'txn_004',cardId:'card_001',amount:450.00,category:'Travel',merchantName:'United Airlines',transactionDate:new Date('2024-01-18'),description:'Flight ticket'},{transactionId:'txn_005',cardId:'card_003',amount:75.25,category:'Entertainment',merchantName:'Netflix',transactionDate:new Date('2024-01-19'),description:'Subscription'},{transactionId:'txn_006',cardId:'card_002',amount:180.00,category:'Utilities',merchantName:'Electric Company',transactionDate:new Date('2024-01-20'),description:'Electricity bill'},{transactionId:'txn_007',cardId:'card_001',amount:320.00,category:'Healthcare',merchantName:'City Hospital',transactionDate:new Date('2024-01-21'),description:'Medical checkup'},{transactionId:'txn_008',cardId:'card_003',amount:500.00,category:'Education',merchantName:'Coursera',transactionDate:new Date('2024-01-22'),description:'Online course'},{transactionId:'txn_009',cardId:'card_002',amount:95.00,category:'Miscellaneous',merchantName:'Office Depot',transactionDate:new Date('2024-01-23'),description:'Stationery'},{transactionId:'txn_010',cardId:'card_001',amount:200.00,category:'Food & Dining',merchantName:'Olive Garden',transactionDate:new Date('2024-01-24'),description:'Dinner'},{transactionId:'txn_011',cardId:'card_003',amount:150.00,category:'Fuel',merchantName:'BP',transactionDate:new Date('2024-01-25'),description:'Gas'},{transactionId:'txn_012',cardId:'card_002',amount:380.00,category:'Shopping',merchantName:'Best Buy',transactionDate:new Date('2024-01-26'),description:'Laptop accessories'}];
vm.getTransactions=function(userId,dateRange){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTransactions);
},250);
return deferred.promise;
};
vm.getTransactionsByCard=function(cardId){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions.filter(function(t){return t.cardId===cardId;});
deferred.resolve(filtered);
},200);
return deferred.promise;
};
}
})();