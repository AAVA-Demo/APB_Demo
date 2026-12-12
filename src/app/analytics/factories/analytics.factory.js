(function(){
'use strict';
angular.module('analyticsModule').factory('AnalyticsFactory',['CategorizationService',function(CategorizationService){
return{
processTransactions:function(transactions){
var categoryMap={};
var monthMap={};
transactions.forEach(function(txn){
var category=CategorizationService.categorize(txn);
if(!categoryMap[category]){
categoryMap[category]={category:category,totalAmount:0,transactionCount:0};
}
categoryMap[category].totalAmount+=txn.amount;
categoryMap[category].transactionCount++;
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var categorySpending=Object.values(categoryMap);
var total=categorySpending.reduce(function(sum,c){return sum+c.totalAmount;},0);
categorySpending.forEach(function(c){
c.percentage=(c.totalAmount/total)*100;
});
var monthlyTrends=Object.values(monthMap).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends};
}
};
}]);
})();