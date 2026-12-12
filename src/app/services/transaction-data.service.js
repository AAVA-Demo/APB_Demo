(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
self.getTransactions=function(userId,dateRange){
var deferred=$q.defer();
var mockTransactions=[
{transactionId:'txn-001',cardId:'card-001',amount:1200,category:'Food & Dining',date:new Date('2024-01-15'),description:'Restaurant'},
{transactionId:'txn-002',cardId:'card-001',amount:3500,category:'Shopping',date:new Date('2024-01-18'),description:'Electronics'},
{transactionId:'txn-003',cardId:'card-001',amount:800,category:'Fuel',date:new Date('2024-01-20'),description:'Gas Station'},
{transactionId:'txn-004',cardId:'card-002',amount:5000,category:'Travel',date:new Date('2024-01-22'),description:'Flight Booking'},
{transactionId:'txn-005',cardId:'card-002',amount:1500,category:'Entertainment',date:new Date('2024-01-25'),description:'Concert Tickets'},
{transactionId:'txn-006',cardId:'card-003',amount:2200,category:'Utilities',date:new Date('2024-01-28'),description:'Electric Bill'},
{transactionId:'txn-007',cardId:'card-003',amount:3000,category:'Healthcare',date:new Date('2024-02-02'),description:'Medical'},
{transactionId:'txn-008',cardId:'card-001',amount:1800,category:'Education',date:new Date('2024-02-05'),description:'Course Fee'},
{transactionId:'txn-009',cardId:'card-002',amount:900,category:'Miscellaneous',date:new Date('2024-02-08'),description:'Other'},
{transactionId:'txn-010',cardId:'card-001',amount:2500,category:'Food & Dining',date:new Date('2024-02-10'),description:'Groceries'},
{transactionId:'txn-011',cardId:'card-002',amount:4200,category:'Shopping',date:new Date('2024-02-12'),description:'Clothing'},
{transactionId:'txn-012',cardId:'card-003',amount:1100,category:'Fuel',date:new Date('2024-02-15'),description:'Gas Station'},
{transactionId:'txn-013',cardId:'card-001',amount:6500,category:'Travel',date:new Date('2024-02-18'),description:'Hotel'},
{transactionId:'txn-014',cardId:'card-003',amount:2000,category:'Entertainment',date:new Date('2024-02-20'),description:'Movie'},
{transactionId:'txn-015',cardId:'card-002',amount:1800,category:'Utilities',date:new Date('2024-02-22'),description:'Internet'},
{transactionId:'txn-016',cardId:'card-001',amount:3500,category:'Healthcare',date:new Date('2024-03-01'),description:'Pharmacy'},
{transactionId:'txn-017',cardId:'card-003',amount:2800,category:'Education',date:new Date('2024-03-05'),description:'Books'},
{transactionId:'txn-018',cardId:'card-002',amount:1200,category:'Miscellaneous',date:new Date('2024-03-08'),description:'Gifts'},
{transactionId:'txn-019',cardId:'card-001',amount:1600,category:'Food & Dining',date:new Date('2024-03-10'),description:'Cafe'},
{transactionId:'txn-020',cardId:'card-003',amount:5500,category:'Shopping',date:new Date('2024-03-12'),description:'Furniture'}
];
deferred.resolve(mockTransactions);
return deferred.promise;
};
}]);
})();