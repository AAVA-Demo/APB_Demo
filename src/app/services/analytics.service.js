(function(){
'use strict';
angular.module('creditCardApp').factory('AnalyticsService',['TransactionAPIService','CategoryService','$q',function(TransactionAPIService,CategoryService,$q){
var service={};
service.getSpendingAnalytics=function(dateRange){
return TransactionAPIService.getTransactions(dateRange).then(function(transactions){
var categorized=CategoryService.classifyTransactions(transactions);
var monthlyMap={};
var categoryMap={};
var total=0;
categorized.forEach(function(t){
var month=new Date(t.transactionDate).toISOString().substring(0,7);
if(!monthlyMap[month])monthlyMap[month]=0;
monthlyMap[month]+=t.amount;
if(!categoryMap[t.category])categoryMap[t.category]=0;
categoryMap[t.category]+=t.amount;
total+=t.amount;
});
var monthlyTrends=Object.keys(monthlyMap).sort().map(function(m){
return{month:m,totalAmount:monthlyMap[m]};
});
var categoryBreakdown=Object.keys(categoryMap).map(function(c){
return{categoryName:c,totalAmount:categoryMap[c],percentage:total>0?(categoryMap[c]/total*100):0};
});
return{monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown};
});
};
service.getAnalytics=function(){
return TransactionAPIService.getAllTransactions().then(function(transactions){
var categorized=CategoryService.classifyTransactions(transactions);
var monthlyMap={};
var categoryMap={};
var total=0;
categorized.forEach(function(t){
var month=new Date(t.date||t.transactionDate).toISOString().substring(0,7);
if(!monthlyMap[month])monthlyMap[month]={totalAmount:0,transactionCount:0};
monthlyMap[month].totalAmount+=t.amount;
monthlyMap[month].transactionCount++;
if(!categoryMap[t.category])categoryMap[t.category]={totalAmount:0,transactionCount:0};
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
total+=t.amount;
});
var trendData=Object.keys(monthlyMap).sort().map(function(m){
return{month:m,totalAmount:monthlyMap[m].totalAmount,transactionCount:monthlyMap[m].transactionCount};
});
var categoryData=Object.keys(categoryMap).map(function(c){
return{categoryName:c,totalAmount:categoryMap[c].totalAmount,transactionCount:categoryMap[c].transactionCount,percentage:total>0?(categoryMap[c].totalAmount/total*100):0};
});
return{trendData:trendData,categoryData:categoryData};
});
};
return service;
}]);
})();