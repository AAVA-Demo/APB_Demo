(function(){
'use strict';
angular.module('app.analytics')
.factory('TransactionDataFactory',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var factory={};
factory.getTransactions=function(userId,startDate,endDate,category){
var mockTransactions=[
{transactionId:'txn001',cardId:'card001',userId:'user123',amount:1200,merchant:'Restaurant ABC',category:'Food & Dining',transactionDate:new Date('2024-01-15'),description:'Dinner',status:'Completed'},
{transactionId:'txn002',cardId:'card001',userId:'user123',amount:3500,merchant:'Gas Station XYZ',category:'Fuel',transactionDate:new Date('2024-01-18'),description:'Fuel',status:'Completed'},
{transactionId:'txn003',cardId:'card002',userId:'user123',amount:8900,merchant:'Mall Store',category:'Shopping',transactionDate:new Date('2024-01-20'),description:'Clothing',status:'Completed'},
{transactionId:'txn004',cardId:'card003',userId:'user123',amount:15000,merchant:'Airline',category:'Travel',transactionDate:new Date('2024-01-22'),description:'Flight tickets',status:'Completed'},
{transactionId:'txn005',cardId:'card001',userId:'user123',amount:2500,merchant:'Cinema',category:'Entertainment',transactionDate:new Date('2024-01-25'),description:'Movie tickets',status:'Completed'},
{transactionId:'txn006',cardId:'card002',userId:'user123',amount:1800,merchant:'Electricity Board',category:'Utilities',transactionDate:new Date('2024-01-28'),description:'Electric bill',status:'Completed'},
{transactionId:'txn007',cardId:'card003',userId:'user123',amount:5000,merchant:'Hospital',category:'Healthcare',transactionDate:new Date('2024-02-01'),description:'Medical checkup',status:'Completed'},
{transactionId:'txn008',cardId:'card001',userId:'user123',amount:12000,merchant:'University',category:'Education',transactionDate:new Date('2024-02-05'),description:'Course fee',status:'Completed'},
{transactionId:'txn009',cardId:'card002',userId:'user123',amount:800,merchant:'Online Store',category:'Miscellaneous',transactionDate:new Date('2024-02-08'),description:'Misc items',status:'Completed'},
{transactionId:'txn010',cardId:'card001',userId:'user123',amount:2200,merchant:'Restaurant DEF',category:'Food & Dining',transactionDate:new Date('2024-02-10'),description:'Lunch',status:'Completed'}
];
var filtered=mockTransactions;
if(category){
filtered=filtered.filter(function(t){return t.category===category;});
}
return $q.resolve(filtered);
};
return factory;
}]);
})();