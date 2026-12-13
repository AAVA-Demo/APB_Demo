(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionDataFactory','CategoryClassificationService','$q','$filter',function(TransactionDataFactory,CategoryClassificationService,$q,$filter){
var vm=this;
vm.getSpendingAnalytics=function(dateRange){
return TransactionDataFactory.fetchTransactions(dateRange).then(function(transactions){
var categorized=CategoryClassificationService.classifyTransactions(transactions);
var categorySpends=vm.aggregateByCategory(categorized);
var monthlyTrends=vm.aggregateByMonth(categorized);
var totalSpend=0;
angular.forEach(categorySpends,function(cat){
totalSpend+=cat.totalAmount;
});
return{categorySpends:categorySpends,monthlyTrends:monthlyTrends,totalSpend:totalSpend,dateRange:dateRange};
});
};
vm.aggregateByCategory=function(transactions){
var categoryMap={};
angular.forEach(transactions,function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={categoryName:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var result=[];
var total=0;
angular.forEach(categoryMap,function(cat){
total+=cat.totalAmount;
result.push(cat);
});
angular.forEach(result,function(cat){
cat.percentage=total>0?(cat.totalAmount/total*100).toFixed(2):0;
});
return result;
};
vm.aggregateByMonth=function(transactions){
var monthMap={};
angular.forEach(transactions,function(txn){
var monthKey=$filter('date')(txn.transactionDate,'MMM yyyy');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
var result=[];
angular.forEach(monthMap,function(month){
result.push(month);
});
return result.sort(function(a,b){
return new Date(a.month)-new Date(b.month);
});
};
}]);
AnalyticsService.$inject=['TransactionDataFactory','CategoryClassificationService','$q','$filter'];
})();