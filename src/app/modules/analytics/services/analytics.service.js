(function(){
'use strict';
angular.module('creditCardApp.analytics')
.service('AnalyticsService',['$q','DataAggregationService','TransactionFactory',function($q,DataAggregationService,TransactionFactory){
this.loadAnalytics=function(dateRange){
var promises={
categoryData:DataAggregationService.getCategorySpending(dateRange),
transactions:TransactionFactory.getTransactions(dateRange)
};
return $q.all(promises).then(function(results){
var categoryData=results.categoryData||[];
var transactions=results.transactions||[];
var totalSpend=categoryData.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
categoryData.forEach(function(cat){
cat.percentage=totalSpend>0?parseFloat(((cat.totalAmount/totalSpend)*100).toFixed(2)):0;
});
var monthlyMap={};
transactions.forEach(function(txn){
var monthKey=new Date(txn.transactionDate).toISOString().slice(0,7);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
if(!monthlyMap[monthKey].categoryBreakdown[txn.category]){
monthlyMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthlyMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
var monthlyTrends=Object.keys(monthlyMap).sort().map(function(key){
var trend=monthlyMap[key];
trend.categoryBreakdown=Object.keys(trend.categoryBreakdown).map(function(cat){
return{category:cat,totalAmount:parseFloat(trend.categoryBreakdown[cat].toFixed(2))};
});
trend.totalSpend=parseFloat(trend.totalSpend.toFixed(2));
return trend;
});
return{categoryData:categoryData,monthlyTrends:monthlyTrends,transactions:transactions};
});
};
}]);
})();