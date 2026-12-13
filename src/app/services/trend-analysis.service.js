(function(){
'use strict';
angular.module('creditCardApp').service('TrendAnalysisService',['CategoryFactory',function(CategoryFactory){
var self=this;
self.computeTrends=function(transactions){
var monthlyMap={};
var categoryMap={};
transactions.forEach(function(t){
var month=new Date(t.date).toISOString().substring(0,7);
if(!monthlyMap[month])monthlyMap[month]={month:month,totalSpend:0,transactionCount:0};
monthlyMap[month].totalSpend+=t.amount;
monthlyMap[month].transactionCount++;
var cat=t.category||CategoryFactory.categorize(t);
if(!categoryMap[cat])categoryMap[cat]={category:cat,totalSpend:0,percentage:0};
categoryMap[cat].totalSpend+=t.amount;
});
var monthlyTrends=Object.values(monthlyMap).sort(function(a,b){return a.month.localeCompare(b.month);});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryBreakdown=Object.values(categoryMap).map(function(c){
c.percentage=(c.totalSpend/totalSpend)*100;
return c;
});
return{monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown,totalSpend:totalSpend};
};
}]);
})();