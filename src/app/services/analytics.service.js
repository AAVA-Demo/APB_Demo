(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['CategorizationEngineFactory',function(CategorizationEngineFactory){
var self=this;
self.aggregateInsights=function(transactions){
var categoryMap={};
var monthlyMap={};
transactions.forEach(function(t){
var cat=CategorizationEngineFactory.categorize(t);
if(!categoryMap[cat]){categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0};}
categoryMap[cat].totalSpend+=t.amount;
categoryMap[cat].transactionCount++;
var month=t.date.getFullYear()+'-'+(t.date.getMonth()+1<10?'0':'')+(t.date.getMonth()+1);
if(!monthlyMap[month]){monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:{}};}
monthlyMap[month].totalSpend+=t.amount;
if(!monthlyMap[month].categoryBreakdown[cat]){monthlyMap[month].categoryBreakdown[cat]={category:cat,totalSpend:0,transactionCount:0};}
monthlyMap[month].categoryBreakdown[cat].totalSpend+=t.amount;
monthlyMap[month].categoryBreakdown[cat].transactionCount++;
});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryInsights=Object.keys(categoryMap).map(function(k){
var ci=categoryMap[k];
ci.percentageOfTotal=totalSpend>0?(ci.totalSpend/totalSpend*100).toFixed(2):0;
return ci;
});
var monthlyTrends=Object.keys(monthlyMap).map(function(k){
var mt=monthlyMap[k];
mt.categoryBreakdown=Object.keys(mt.categoryBreakdown).map(function(ck){return mt.categoryBreakdown[ck];});
return mt;
}).sort(function(a,b){return a.month.localeCompare(b.month);});
return{categoryInsights:categoryInsights,monthlyTrends:monthlyTrends};
};
}]);
})();