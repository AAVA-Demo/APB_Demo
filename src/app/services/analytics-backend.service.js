(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsBackendService',['TransactionDataService','CategorizationService','$q',function(TransactionDataService,CategorizationService,$q){
var vm=this;
vm.getSpendingAnalytics=function(){
var deferred=$q.defer();
TransactionDataService.getTransactions('12months')
.then(function(transactions){
var categoryData=CategorizationService.groupByCategory(transactions);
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