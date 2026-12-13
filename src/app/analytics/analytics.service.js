(function(){
'use strict';
angular.module('analytics').factory('AnalyticsService',['$q','TransactionDataService',function($q,TransactionDataService){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function getCategorySpending(){
var deferred=$q.defer();
TransactionDataService.fetchTransactions().then(function(transactions){
var categoryMap={};
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentageOfTotal:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
var result=[];
for(var cat in categoryMap){
if(categoryMap.hasOwnProperty(cat)){
categoryMap[cat].percentageOfTotal=totalSpend>0?((categoryMap[cat].totalSpend/totalSpend)*100).toFixed(2):0;
result.push(categoryMap[cat]);
}
}
deferred.resolve(result);
});
return deferred.promise;
}
function getMonthlyTrends(){
var deferred=$q.defer();
TransactionDataService.fetchTransactions().then(function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var monthKey=txn.transactionDate.toLocaleString('default',{month:'short',year:'numeric'});
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
for(var month in monthMap){
if(monthMap.hasOwnProperty(month)){
result.push(monthMap[month]);
}
}
result.sort(function(a,b){
return new Date(a.month)-new Date(b.month);
});
deferred.resolve(result);
});
return deferred.promise;
}
return{getCategorySpending:getCategorySpending,getMonthlyTrends:getMonthlyTrends};
}]);
})();