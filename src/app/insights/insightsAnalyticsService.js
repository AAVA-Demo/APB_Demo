(function(){
'use strict';
angular.module('creditCardApp').service('insightsAnalyticsService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
var self=this;
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.generateInsights=function(){
return transactionDataFactory.getAllTransactions().then(function(transactions){
var categoryMap={};
var monthlyMap={};
var totalSpend=0;
CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalSpend:0,percentage:0,transactionCount:0};
});
transactions.forEach(function(t){
totalSpend+=t.amount;
if(categoryMap[t.category]){
categoryMap[t.category].totalSpend+=t.amount;
categoryMap[t.category].transactionCount++;
}
var monthKey=t.transactionDate.toISOString().slice(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0};
}
monthlyMap[monthKey].totalSpend+=t.amount;
});
var categoryInsights=Object.values(categoryMap);
categoryInsights.forEach(function(c){
c.percentage=(c.totalSpend/totalSpend*100).toFixed(2);
});
var monthlyTrends=Object.values(monthlyMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{
categoryInsights:categoryInsights,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend
};
});
};
}]);
})();