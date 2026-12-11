(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',[function(){
var vm=this;
vm.aggregateByCategory=function(transactions){
var categoryMap={};
var total=0;
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={category:txn.category,totalAmount:0,transactionCount:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
total+=txn.amount;
});
var breakdown=[];
angular.forEach(categoryMap,function(value){
value.percentage=(value.totalAmount/total*100).toFixed(2);
breakdown.push(value);
});
return breakdown;
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var monthKey=txn.date.getFullYear()+'-'+(txn.date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,amount:0};
}
monthMap[monthKey].amount+=txn.amount;
});
var trend=[];
angular.forEach(monthMap,function(value){
trend.push(value);
});
return trend.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();