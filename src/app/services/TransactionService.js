(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var cache=$cacheFactory('transactionCache');
this.getTransactions=function(cardId,dateRange){
var cacheKey=cardId+'_'+JSON.stringify(dateRange);
var cached=cache.get(cacheKey);
if(cached){
return $q.resolve(cached);
}
var deferred=$q.defer();
var mockTransactions=[
{transactionId:'T001',cardId:'C001',amount:1200.50,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:'2024-01-15',description:'Dinner'},
{transactionId:'T002',cardId:'C001',amount:3500.00,category:'Fuel',merchantName:'Gas Station XYZ',transactionDate:'2024-01-20',description:'Fuel'},
{transactionId:'T003',cardId:'C001',amount:8500.00,category:'Shopping',merchantName:'Mall Store',transactionDate:'2024-02-10',description:'Clothing'},
{transactionId:'T004',cardId:'C002',amount:15000.00,category:'Travel',merchantName:'Airline',transactionDate:'2024-02-25',description:'Flight Tickets'},
{transactionId:'T005',cardId:'C002',amount:2500.00,category:'Entertainment',merchantName:'Cinema',transactionDate:'2024-03-05',description:'Movie'},
{transactionId:'T006',cardId:'C003',amount:4500.00,category:'Utilities',merchantName:'Electric Company',transactionDate:'2024-03-15',description:'Bill Payment'},
{transactionId:'T007',cardId:'C003',amount:7000.00,category:'Healthcare',merchantName:'Hospital',transactionDate:'2024-04-10',description:'Medical'},
{transactionId:'T008',cardId:'C001',amount:12000.00,category:'Education',merchantName:'University',transactionDate:'2024-05-01',description:'Tuition'},
{transactionId:'T009',cardId:'C002',amount:3200.00,category:'Miscellaneous',merchantName:'Store',transactionDate:'2024-06-12',description:'Misc'},
{transactionId:'T010',cardId:'C001',amount:2100.00,category:'Food & Dining',merchantName:'Cafe',transactionDate:'2024-07-20',description:'Lunch'},
{transactionId:'T011',cardId:'C003',amount:5500.00,category:'Fuel',merchantName:'Gas Station',transactionDate:'2024-08-15',description:'Fuel'},
{transactionId:'T012',cardId:'C002',amount:9800.00,category:'Shopping',merchantName:'Electronics Store',transactionDate:'2024-09-10',description:'Laptop'}
];
var filtered=mockTransactions;
if(cardId){
filtered=filtered.filter(function(t){return t.cardId===cardId;});
}
setTimeout(function(){
cache.put(cacheKey,filtered);
deferred.resolve(filtered);
},600);
return deferred.promise;
};
}]);
})();