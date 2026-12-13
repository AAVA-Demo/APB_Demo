(function(){
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionAPIFactory','CategorizationService','$q'];
function AnalyticsService(TransactionAPIFactory,CategorizationService,$q){
var vm=this;
vm.getSpendingAnalytics=getSpendingAnalytics;
function getSpendingAnalytics(){
var deferred=$q.defer();
TransactionAPIFactory.getTransactions().then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var monthlyTrends=aggregateByMonth(categorized);
var categoryBreakdown=aggregateByCategory(categorized);
deferred.resolve({monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown});
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.toLocaleString('default',{month:'short',year:'numeric'});
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var trends=[];
for(var month in monthMap){
trends.push({month:month,totalSpend:monthMap[month]});
}
return trends;
}
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};
}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var breakdown=[];
for(var cat in categoryMap){
breakdown.push(categoryMap[cat]);
}
return breakdown;
}
}
})();