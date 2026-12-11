(function(){
'use strict';
angular.module('spendingAnalyticsModule').controller('AnalyticsController',['TransactionDataService','AnalyticsEngineService','$scope',function(TransactionDataService,AnalyticsEngineService,$scope){
var vm=this;
vm.transactions=[];
vm.categoryBreakdown=[];
vm.monthlyTrend=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
TransactionDataService.fetchTransactionHistory('12months').then(function(transactions){
vm.transactions=transactions;
vm.categoryBreakdown=AnalyticsEngineService.aggregateByCategory(transactions);
vm.monthlyTrend=AnalyticsEngineService.aggregateByMonth(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data. Please try again.';
vm.loading=false;
console.error('Analytics Error:',error);
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
var filtered=vm.transactions.filter(function(txn){
return txn.category===category;
});
$scope.$broadcast('updateChart',filtered);
};
vm.clearFilter=function(){
vm.selectedCategory=null;
$scope.$broadcast('updateChart',vm.transactions);
};
vm.loadAnalytics();
}]);
})();