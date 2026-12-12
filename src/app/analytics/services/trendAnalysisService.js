(function(){
'use strict';
angular.module('analyticsModule').service('TrendAnalysisService',['$filter',function($filter){
var self=this;
self.calculateMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+('0'+(date.getMonth()+1)).slice(-2);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
for(var month in monthMap){
result.push(monthMap[month]);
}
result.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return result;
};
}]);
})();