(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q','API_CONFIG','AuthService',function($http,$q,API_CONFIG,AuthService){
var mockMonthlyTrends=[{month:'2024-01',totalSpend:3200,transactionCount:45,averageTransaction:71.11},{month:'2024-02',totalSpend:3450,transactionCount:52,averageTransaction:66.35},{month:'2024-03',totalSpend:3800,transactionCount:58,averageTransaction:65.52},{month:'2024-04',totalSpend:3600,transactionCount:49,averageTransaction:73.47},{month:'2024-05',totalSpend:4100,transactionCount:61,averageTransaction:67.21},{month:'2024-06',totalSpend:3900,transactionCount:55,averageTransaction:70.91},{month:'2024-07',totalSpend:4200,transactionCount:63,averageTransaction:66.67},{month:'2024-08',totalSpend:3950,transactionCount:57,averageTransaction:69.30},{month:'2024-09',totalSpend:4300,transactionCount:65,averageTransaction:66.15},{month:'2024-10',totalSpend:4150,transactionCount:59,averageTransaction:70.34},{month:'2024-11',totalSpend:4400,transactionCount:68,averageTransaction:64.71},{month:'2024-12',totalSpend:4250.75,transactionCount:62,averageTransaction:68.56}];
var mockCategoryBreakdown=[{category:'Food & Dining',totalSpend:1200,percentage:28.2,transactionCount:35},{category:'Fuel',totalSpend:650,percentage:15.3,transactionCount:12},{category:'Shopping',totalSpend:980,percentage:23.1,transactionCount:18},{category:'Travel',totalSpend:420,percentage:9.9,transactionCount:5},{category:'Entertainment',totalSpend:310,percentage:7.3,transactionCount:8},{category:'Utilities',totalSpend:280,percentage:6.6,transactionCount:4},{category:'Healthcare',totalSpend:180,percentage:4.2,transactionCount:3},{category:'Education',totalSpend:120,percentage:2.8,transactionCount:2},{category:'Miscellaneous',totalSpend:110.75,percentage:2.6,transactionCount:5}];
function fetchTransactions(dateRange){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve({data:mockMonthlyTrends});
},500);
return deferred.promise;
}
function fetchCategoryData(dateRange){
var deferred=$q.defer();
setTimeout(function(){
deferred.resolve({data:mockCategoryBreakdown});
},500);
return deferred.promise;
}
return{fetchTransactions:fetchTransactions,fetchCategoryData:fetchCategoryData};
}]);
})();