(function(){
'use strict';
angular.module('analytics.module').controller('AnalyticsController',['$scope','TransactionDataService','CategoryEngineFactory','NotificationService',function($scope,TransactionDataService,CategoryEngineFactory,NotificationService){
var vm=this;
vm.categoryData=[];
vm.loading=true;
vm.selectedCategory=null;
vm.filteredTransactions=[];
vm.selectCategory=selectCategory;
function init(){
loadAnalytics();
}
function loadAnalytics(){
vm.loading=true;
TransactionDataService.getTransactions().then(function(transactions){
vm.categoryData=CategoryEngineFactory.aggregateByCategory(transactions);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
NotificationService.error('Failed to load analytics data');
vm.loading=false;
$scope.$apply();
});
}
function selectCategory(category){
vm.selectedCategory=category;
TransactionDataService.getTransactions().then(function(transactions){
vm.filteredTransactions=transactions.filter(function(txn){return txn.category===category;});
$scope.$apply();
});
}
init();
}]);
})();