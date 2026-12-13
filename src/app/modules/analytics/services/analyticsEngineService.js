(function(){
'use strict';
angular.module('analyticsModule').service('analyticsEngineService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
var self=this;
self.getAnalyticsData=function(months){
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-months);
return transactionDataFactory.getTransactions(startDate.toISOString(),endDate.toISOString()).then(function(transactions){
var categoryMap=new Map();
var monthMap=new Map();
var totalSpend=0;
transactions.forEach(function(trans){
var cat=trans.category||'Miscellaneous';
var amt=trans.amount||0;
totalSpend+=amt;
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});}
var catData=categoryMap.get(cat);
catData.totalAmount+=amt;
catData.transactionCount++;
var monthKey=trans.transactionDate?trans.transactionDate.substring(0,7):'Unknown';
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:[]});}
monthMap.get(monthKey).totalSpend+=amt;});
var categorySpends=Array.from(categoryMap.values()).map(function(c){
c.percentage=totalSpend>0?(c.totalAmount/totalSpend*100):0;
return c;});
var monthlyTrends=Array.from(monthMap.values()).sort(function(a,b){
return a.month.localeCompare(b.month);});
return{categorySpends:categorySpends,monthlyTrends:monthlyTrends,totalSpend:totalSpend,periodStart:startDate,periodEnd:endDate};}).catch(function(error){
return $q.reject(error);});};
}]);
})();