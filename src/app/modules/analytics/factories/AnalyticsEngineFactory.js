(function(){
'use strict';
angular.module('spendingAnalytics').factory('AnalyticsEngineFactory',AnalyticsEngineFactory);
function AnalyticsEngineFactory(){
return{
aggregateByCategory:function(transactions){
var categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
var total=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categorySpending=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=total>0?((cat.totalAmount/total)*100).toFixed(2):0;
return cat;
});
return categorySpending;
},
calculateMonthlyTrends:function(transactions){
var monthMap={};
transactions.forEach(function(t){
var monthKey=t.transactionDate.getFullYear()+'-'+String(t.transactionDate.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){
monthMap[monthKey].categoryBreakdown[t.category]={category:t.category,totalAmount:0,transactionCount:0,percentage:0};
}
monthMap[monthKey].categoryBreakdown[t.category].totalAmount+=t.amount;
monthMap[monthKey].categoryBreakdown[t.category].transactionCount++;
});
var trends=Object.keys(monthMap).map(function(key){
var month=monthMap[key];
month.categoryBreakdown=Object.keys(month.categoryBreakdown).map(function(catKey){
var cat=month.categoryBreakdown[catKey];
cat.percentage=month.totalSpend>0?((cat.totalAmount/month.totalSpend)*100).toFixed(2):0;
return cat;
});
return month;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
return trends;
}
};
}
})();