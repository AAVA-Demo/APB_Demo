(function(){
'use strict';
angular.module('analytics.module').service('TrendCalculationService',[function(){
var self=this;
self.calculateMonthlyTrends=function(transactions,categories){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(String(date.getMonth()+1).padStart(2,'0'));
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var trends=Object.keys(monthMap).sort().map(function(key){
var trend=monthMap[key];
var breakdown=[];
categories.forEach(function(cat){
var catTxns=transactions.filter(function(t){
var d=new Date(t.date);
var mk=d.getFullYear()+'-'+(String(d.getMonth()+1).padStart(2,'0'));
return mk===key&&t.category===cat;
});
var catTotal=catTxns.reduce(function(sum,t){return sum+t.amount;},0);
breakdown.push({
category:cat,
totalSpend:catTotal,
transactionCount:catTxns.length,
percentage:trend.totalSpend>0?((catTotal/trend.totalSpend)*100).toFixed(2):0
});
});
trend.categoryBreakdown=breakdown;
return trend;
});
return trends;
};
}]);
})();