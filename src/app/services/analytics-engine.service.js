(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngine',['CategoryFactory',function(CategoryFactory){
var self=this;
self.getSpendingInsights=function(transactions){
var categoryMap={};
var monthlyMap={};
transactions.forEach(function(t){
var cat=t.category||CategoryFactory.categorize(t);
if(!categoryMap[cat])categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0};
categoryMap[cat].totalSpend+=t.amount;
categoryMap[cat].transactionCount++;
var month=new Date(t.date).toISOString().substring(0,7);
if(!monthlyMap[month])monthlyMap[month]={month:month,totalSpend:0};
monthlyMap[month].totalSpend+=t.amount;
});
var categoryBreakdown=Object.values(categoryMap);
var monthlyTrends=Object.values(monthlyMap).sort(function(a,b){return a.month.localeCompare(b.month);});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
return{categoryBreakdown:categoryBreakdown,monthlyTrends:monthlyTrends,totalSpend:totalSpend};
};
self.computeTrends=function(transactions){
return self.getSpendingInsights(transactions);
};
}]);
})();