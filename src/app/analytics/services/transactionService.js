(function(){
'use strict';
angular.module('creditCardApp').factory('transactionService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
const cache=$cacheFactory('transactionCache');
const API_BASE='/api/transactions';
const mockTransactions=[
{transactionId:'t1',cardId:'c1',amount:1200,category:'Food & Dining',merchant:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner'},
{transactionId:'t2',cardId:'c1',amount:800,category:'Fuel',merchant:'Gas Station XYZ',transactionDate:new Date('2024-01-20'),description:'Fuel'},
{transactionId:'t3',cardId:'c2',amount:3500,category:'Shopping',merchant:'Mall Store',transactionDate:new Date('2024-02-10'),description:'Clothing'},
{transactionId:'t4',cardId:'c3',amount:15000,category:'Travel',merchant:'Airline',transactionDate:new Date('2024-02-25'),description:'Flight tickets'},
{transactionId:'t5',cardId:'c1',amount:500,category:'Entertainment',merchant:'Cinema',transactionDate:new Date('2024-03-05'),description:'Movie tickets'},
{transactionId:'t6',cardId:'c2',amount:2000,category:'Utilities',merchant:'Electric Company',transactionDate:new Date('2024-03-15'),description:'Electricity bill'},
{transactionId:'t7',cardId:'c3',amount:3000,category:'Healthcare',merchant:'Hospital',transactionDate:new Date('2024-04-10'),description:'Medical checkup'},
{transactionId:'t8',cardId:'c1',amount:5000,category:'Education',merchant:'Online Course',transactionDate:new Date('2024-04-20'),description:'Course fee'},
{transactionId:'t9',cardId:'c2',amount:1500,category:'Miscellaneous',merchant:'Various',transactionDate:new Date('2024-05-05'),description:'Misc expenses'},
{transactionId:'t10',cardId:'c1',amount:2200,category:'Food & Dining',merchant:'Restaurant DEF',transactionDate:new Date('2024-05-15'),description:'Lunch'},
{transactionId:'t11',cardId:'c3',amount:900,category:'Fuel',merchant:'Gas Station ABC',transactionDate:new Date('2024-06-01'),description:'Fuel'},
{transactionId:'t12',cardId:'c2',amount:4000,category:'Shopping',merchant:'Online Store',transactionDate:new Date('2024-06-10'),description:'Electronics'},
{transactionId:'t13',cardId:'c1',amount:8000,category:'Travel',merchant:'Hotel',transactionDate:new Date('2024-07-05'),description:'Hotel booking'},
{transactionId:'t14',cardId:'c3',amount:600,category:'Entertainment',merchant:'Concert',transactionDate:new Date('2024-07-20'),description:'Concert tickets'},
{transactionId:'t15',cardId:'c2',amount:1800,category:'Utilities',merchant:'Water Company',transactionDate:new Date('2024-08-01'),description:'Water bill'},
{transactionId:'t16',cardId:'c1',amount:2500,category:'Healthcare',merchant:'Pharmacy',transactionDate:new Date('2024-08-15'),description:'Medicines'},
{transactionId:'t17',cardId:'c3',amount:7000,category:'Education',merchant:'University',transactionDate:new Date('2024-09-01'),description:'Tuition fee'},
{transactionId:'t18',cardId:'c2',amount:1200,category:'Miscellaneous',merchant:'Various',transactionDate:new Date('2024-09-20'),description:'Misc'},
{transactionId:'t19',cardId:'c1',amount:1800,category:'Food & Dining',merchant:'Cafe',transactionDate:new Date('2024-10-05'),description:'Coffee'},
{transactionId:'t20',cardId:'c3',amount:1000,category:'Fuel',merchant:'Gas Station DEF',transactionDate:new Date('2024-10-15'),description:'Fuel'},
{transactionId:'t21',cardId:'c2',amount:5500,category:'Shopping',merchant:'Department Store',transactionDate:new Date('2024-11-01'),description:'Home goods'},
{transactionId:'t22',cardId:'c1',amount:12000,category:'Travel',merchant:'Travel Agency',transactionDate:new Date('2024-11-20'),description:'Vacation package'},
{transactionId:'t23',cardId:'c3',amount:700,category:'Entertainment',merchant:'Theater',transactionDate:new Date('2024-12-05'),description:'Play tickets'},
{transactionId:'t24',cardId:'c2',amount:2200,category:'Utilities',merchant:'Internet Provider',transactionDate:new Date('2024-12-10'),description:'Internet bill'}
];
return{
getTransactions:function(dateRange){
const deferred=$q.defer();
const cacheKey='transactions_'+dateRange.startDate.getTime()+'_'+dateRange.endDate.getTime();
const cachedData=cache.get(cacheKey);
if(cachedData){
deferred.resolve(cachedData);
}else{
const filtered=mockTransactions.filter(function(txn){
const txnDate=new Date(txn.transactionDate);
return txnDate>=dateRange.startDate&&txnDate<=dateRange.endDate;
});
cache.put(cacheKey,filtered);
deferred.resolve(filtered);
}
return deferred.promise;
}
};
}]);
})();