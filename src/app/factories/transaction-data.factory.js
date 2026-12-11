(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionDataFactory',['$http','$log','$q',function($http,$log,$q){
var factory={};
var mockTransactions=[
{transactionId:'1',cardId:'1',amount:45.50,category:'Food & Dining',merchant:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'2',cardId:'1',amount:60.00,category:'Fuel',merchant:'Gas Station XYZ',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'3',cardId:'2',amount:120.00,category:'Shopping',merchant:'Store 123',transactionDate:new Date('2024-01-20'),description:'Clothing'},
{transactionId:'4',cardId:'1',amount:200.00,category:'Travel',merchant:'Airline ABC',transactionDate:new Date('2024-02-05'),description:'Flight'},
{transactionId:'5',cardId:'3',amount:80.00,category:'Entertainment',merchant:'Cinema XYZ',transactionDate:new Date('2024-02-10'),description:'Movie'},
{transactionId:'6',cardId:'2',amount:150.00,category:'Utilities',merchant:'Electric Company',transactionDate:new Date('2024-02-15'),description:'Bill'},
{transactionId:'7',cardId:'1',amount:90.00,category:'Healthcare',merchant:'Pharmacy ABC',transactionDate:new Date('2024-03-01'),description:'Medicine'},
{transactionId:'8',cardId:'3',amount:300.00,category:'Education',merchant:'Online Course',transactionDate:new Date('2024-03-10'),description:'Course Fee'},
{transactionId:'9',cardId:'2',amount:50.00,category:'Miscellaneous',merchant:'Various',transactionDate:new Date('2024-03-15'),description:'Other'},
{transactionId:'10',cardId:'1',amount:75.00,category:'Food & Dining',merchant:'Cafe DEF',transactionDate:new Date('2024-03-20'),description:'Lunch'},
{transactionId:'11',cardId:'3',amount:100.00,category:'Shopping',merchant:'Mall Store',transactionDate:new Date('2024-04-01'),description:'Electronics'},
{transactionId:'12',cardId:'2',amount:180.00,category:'Travel',merchant:'Hotel XYZ',transactionDate:new Date('2024-04-10'),description:'Accommodation'}
];
factory.getTransactions=function(months){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(angular.copy(mockTransactions));
},500);
return deferred.promise;
};
return factory;
}]);
})();