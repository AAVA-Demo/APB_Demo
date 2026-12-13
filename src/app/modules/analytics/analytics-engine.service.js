(function(){
'use strict';
angular.module('app.analytics').service('AnalyticsEngineService',AnalyticsEngineService);
AnalyticsEngineService.$inject=['TransactionDataFactory','TransactionCategorizationService','$q','SPENDING_CATEGORIES'];
function AnalyticsEngineService(TransactionDataFactory,TransactionCategorizationService,$q,SPENDING_CATEGORIES){
this.generateAnalytics=function(dateRange){
var deferred=$q.defer();
TransactionDataFactory.getTransactions(dateRange).then(function(transactions){
var categorized=TransactionCategorizationService.categorizeTransactions(transactions);
var summary=calculateSummary(categorized,dateRange);
deferred.resolve(summary);},function(error){
deferred.reject(error);});
return deferred.promise;};
function calculateSummary(transactions,dateRange){
var categoryMap={};
angular.forEach(SPENDING_CATEGORIES,function(cat){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0,trend:'stable'};});
var totalSpend=0;
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalSpend+=txn.amount||0;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount||0;}});
var categoryBreakdown=[];
angular.forEach(categoryMap,function(catData){
if(totalSpend>0){
catData.percentage=((catData.totalSpend/totalSpend)*100).toFixed(2);}
categoryBreakdown.push(catData);});
categoryBreakdown.sort(function(a,b){return b.totalSpend-a.totalSpend;});
var topCategory=categoryBreakdown.length>0?categoryBreakdown[0].category:'N/A';
return{dateRange:dateRange,totalSpend:totalSpend,categoryBreakdown:categoryBreakdown,topCategory:topCategory,transactionCount:transactions.length};
}
}
})();