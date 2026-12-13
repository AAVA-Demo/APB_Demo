(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionService','DataAggregationFactory','$q'];
function AnalyticsService(TransactionService,DataAggregationFactory,$q){
this.getCategorySpending=function(dateRange){
return TransactionService.getTransactions(dateRange).then(function(transactions){
var categoryBreakdown=DataAggregationFactory.aggregateByCategory(transactions);
var totalSpending=categoryBreakdown.reduce(function(sum,cat){return sum+cat.totalAmount;},0);
var topCategory=categoryBreakdown.length>0?categoryBreakdown[0].category:null;
return{totalSpending:totalSpending,categoryBreakdown:categoryBreakdown,timeRange:dateRange,topCategory:topCategory};});};}
})();