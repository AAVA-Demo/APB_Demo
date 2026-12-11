(function(){
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsEngineService',AnalyticsEngineService);
function AnalyticsEngineService(){
var service={
categorizeAndAggregate:categorizeAndAggregate
};
return service;
function categorizeAndAggregate(transactions,dateRange){
var categorySpending=calculateCategorySpending(transactions);
var monthlyTrends=calculateMonthlyTrends(transactions);
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var topCategory=categorySpending.reduce(function(max,c){return c.totalAmount>max.totalAmount?c:max;},categorySpending[0]||{});
var savingsOpportunity=identifySavingsOpportunity(categorySpending);
return{
dateRange:dateRange,
totalSpend:totalSpend,
categorySpending:categorySpending,
monthlyTrends:monthlyTrends,
topCategory:topCategory.category,
savingsOpportunity:savingsOpportunity
};
}
function calculateCategorySpending(transactions){
var categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
var totalAmount=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryArray=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentageOfTotal=totalAmount>0?((cat.totalAmount/totalAmount)*100).toFixed(2):0;
cat.trend='stable';
return cat;
});
return categoryArray;
}
function calculateMonthlyTrends(transactions){
var monthMap={};
transactions.forEach(function(t){
var monthKey=formatMonth(t.transactionDate);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){
monthMap[monthKey].categoryBreakdown[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
monthMap[monthKey].categoryBreakdown[t.category].totalAmount+=t.amount;
monthMap[monthKey].categoryBreakdown[t.category].transactionCount++;
});
var monthArray=Object.keys(monthMap).map(function(key){
var month=monthMap[key];
month.categoryBreakdown=Object.keys(month.categoryBreakdown).map(function(catKey){
return month.categoryBreakdown[catKey];
});
month.changeFromPreviousMonth=0;
return month;
}).sort(function(a,b){return new Date(a.month)-new Date(b.month);});
for(var i=1;i<monthArray.length;i++){
var current=monthArray[i].totalSpend;
var previous=monthArray[i-1].totalSpend;
monthArray[i].changeFromPreviousMonth=previous>0?((current-previous)/previous*100).toFixed(2):0;
}
return monthArray;
}
function formatMonth(dateStr){
var date=new Date(dateStr);
var year=date.getFullYear();
var month=(date.getMonth()+1).toString().padStart(2,'0');
return year+'-'+month;
}
function identifySavingsOpportunity(categorySpending){
var sorted=categorySpending.slice().sort(function(a,b){return b.totalAmount-a.totalAmount;});
return sorted.length>0?sorted[0].category:'N/A';
}
}
})();