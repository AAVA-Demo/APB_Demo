(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsProcessingService',['TransactionService','CategoryService',function(TransactionService,CategoryService){
var service=this;
service.computeAnalytics=function(transactions,categories){
var categoryMap=new Map();
categories.forEach(function(cat){
categoryMap.set(cat.name,{category:cat.name,totalSpend:0,transactionCount:0,percentageOfTotal:0,color:cat.color,icon:cat.icon});
});
var totalSpend=0;
transactions.forEach(function(t){
if(categoryMap.has(t.category)){
var catData=categoryMap.get(t.category);
catData.totalSpend+=t.amount;
catData.transactionCount++;
totalSpend+=t.amount;
}
});
var categorySpending=[];
categoryMap.forEach(function(value){
value.percentageOfTotal=totalSpend>0?(value.totalSpend/totalSpend*100):0;
categorySpending.push(value);
});
var monthlyTrendsMap=new Map();
transactions.forEach(function(t){
var date=new Date(t.transactionDate);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthlyTrendsMap.has(monthKey)){
monthlyTrendsMap.set(monthKey,{month:monthKey,totalSpend:0,categoryBreakdown:{}});
}
var monthData=monthlyTrendsMap.get(monthKey);
monthData.totalSpend+=t.amount;
if(!monthData.categoryBreakdown[t.category]){
monthData.categoryBreakdown[t.category]=0;
}
monthData.categoryBreakdown[t.category]+=t.amount;
});
var monthlyTrends=[];
monthlyTrendsMap.forEach(function(value){
monthlyTrends.push(value);
});
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
return{
userId:'user123',
transactions:transactions,
categorySpending:categorySpending,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend
};
};
}]);
})();