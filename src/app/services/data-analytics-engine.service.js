(function(){
'use strict';
angular.module('creditCardApp').service('DataAnalyticsEngineService',['TransactionDataService','$q',function(TransactionDataService,$q){
var vm=this;
vm.getAnalytics=function(){
var deferred=$q.defer();
TransactionDataService.getTransactions('12months')
.then(function(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalSpend:0,transactionCount:0};}
categoryMap[txn.category].totalSpend+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var totalSpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var categoryData=Object.values(categoryMap).map(function(cat){
cat.percentageOfTotal=totalSpend>0?((cat.totalSpend/totalSpend)*100).toFixed(2):0;
return cat;
});
var monthlyMap={};
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){monthlyMap[month]={month:month,totalSpend:0,categoryBreakdown:[]};}
monthlyMap[month].totalSpend+=txn.amount;
});
var trendData=Object.values(monthlyMap);
deferred.resolve({categoryData:categoryData,trendData:trendData});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();