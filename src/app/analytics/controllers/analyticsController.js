(function(){
'use strict';
angular.module('analytics.module')
.controller('analyticsController',['$scope','analyticsService','authService',function($scope,analyticsService,authService){
const userId=authService.getUserId();
$scope.analyticsData=null;
$scope.transactionDetails=null;
$scope.loading=false;
$scope.dateRange={from:null,to:null};
$scope.selectedCategories=null;
$scope.getAnalytics=function(){
$scope.loading=true;
analyticsService.getSpendingAnalytics(userId,$scope.dateRange,$scope.selectedCategories).then(function(data){
$scope.analyticsData=data;
$scope.loading=false;
});
};
$scope.drillDownCategory=function(category){
$scope.loading=true;
analyticsService.getTransactionsByCategory(category,$scope.dateRange).then(function(transactions){
$scope.transactionDetails=transactions;
$scope.loading=false;
});
};
$scope.getAnalytics();
}]);
})();