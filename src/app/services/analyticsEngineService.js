(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',[function(){
this.aggregateByCategory=function(transactions){
var categoryMap={};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalAmount=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalAmount+=txn.amount;
}
});
var result=[];
for(var cat in categoryMap){
if(totalAmount>0){
categoryMap[cat].percentage=(categoryMap[cat].totalAmount/totalAmount*100).toFixed(2);
}
result.push(categoryMap[cat]);
}
return result;
};
this.computeMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var monthKey=txn.date.getFullYear()+'-'+(txn.date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var trends=[];
for(var month in monthMap){
trends.push(monthMap[month]);
}
trends.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trends;
};
}]);
})();