(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
this.getMonthlyTransactions=function(){
var deferred=$q.defer();
var currentDate=new Date();
var startDate=new Date(currentDate.getFullYear(),currentDate.getMonth(),1);
var endDate=new Date(currentDate.getFullYear(),currentDate.getMonth()+1,0);
var mockTransactions=[{transactionId:'txn1',cardId:'card1',amount:150.50,date:new Date('2024-01-05'),category:'Food & Dining'},{transactionId:'txn2',cardId:'card1',amount:75.00,date:new Date('2024-01-08'),category:'Fuel'},{transactionId:'txn3',cardId:'card2',amount:320.00,date:new Date('2024-01-10'),category:'Shopping'},{transactionId:'txn4',cardId:'card1',amount:500.00,date:new Date('2024-01-12'),category:'Travel'},{transactionId:'txn5',cardId:'card3',amount:45.00,date:new Date('2024-01-15'),category:'Entertainment'},{transactionId:'txn6',cardId:'card2',amount:120.00,date:new Date('2024-01-18'),category:'Utilities'},{transactionId:'txn7',cardId:'card1',amount:200.00,date:new Date('2024-01-20'),category:'Healthcare'},{transactionId:'txn8',cardId:'card3',amount:85.00,date:new Date('2024-01-22'),category:'Food & Dining'},{transactionId:'txn9',cardId:'card2',amount:60.00,date:new Date('2024-01-25'),category:'Fuel'},{transactionId:'txn10',cardId:'card1',amount:150.00,date:new Date('2024-01-28'),category:'Miscellaneous'}];
setTimeout(function(){deferred.resolve(mockTransactions);},200);
return deferred.promise;
};
this.getTransactions=function(startDate,endDate){
var deferred=$q.defer();
var mockTransactions=[{transactionId:'txn1',cardId:'card1',amount:150.50,date:new Date('2024-01-05'),category:'Food & Dining'},{transactionId:'txn2',cardId:'card1',amount:75.00,date:new Date('2024-01-08'),category:'Fuel'},{transactionId:'txn3',cardId:'card2',amount:320.00,date:new Date('2024-01-10'),category:'Shopping'},{transactionId:'txn4',cardId:'card1',amount:500.00,date:new Date('2024-01-12'),category:'Travel'},{transactionId:'txn5',cardId:'card3',amount:45.00,date:new Date('2024-01-15'),category:'Entertainment'},{transactionId:'txn6',cardId:'card2',amount:120.00,date:new Date('2024-01-18'),category:'Utilities'},{transactionId:'txn7',cardId:'card1',amount:200.00,date:new Date('2024-01-20'),category:'Healthcare'},{transactionId:'txn8',cardId:'card3',amount:85.00,date:new Date('2024-01-22'),category:'Food & Dining'},{transactionId:'txn9',cardId:'card2',amount:60.00,date:new Date('2024-01-25'),category:'Fuel'},{transactionId:'txn10',cardId:'card1',amount:150.00,date:new Date('2024-01-28'),category:'Miscellaneous'},{transactionId:'txn11',cardId:'card1',amount:180.00,date:new Date('2023-12-05'),category:'Food & Dining'},{transactionId:'txn12',cardId:'card2',amount:90.00,date:new Date('2023-12-10'),category:'Fuel'},{transactionId:'txn13',cardId:'card3',amount:400.00,date:new Date('2023-12-15'),category:'Shopping'},{transactionId:'txn14',cardId:'card1',amount:250.00,date:new Date('2023-11-08'),category:'Travel'},{transactionId:'txn15',cardId:'card2',amount:70.00,date:new Date('2023-11-12'),category:'Entertainment'}];
setTimeout(function(){deferred.resolve(mockTransactions);},200);
return deferred.promise;
};
}]);
})();