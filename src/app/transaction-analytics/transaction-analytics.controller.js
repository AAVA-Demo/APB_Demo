(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionAnalyticsController',['$scope','$filter','TransactionCategorizationService',function($scope,$filter,TransactionCategorizationService){
var vm=this;
vm.categoryInsights=[];
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.dateRange={from:new Date(new Date().setMonth(new Date().getMonth()-6)),to:new Date()};
vm.selectedCategory=null;
vm.applyFilter=function(){
loadAnalytics();
};
vm.drillDown=function(category){
vm.selectedCategory=category;
vm.transactions=vm.allTransactions.filter(function(txn){
return txn.category===category;
});
};
function loadAnalytics(){
vm.loading=true;
TransactionCategorizationService.categorizeAndAnalyze(vm.dateRange).then(function(data){
vm.categoryInsights=data.insights;
vm.allTransactions=data.transactions;
$scope.categoryInsights=data.insights;
vm.loading=false;
},function(error){
vm.error='Failed to load transaction analytics';
vm.loading=false;
});
}
loadAnalytics();
}]);
})();