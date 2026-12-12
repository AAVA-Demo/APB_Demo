(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['$q','CategoryAggregatorFactory',function($q,CategoryAggregatorFactory){
var self=this;
self.processTransactions=function(transactions){
var deferred=$q.defer();
try{
var categoryBreakdown=CategoryAggregatorFactory.aggregateByCategory(transactions);
var monthlyTrends=self.calculateMonthlyTrends(transactions);
var result={categoryBreakdown:categoryBreakdown,monthlyTrends:monthlyTrends};
deferred.resolve(result);
}catch(error){
deferred.reject(error);
}
return deferred.promise;
};
self.calculateMonthlyTrends=function(transactions){
var monthlyMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(String(date.getMonth()+1).padStart(2,'0'));
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,transactions:[]};
}
monthlyMap[monthKey].totalSpend+=txn.amount;
monthlyMap[monthKey].transactions.push(txn);
});
var trends=Object.keys(monthlyMap).sort().map(function(key){
var monthData=monthlyMap[key];
var categoryBreakdown=CategoryAggregatorFactory.aggregateByCategory(monthData.transactions);
return{month:monthData.month,totalSpend:monthData.totalSpend,categoryBreakdown:categoryBreakdown};
});
return trends;
};
}]);
})();