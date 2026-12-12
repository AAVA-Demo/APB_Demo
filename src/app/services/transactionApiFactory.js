(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q',function($http,$q){
var factory={};
factory.getTransactions=function(dateRange){
var deferred=$q.defer();
var mockTransactions=[
{transactionId:'t1',cardId:'1',amount:500,merchantName:'Restaurant A',category:'Food & Dining',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'t2',cardId:'1',amount:2000,merchantName:'Gas Station',category:'Fuel',transactionDate:new Date('2024-01-18'),description:'Fuel'},
{transactionId:'t3',cardId:'2',amount:3000,merchantName:'Mall',category:'Shopping',transactionDate:new Date('2024-01-20'),description:'Clothes'},
{transactionId:'t4',cardId:'1',amount:1500,merchantName:'Airline',category:'Travel',transactionDate:new Date('2024-01-22'),description:'Flight'},
{transactionId:'t5',cardId:'3',amount:800,merchantName:'Cinema',category:'Entertainment',transactionDate:new Date('2024-01-25'),description:'Movie'},
{transactionId:'t6',cardId:'2',amount:1200,merchantName:'Electric Co',category:'Utilities',transactionDate:new Date('2024-01-28'),description:'Bill'},
{transactionId:'t7',cardId:'1',amount:600,merchantName:'Pharmacy',category:'Healthcare',transactionDate:new Date('2024-02-01'),description:'Medicine'},
{transactionId:'t8',cardId:'3',amount:2500,merchantName:'University',category:'Education',transactionDate:new Date('2024-02-05'),description:'Fees'},
{transactionId:'t9',cardId:'2',amount:400,merchantName:'Store',category:'Miscellaneous',transactionDate:new Date('2024-02-08'),description:'Misc'},
{transactionId:'t10',cardId:'1',amount:700,merchantName:'Cafe',category:'Food & Dining',transactionDate:new Date('2024-02-10'),description:'Coffee'},
{transactionId:'t11',cardId:'2',amount:1800,merchantName:'Supermarket',category:'Shopping',transactionDate:new Date('2024-02-12'),description:'Groceries'},
{transactionId:'t12',cardId:'3',amount:950,merchantName:'Spa',category:'Entertainment',transactionDate:new Date('2024-02-14'),description:'Relaxation'}
];
setTimeout(function(){
deferred.resolve(mockTransactions);
},250);
return deferred.promise;
};
return factory;
}]);
})();