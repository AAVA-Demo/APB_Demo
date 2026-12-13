(function(){
'use strict';
angular.module('creditCardApp').service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('transactionCache');
var mockTransactions=[{transactionId:'txn001',cardId:'card001',userId:'user123',amount:45.50,category:'Food & Dining',transactionDate:'2024-01-15T12:30:00Z',merchantName:'Starbucks',description:'Coffee'},{transactionId:'txn002',cardId:'card001',userId:'user123',amount:120.00,category:'Fuel',transactionDate:'2024-01-14T08:15:00Z',merchantName:'Shell',description:'Gas'},{transactionId:'txn003',cardId:'card002',userId:'user123',amount:250.00,category:'Shopping',transactionDate:'2024-01-13T16:45:00Z',merchantName:'Amazon',description:'Electronics'},{transactionId:'txn004',cardId:'card001',userId:'user123',amount:85.75,category:'Entertainment',transactionDate:'2024-01-12T19:00:00Z',merchantName:'AMC Theaters',description:'Movie tickets'},{transactionId:'txn005',cardId:'card003',userId:'user123',amount:500.00,category:'Travel',transactionDate:'2024-01-10T06:30:00Z',merchantName:'Delta Airlines',description:'Flight booking'},{transactionId:'txn006',cardId:'card002',userId:'user123',amount:65.00,category:'Utilities',transactionDate:'2024-01-09T10:00:00Z',merchantName:'Electric Company',description:'Bill payment'},{transactionId:'txn007',cardId:'card003',userId:'user123',amount:150.00,category:'Healthcare',transactionDate:'2024-01-08T14:30:00Z',merchantName:'CVS Pharmacy',description:'Prescription'},{transactionId:'txn008',cardId:'card001',userId:'user123',amount:200.00,category:'Education',transactionDate:'2024-01-07T11:00:00Z',merchantName:'Coursera',description:'Online course'},{transactionId:'txn009',cardId:'card002',userId:'user123',amount:35.50,category:'Miscellaneous',transactionDate:'2024-01-06T15:20:00Z',merchantName:'Post Office',description:'Stamps'},{transactionId:'txn010',cardId:'card001',userId:'user123',amount:75.00,category:'Food & Dining',transactionDate:'2024-01-05T18:45:00Z',merchantName:'Olive Garden',description:'Dinner'},{transactionId:'txn011',cardId:'card003',userId:'user123',amount:90.00,category:'Fuel',transactionDate:'2024-01-04T07:30:00Z',merchantName:'BP',description:'Gas'},{transactionId:'txn012',cardId:'card002',userId:'user123',amount:180.00,category:'Shopping',transactionDate:'2024-01-03T13:15:00Z',merchantName:'Target',description:'Household items'},{transactionId:'txn013',cardId:'card001',userId:'user123',amount:55.25,category:'Entertainment',transactionDate:'2023-12-28T20:00:00Z',merchantName:'Netflix',description:'Subscription'},{transactionId:'txn014',cardId:'card002',userId:'user123',amount:300.00,category:'Travel',transactionDate:'2023-12-20T09:00:00Z',merchantName:'Marriott',description:'Hotel stay'},{transactionId:'txn015',cardId:'card003',userId:'user123',amount:110.00,category:'Utilities',transactionDate:'2023-12-15T10:30:00Z',merchantName:'Water Company',description:'Bill payment'}];
self.getTransactions=function(userId,startDate,endDate){
var cacheKey=userId+startDate+endDate;
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
var filtered=mockTransactions;
if(startDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)>=new Date(startDate);});
}
if(endDate){
filtered=filtered.filter(function(t){return new Date(t.transactionDate)<=new Date(endDate);});
}
cache.put(cacheKey,filtered);
return $q.resolve(filtered);
};
}]);
TransactionDataService.$inject=['$http','$q','$cacheFactory'];
})();