(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionApiFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var mockTransactions=[{transactionId:'t1',cardId:'1',amount:500,category:'Food & Dining',merchantName:'Restaurant ABC',transactionDate:new Date('2024-01-15'),description:'Dinner'},{transactionId:'t2',cardId:'1',amount:1500,category:'Shopping',merchantName:'Store XYZ',transactionDate:new Date('2024-01-20'),description:'Clothing'},{transactionId:'t3',cardId:'2',amount:800,category:'Fuel',merchantName:'Gas Station',transactionDate:new Date('2024-01-22'),description:'Fuel'}];
var mockCategoryAggregates=[{category:'Food & Dining',totalAmount:500,transactionCount:1,percentage:10},{category:'Shopping',totalAmount:1500,transactionCount:1,percentage:30},{category:'Fuel',totalAmount:800,transactionCount:1,percentage:16},{category:'Travel',totalAmount:0,transactionCount:0,percentage:0},{category:'Entertainment',totalAmount:0,transactionCount:0,percentage:0},{category:'Utilities',totalAmount:0,transactionCount:0,percentage:0},{category:'Healthcare',totalAmount:0,transactionCount:0,percentage:0},{category:'Education',totalAmount:0,transactionCount:0,percentage:0},{category:'Miscellaneous',totalAmount:2200,transactionCount:0,percentage:44}];
var mockMonthlyTrends=[{month:'2023-08',totalSpend:4500},{month:'2023-09',totalSpend:5200},{month:'2023-10',totalSpend:4800},{month:'2023-11',totalSpend:6000},{month:'2023-12',totalSpend:7500},{month:'2024-01',totalSpend:5000}];
return{
getMonthlyTransactions:function(){
return $q.resolve(mockTransactions);
},
getCategoryAggregates:function(){
return $q.resolve(mockCategoryAggregates);
},
getMonthlyTrends:function(){
return $q.resolve(mockMonthlyTrends);
},
getTransactions:function(){
return $q.resolve(mockTransactions);
}
};
}]);
})();