(function(){
'use strict';
angular.module('app.analytics').factory('AnalyticsFactory',[function(){
var factory={};
factory.calculateTrends=function(transactions){
var monthlyTotals={};
var categoryTotals={};
var totalSpend=0;
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyTotals[month]){
monthlyTotals[month]=0;
}
monthlyTotals[month]+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!categoryTotals[cat]){
categoryTotals[cat]=0;
}
categoryTotals[cat]+=txn.amount;
totalSpend+=txn.amount;
});
var monthlyTrends=[];
for(var month in monthlyTotals){
monthlyTrends.push({month:month,totalSpend:monthlyTotals[month]});
}
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
var categoryBreakdown=[];
for(var cat in categoryTotals){
var percentage=(categoryTotals[cat]/totalSpend)*100;
categoryBreakdown.push({category:cat,amount:categoryTotals[cat],percentage:percentage});
}
return{monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown,totalSpend:totalSpend,transactionCount:transactions.length};
};
return factory;
}]);
})();