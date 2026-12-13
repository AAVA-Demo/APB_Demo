(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['$q','TransactionDataFactory','CategoryClassificationService'];
function AnalyticsService($q,TransactionDataFactory,CategoryClassificationService){
var service={getSpendingAnalytics:getSpendingAnalytics};
var cache=null;
return service;
function getSpendingAnalytics(dateRange){
var deferred=$q.defer();
TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions){
var categorized=CategoryClassificationService.classifyTransactions(transactions);
var categorySpending=aggregateByCategory(categorized);
var monthlyTrends=aggregateByMonth(categorized);
var analyticsData={
categorySpending:categorySpending,
monthlyTrends:monthlyTrends
};
cache=analyticsData;
deferred.resolve(analyticsData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
function aggregateByCategory(transactions){
var categoryMap={};
for(var i=0;i<transactions.length;i++){
var txn=transactions[i];
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
}
var total=0;
var categories=[];
for(var cat in categoryMap){
total+=categoryMap[cat].totalAmount;
categories.push(categoryMap[cat]);
}
for(var j=0;j<categories.length;j++){
categories[j].percentage=total>0?(categories[j].totalAmount/total)*100:0;
}
return categories;
}
function aggregateByMonth(transactions){
var monthMap={};
for(var i=0;i<transactions.length;i++){
var txn=transactions[i];
var month=txn.date.slice(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0,categoryBreakdown:[]};
}
monthMap[month].totalSpend+=txn.amount;
}
var months=[];
for(var m in monthMap){
months.push(monthMap[m]);
}
months.sort(function(a,b){return a.month.localeCompare(b.month);});
return months;
}
}
})();