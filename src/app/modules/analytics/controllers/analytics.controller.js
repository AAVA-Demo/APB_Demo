(function(){
'use strict';
angular.module('creditCardApp.analytics')
.controller('AnalyticsController',['$scope','$filter','AnalyticsService',function($scope,$filter,AnalyticsService){
$scope.categoryData=[];
$scope.monthlyTrends=[];
$scope.transactions=[];
$scope.filteredTransactions=[];
$scope.loading=true;
$scope.error=null;
$scope.selectedCategory=null;
$scope.dateRange={start:new Date(new Date().setMonth(new Date().getMonth()-3)),end:new Date()};
function loadAnalytics(){
$scope.loading=true;
AnalyticsService.loadAnalytics($scope.dateRange).then(function(data){
$scope.categoryData=data.categoryData||[];
$scope.monthlyTrends=data.monthlyTrends||[];
$scope.transactions=data.transactions||[];
$scope.filteredTransactions=$scope.transactions;
$scope.loading=false;
$scope.error=null;
},function(err){
$scope.error='Failed to load analytics data. Please try again.';
$scope.loading=false;
});
}
loadAnalytics();
$scope.filterByCategory=function(category){
if($scope.selectedCategory===category){
$scope.selectedCategory=null;
$scope.filteredTransactions=$scope.transactions;
}else{
$scope.selectedCategory=category;
$scope.filteredTransactions=$scope.transactions.filter(function(t){
return t.category===category;
});
}
};
$scope.$on('category-selected',function(event,category){
$scope.filterByCategory(category);
});
}]);
})();