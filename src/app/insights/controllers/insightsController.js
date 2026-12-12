(function(){
'use strict';
angular.module('spendingInsights.module')
.controller('insightsController',['$scope','$filter','insightsService','authService',function($scope,$filter,insightsService,authService){
const userId=authService.getUserId();
$scope.insightsData=null;
$scope.transactions=null;
$scope.loading=false;
$scope.dateRange={from:null,to:null};
$scope.loadInsights=function(){
$scope.loading=true;
insightsService.getSpendingInsights(userId,$scope.dateRange).then(function(data){
$scope.insightsData=data;
$scope.loading=false;
});
};
$scope.drillDown=function(category){
$scope.loading=true;
insightsService.getTransactionsByCategory(category,$scope.dateRange).then(function(txns){
$scope.transactions=txns;
$scope.loading=false;
});
};
$scope.loadInsights();
}]);
})();