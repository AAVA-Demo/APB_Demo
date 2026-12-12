(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsApiFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
var mockCategories=[{category:'Food & Dining',totalAmount:1250.45,transactionCount:42,percentage:0},{category:'Fuel',totalAmount:680.30,transactionCount:18,percentage:0},{category:'Shopping',totalAmount:1850.75,transactionCount:28,percentage:0},{category:'Travel',totalAmount:1122.00,transactionCount:12,percentage:0},{category:'Entertainment',totalAmount:520.22,transactionCount:15,percentage:0},{category:'Utilities',totalAmount:450.00,transactionCount:8,percentage:0},{category:'Healthcare',totalAmount:320.00,transactionCount:5,percentage:0},{category:'Education',totalAmount:0,transactionCount:0,percentage:0},{category:'Miscellaneous',totalAmount:329.95,transactionCount:9,percentage:0}];
var mockTrends=[{month:'2024-01',totalSpend:3890.50,categoryBreakdown:[]},{month:'2024-02',totalSpend:4120.30,categoryBreakdown:[]},{month:'2024-03',totalSpend:3750.80,categoryBreakdown:[]},{month:'2024-04',totalSpend:4350.20,categoryBreakdown:[]},{month:'2024-05',totalSpend:4680.90,categoryBreakdown:[]},{month:'2024-06',totalSpend:5120.40,categoryBreakdown:[]},{month:'2024-07',totalSpend:4890.60,categoryBreakdown:[]},{month:'2024-08',totalSpend:4523.67,categoryBreakdown:[]},{month:'2024-09',totalSpend:4200.00,categoryBreakdown:[]},{month:'2024-10',totalSpend:4750.30,categoryBreakdown:[]},{month:'2024-11',totalSpend:5200.80,categoryBreakdown:[]},{month:'2024-12',totalSpend:4523.67,categoryBreakdown:[]}];
var mockTransactions=[{transactionId:'txn001',cardId:'card001',amount:45.50,category:'Food & Dining',merchant:'Starbucks',transactionDate:new Date('2024-12-01'),description:'Coffee',transactionType:'debit'},{transactionId:'txn002',cardId:'card001',amount:120.00,category:'Fuel',merchant:'Shell Gas',transactionDate:new Date('2024-12-02'),description:'Fuel',transactionType:'debit'}];
factory.fetchCategorySpending=function(userId){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockCategories);
},400);
return deferred.promise;
};
factory.fetchMonthlyTrends=function(userId,months){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve(mockTrends);
},450);
return deferred.promise;
};
factory.fetchTransactionsByCategory=function(userId,category){
var deferred=$q.defer();
setTimeout(function(){
var filtered=mockTransactions.filter(function(t){return t.category===category;});
deferred.resolve(filtered);
},350);
return deferred.promise;
};
return factory;
}]);
})();