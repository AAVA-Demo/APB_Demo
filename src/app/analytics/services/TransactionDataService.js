(function(){
'use strict';
angular.module('app.analytics')
.service('TransactionDataService',['$http','$q','$cacheFactory',function($http,$q,$cacheFactory){
var vm=this;
var cache=$cacheFactory('transactionCache');
vm.fetchTransactions=function(filters){
var cacheKey=JSON.stringify(filters||{});
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
return $http.get('/api/transactions',{params:filters}).then(function(response){
cache.put(cacheKey,response.data);
return response.data;
},function(error){
var mockTransactions=[{transactionId:'txn001',cardId:'card001',amount:45.50,category:'Food & Dining',merchantName:'Starbucks',transactionDate:new Date('2024-12-01'),description:'Coffee',status:'Completed'},{transactionId:'txn002',cardId:'card002',amount:120.00,category:'Fuel',merchantName:'Shell Gas Station',transactionDate:new Date('2024-12-02'),description:'Gasoline',status:'Completed'},{transactionId:'txn003',cardId:'card001',amount:299.99,category:'Shopping',merchantName:'Amazon',transactionDate:new Date('2024-12-03'),description:'Electronics',status:'Completed'},{transactionId:'txn004',cardId:'card003',amount:85.00,category:'Entertainment',merchantName:'AMC Theaters',transactionDate:new Date('2024-12-04'),description:'Movie tickets',status:'Completed'},{transactionId:'txn005',cardId:'card002',amount:450.00,category:'Travel',merchantName:'Delta Airlines',transactionDate:new Date('2024-12-05'),description:'Flight ticket',status:'Completed'},{transactionId:'txn006',cardId:'card004',amount:65.00,category:'Utilities',merchantName:'Electric Company',transactionDate:new Date('2024-12-06'),description:'Electricity bill',status:'Completed'},{transactionId:'txn007',cardId:'card005',amount:150.00,category:'Healthcare',merchantName:'City Hospital',transactionDate:new Date('2024-12-07'),description:'Consultation',status:'Completed'},{transactionId:'txn008',cardId:'card001',amount:200.00,category:'Education',merchantName:'Online Course',transactionDate:new Date('2024-12-08'),description:'Course fee',status:'Completed'},{transactionId:'txn009',cardId:'card003',amount:35.00,category:'Miscellaneous',merchantName:'Gift Shop',transactionDate:new Date('2024-12-09'),description:'Gift',status:'Completed'},{transactionId:'txn010',cardId:'card002',amount:75.00,category:'Food & Dining',merchantName:'Restaurant',transactionDate:new Date('2024-12-10'),description:'Dinner',status:'Completed'},{transactionId:'txn011',cardId:'card004',amount:90.00,category:'Fuel',merchantName:'BP Gas',transactionDate:new Date('2024-12-11'),description:'Gasoline',status:'Completed'},{transactionId:'txn012',cardId:'card005',amount:500.00,category:'Shopping',merchantName:'Best Buy',transactionDate:new Date('2024-12-12'),description:'Laptop accessories',status:'Completed'}];
cache.put(cacheKey,mockTransactions);
return mockTransactions;
});
};
}]);
})();