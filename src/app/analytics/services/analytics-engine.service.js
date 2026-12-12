(function(){
'use strict';
angular.module('transactionAnalytics').service('AnalyticsEngineService',['$q','TransactionDataFactory','CategorizationService',function($q,TransactionDataFactory,CategorizationService){
var self=this;
var cachedTransactions=null;
var cacheTimestamp=null;
var CACHE_TTL=300000;
self.getSpendingInsights=function(){
var deferred=$q.defer();
self.getTransactions().then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var insights=self.aggregateInsights(categorized);
deferred.resolve(insights);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getFilteredInsights=function(categories){
var deferred=$q.defer();
self.getTransactions().then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var filtered=categorized.filter(function(txn){
return categories.indexOf(txn.category)>-1;
});
var insights=self.aggregateInsights(filtered);
deferred.resolve(insights);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getTransactions=function(){
var deferred=$q.defer();
var now=new Date().getTime();
if(cachedTransactions&&cacheTimestamp&&(now-cacheTimestamp)<CACHE_TTL){
deferred.resolve(cachedTransactions);
return deferred.promise;
}
TransactionDataFactory.getTransactions().then(function(transactions){
cachedTransactions=transactions;
cacheTimestamp=now;
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.aggregateInsights=function(transactions){
var categoryMap={};
var monthMap={};
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
var txnDate=new Date(txn.date);
var monthKey=txnDate.getFullYear()+'-'+(txnDate.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,year:txnDate.getFullYear(),totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
var totalSpend=0;
angular.forEach(categoryMap,function(cat){
totalSpend+=cat.totalSpend;
});
var categoryData=[];
angular.forEach(categoryMap,function(cat){
cat.percentage=(totalSpend>0)?(cat.totalSpend/totalSpend)*100:0;
categoryData.push(cat);
});
var monthlyTrends=[];
angular.forEach(monthMap,function(month){
monthlyTrends.push(month);
});
monthlyTrends.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{categoryData:categoryData,monthlyTrends:monthlyTrends};
};
}]);
})();