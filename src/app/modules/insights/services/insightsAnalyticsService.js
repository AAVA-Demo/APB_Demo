(function(){
'use strict';
angular.module('spendingInsightsModule').service('insightsAnalyticsService',['transactionDataFactory','CATEGORIES','$q',function(transactionDataFactory,CATEGORIES,$q){
var self=this;
self.generateInsights=function(){
return transactionDataFactory.getAllTransactions().then(function(transactions){
var categoryMap={};
CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,percentage:0,transactionCount:0};});
var totalSpend=0;
var monthMap={};
transactions.forEach(function(trans){
var cat=trans.category||'Miscellaneous';
var amt=trans.amount||0;
totalSpend+=amt;
if(categoryMap[cat]){
categoryMap[cat].totalSpend+=amt;
categoryMap[cat].transactionCount++;}else{
if(!categoryMap['Miscellaneous']){
categoryMap['Miscellaneous']={category:'Miscellaneous',totalSpend:0,percentage:0,transactionCount:0};}
categoryMap['Miscellaneous'].totalSpend+=amt;
categoryMap['Miscellaneous'].transactionCount++;}
var monthKey=trans.date?new Date(trans.date).toISOString().substring(0,7):'Unknown';
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};}
monthMap[monthKey].totalSpend+=amt;});
var categoryInsights=Object.values(categoryMap).map(function(c){
c.percentage=totalSpend>0?(c.totalSpend/totalSpend*100):0;
return c;});
var monthlyTrends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);});
return{categoryInsights:categoryInsights,monthlyTrends:monthlyTrends,totalSpend:totalSpend};}).catch(function(error){
return $q.reject(error);});};
}]);
})();