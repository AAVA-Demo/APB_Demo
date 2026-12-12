(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q',function($http,$q){
var self=this;
self.getTransactions=function(dateRange){
var deferred=$q.defer();
var mockTransactions=[
{transactionId:'t1',cardId:'1',amount:500,category:'Food & Dining',transactionDate:new Date('2024-01-15'),merchantName:'Restaurant A',description:'Dinner'},
{transactionId:'t2',cardId:'1',amount:2000,category:'Fuel',transactionDate:new Date('2024-01-18'),merchantName:'Gas Station',description:'Fuel'},
{transactionId:'t3',cardId:'2',amount:3000,category:'Shopping',transactionDate:new Date('2024-01-20'),merchantName:'Mall',description:'Clothes'},
{transactionId:'t4',cardId:'1',amount:1500,category:'Travel',transactionDate:new Date('2024-01-22'),merchantName:'Airline',description:'Flight'},
{transactionId:'t5',cardId:'3',amount:800,category:'Entertainment',transactionDate:new Date('2024-01-25'),merchantName:'Cinema',description:'Movie'},
{transactionId:'t6',cardId:'2',amount:1200,category:'Utilities',transactionDate:new Date('2024-01-28'),merchantName:'Electric Co',description:'Bill'},
{transactionId:'t7',cardId:'1',amount:600,category:'Healthcare',transactionDate:new Date('2024-02-01'),merchantName:'Pharmacy',description:'Medicine'},
{transactionId:'t8',cardId:'3',amount:2500,category:'Education',transactionDate:new Date('2024-02-05'),merchantName:'University',description:'Fees'},
{transactionId:'t9',cardId:'2',amount:400,category:'Miscellaneous',transactionDate:new Date('2024-02-08'),merchantName:'Store',description:'Misc'},
{transactionId:'t10',cardId:'1',amount:700,category:'Food & Dining',transactionDate:new Date('2024-02-10'),merchantName:'Cafe',description:'Coffee'}
];
setTimeout(function(){
deferred.resolve(mockTransactions);
},200);
return deferred.promise;
};
}]);
})();