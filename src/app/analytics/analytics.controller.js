(function(){
'use strict';
angular.module('creditCard.analytics').controller('AnalyticsDashboardController',AnalyticsDashboardController);
AnalyticsDashboardController.$inject=['TransactionService','CategoryService','AnalyticsEngineFactory','$scope'];
function AnalyticsDashboardController(TransactionService,CategoryService,AnalyticsEngineFactory,$scope){
const vm=this;
vm.categorySpending=[];
vm.monthlyTrends=[];
vm.loading=true;
vm.error=null;
vm.categories=[];
function init(){
vm.loading=true;
vm.error=null;
const userId='U001';
vm.categories=CategoryService.getMockCategories();
const transactions=TransactionService.getMockTransactions();
if(transactions&&vm.categories){
vm.categorySpending=AnalyticsEngineFactory.aggregateByCategory(transactions,vm.categories);
vm.monthlyTrends=AnalyticsEngineFactory.calculateMonthlyTrends(transactions);
vm.loading=false;
$scope.$broadcast('analyticsDataReady',{categorySpending:vm.categorySpending,monthlyTrends:vm.monthlyTrends});
}else{
vm.error='Failed to load analytics data';
vm.loading=false;
}
}
init();
}
})();