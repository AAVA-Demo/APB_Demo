(function(){
'use strict';
angular.module('spendingAnalytics.module').controller('analyticsController',['$scope','transactionDataService','analyticsEngineService',function($scope,transactionDataService,analyticsEngineService){
var vm=this;
vm.categoryData=[];
vm.monthlyTrends=[];
vm.transactions=[];
vm.filteredTransactions=[];
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
var endDate=new Date();
var startDate=new Date();
startDate.setMonth(startDate.getMonth()-12);
function loadAnalytics(){
vm.loading=true;
transactionDataService.getTransactions(startDate.toISOString(),endDate.toISOString()).then(function(transactions){
vm.transactions=transactions;
vm.filteredTransactions=transactions;
vm.categoryData=analyticsEngineService.aggregateByCategory(transactions);
vm.monthlyTrends=analyticsEngineService.computeMonthlyTrends(transactions);
$scope.categoryData=vm.categoryData;
$scope.monthlyTrends=vm.monthlyTrends;
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
vm.onCategorySelected=function(category){
vm.selectedCategory=category;
if(category){
vm.filteredTransactions=vm.transactions.filter(function(txn){
return txn.category===category;
});
}else{
vm.filteredTransactions=vm.transactions;
}
$scope.$broadcast('categorySelected',{category:category});
};
loadAnalytics();
}]);})();