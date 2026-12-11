(function(){
'use strict';
angular.module('spendingAnalytics')
.service('AnalyticsService',['TransactionService','$q','$cacheFactory',function(TransactionService,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('analyticsCache');
self.getSpendingTrends=function(dateRange,category){
var cacheKey='trends_'+dateRange.from+'_'+dateRange.to+'_'+(category||'all');
var cached=cache.get(cacheKey);
if(cached){
var deferred=$q.defer();
deferred.resolve(cached);
return deferred.promise;
}
return TransactionService.getTransactions(dateRange,category).then(function(transactions){
var trendsMap=new Map();
angular.forEach(transactions,function(txn){
var month=txn.transactionDate.substring(0,7);
if(!trendsMap.has(month)){
trendsMap.set(month,{month:month,totalSpend:0,categoryBreakdown:{}});
}
var trend=trendsMap.get(month);
trend.totalSpend+=txn.amount;
if(!trend.categoryBreakdown[txn.category]){
trend.categoryBreakdown[txn.category]=0;
}
trend.categoryBreakdown[txn.category]+=txn.amount;
});
var trends=Array.from(trendsMap.values()).map(function(trend){
var categoryArray=Object.keys(trend.categoryBreakdown).map(function(cat){
return{category:cat,amount:trend.categoryBreakdown[cat]};
});
return{month:trend.month,totalSpend:trend.totalSpend,categoryBreakdown:categoryArray};
});
trends.sort(function(a,b){return a.month.localeCompare(b.month);});
cache.put(cacheKey,trends);
return trends;
});
};
self.getCategorySpend=function(dateRange){
return TransactionService.getTransactions(dateRange).then(function(transactions){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,amount:0,transactionCount:0};
}
categoryMap[txn.category].amount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var categoryArray=Object.keys(categoryMap).map(function(cat){
var catData=categoryMap[cat];
catData.percentage=(catData.amount/total)*100;
return catData;
});
return categoryArray;
});
};
}]);
})();