(function(){
'use strict';
angular.module('analytics.module').controller('analyticsController',['$scope','transactionFactory','dataAggregationService',function($scope,transactionFactory,dataAggregationService){
var vm=this;
vm.categoryData=[];
vm.trendData=[];
vm.loading=true;
vm.error=null;
vm.selectedMonths=12;
vm.selectedCategory=null;
function loadAnalytics(){
vm.loading=true;
vm.error=null;
transactionFactory.getTransactions(vm.selectedMonths).then(function(transactions){
vm.categoryData=dataAggregationService.aggregateByCategory(transactions);
vm.trendData=dataAggregationService.aggregateByMonth(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data.';
vm.loading=false;
});
}
vm.filterByMonths=function(months){
vm.selectedMonths=months;
loadAnalytics();
};
vm.filterByCategory=function(category){
vm.selectedCategory=category;
};
loadAnalytics();
}]);
})();