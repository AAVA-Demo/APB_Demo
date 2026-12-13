(function(){
'use strict';
angular.module('creditCardApp.analytics').service('trendAnalysisService',['$q','transactionDataService','categorizationService',function($q,transactionDataService,categorizationService){
var self=this;self.getSpendingAnalytics=function(){
var deferred=$q.defer();transactionDataService.fetchTransactions().then(function(transactions){
var categorized=categorizationService.categorizeTransactions(transactions);var categoryTotals={};var monthlyTotals={};var totalSpend=0;categorized.forEach(function(txn){
var cat=txn.category;var amount=txn.amount||0;totalSpend+=amount;if(!categoryTotals[cat]){
categoryTotals[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0};}
categoryTotals[cat].totalSpend+=amount;categoryTotals[cat].transactionCount++;var date=new Date(txn.transactionDate);var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);if(!monthlyTotals[monthKey]){
monthlyTotals[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthlyTotals[monthKey].totalSpend+=amount;if(!monthlyTotals[monthKey].categoryBreakdown[cat]){
monthlyTotals[monthKey].categoryBreakdown[cat]=0;}
monthlyTotals[monthKey].categoryBreakdown[cat]+=amount;});var categoryData=Object.keys(categoryTotals).map(function(key){
var cat=categoryTotals[key];cat.percentage=totalSpend>0?(cat.totalSpend/totalSpend)*100:0;return cat;});var trendData=Object.keys(monthlyTotals).map(function(key){
return monthlyTotals[key];}).sort(function(a,b){
return a.month.localeCompare(b.month);});deferred.resolve({categoryData:categoryData,trendData:trendData});},function(error){
deferred.reject(error);});return deferred.promise;};}]);
})();