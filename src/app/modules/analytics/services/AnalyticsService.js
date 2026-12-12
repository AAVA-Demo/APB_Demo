(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['TransactionDataService','CategoryClassificationService','$q',function(TransactionDataService,CategoryClassificationService,$q){
var vm=this;
vm.getSpendingAnalytics=function(dateRange){
var deferred=$q.defer();
TransactionDataService.fetchTransactions(dateRange).then(function(transactions){
var categorizedTransactions=transactions.map(function(txn){
if(!txn.category){
txn.category=CategoryClassificationService.categorize(txn);
}
return txn;
});
var categorySpends=vm.aggregateByCategory(categorizedTransactions);
var monthlyTrends=vm.calculateMonthlyTrends(categorizedTransactions);
var analyticsData={
transactions:categorizedTransactions,
categorySpends:categorySpends,
monthlyTrends:monthlyTrends,
dateRange:dateRange
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.aggregateByCategory=function(transactions){
var categoryMap=new Map();
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(!categoryMap.has(cat)){
categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0});
}
var catData=categoryMap.get(cat);
catData.totalAmount+=txn.amount;
catData.transactionCount+=1;
});
var categorySpends=Array.from(categoryMap.values());
var total=categorySpends.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
categorySpends.forEach(function(cat){
cat.percentage=total>0?(cat.totalAmount/total)*100:0;
});
return categorySpends;
};
vm.calculateMonthlyTrends=function(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,year:date.getFullYear(),totalSpend:0,categoryBreakdown:{}});
}
var monthData=monthMap.get(monthKey);
monthData.totalSpend+=txn.amount;
var cat=txn.category||'Miscellaneous';
if(!monthData.categoryBreakdown[cat]){
monthData.categoryBreakdown[cat]={category:cat,amount:0};
}
monthData.categoryBreakdown[cat].amount+=txn.amount;
});
var monthlyTrends=Array.from(monthMap.values()).map(function(month){
month.categoryBreakdown=Object.values(month.categoryBreakdown);
return month;
});
return monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
};
}]);
})();