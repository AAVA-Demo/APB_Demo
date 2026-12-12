(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['CategorizationService',function(CategorizationService){
var self=this;
self.processTransactions=function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var categoryMap={};
var monthlyMap={};
angular.forEach(categorized,function(txn){
if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
var monthKey=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[monthKey]){monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthlyMap[monthKey].totalSpend+=txn.amount;
if(!monthlyMap[monthKey].categoryBreakdown[txn.category]){
monthlyMap[monthKey].categoryBreakdown[txn.category]={category:txn.category,totalAmount:0};}
monthlyMap[monthKey].categoryBreakdown[txn.category].totalAmount+=txn.amount;});
var totalSpend=0;
angular.forEach(categoryMap,function(cat){
totalSpend+=cat.totalAmount;});
angular.forEach(categoryMap,function(cat){
cat.percentage=(totalSpend>0?(cat.totalAmount/totalSpend*100).toFixed(2):0);});
var categorySpend=Object.keys(categoryMap).map(function(key){return categoryMap[key];});
var monthlyTrend=Object.keys(monthlyMap).map(function(key){
var month=monthlyMap[key];
month.categories=Object.keys(month.categoryBreakdown).map(function(catKey){
return month.categoryBreakdown[catKey];});
delete month.categoryBreakdown;
return month;});
return{categorySpend:categorySpend,monthlyTrend:monthlyTrend};};
self.calculateInsights=function(categorizedTransactions){
return self.processTransactions(categorizedTransactions);};
}]);
})();