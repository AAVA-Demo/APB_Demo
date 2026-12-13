(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['transactionDataService','categorizationService','$scope',function(transactionDataService,categorizationService,$scope){
const vm=this;
vm.transactions=[];
vm.categoryData=[];
vm.monthlyData=[];
vm.loading=true;
vm.selectedCategory=null;
vm.init=function(){
transactionDataService.getTransactions(12).then(function(transactions){
vm.transactions=categorizationService.categorize(transactions);
vm.categoryData=categorizationService.aggregateByCategory(vm.transactions);
vm.monthlyData=categorizationService.aggregateByMonth(vm.transactions);
vm.loading=false;
$scope.$apply();
});
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
const filtered=vm.transactions.filter(function(t){return t.category===category;});
vm.categoryData=categorizationService.aggregateByCategory(filtered);
$scope.$apply();
};
vm.clearFilter=function(){
vm.selectedCategory=null;
vm.categoryData=categorizationService.aggregateByCategory(vm.transactions);
$scope.$apply();
};
vm.init();
}]);
})();