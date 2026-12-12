(function(){
'use strict';
angular.module('creditCardApp.analytics').controller('AnalyticsController',['AnalyticsEngineService','TransactionDataFactory','$scope',function(AnalyticsEngineService,TransactionDataFactory,$scope){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-12)),to:new Date()};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataFactory.fetchTransactions(vm.dateRange).then(function(transactions){
var insights=AnalyticsEngineService.processTransactions(transactions);
vm.categoryData=insights.categorySpend;
vm.trendData=insights.monthlyTrend;
vm.loading=false;},function(error){
vm.error='Failed to load analytics data.';
vm.loading=false;});};
vm.loadAnalytics();
}]);
})();