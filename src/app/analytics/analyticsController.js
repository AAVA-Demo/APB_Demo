(function(){
'use strict';
angular.module('creditCardApp')
.controller('analyticsController',['$scope','transactionService','analyticsEngine',function($scope,transactionService,analyticsEngine){
var vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.trendData=[];
vm.transactions=[];
vm.selectedMonth=null;
vm.init=function(){
transactionService.getTransactions().then(function(data){
vm.transactions=data;
vm.categoryData=analyticsEngine.aggregateByCategory(data);
vm.trendData=analyticsEngine.calculateMonthlyTrends(data);
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error=error.message||'Failed to load analytics data';
vm.loading=false;
$scope.$apply();
});
};
vm.filterByMonth=function(month){
vm.selectedMonth=month;
var filtered=vm.transactions.filter(function(txn){
var txnDate=new Date(txn.date);
var txnMonth=txnDate.getFullYear()+'-'+(txnDate.getMonth()+1).toString().padStart(2,'0');
return txnMonth===month;
});
vm.categoryData=analyticsEngine.aggregateByCategory(filtered);
$scope.$broadcast('updateChart',vm.categoryData);
};
vm.clearFilter=function(){
vm.selectedMonth=null;
vm.categoryData=analyticsEngine.aggregateByCategory(vm.transactions);
$scope.$broadcast('updateChart',vm.categoryData);
};
vm.init();
}]);
})();