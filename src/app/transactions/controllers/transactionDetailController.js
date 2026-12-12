(function(){
'use strict';
angular.module('transactionsModule')
.controller('transactionDetailController',['$scope','$routeParams','transactionViewService',function($scope,$routeParams,transactionViewService){
$scope.transaction=null;
$scope.loading=true;
$scope.error=null;
var transactionId=$routeParams.id;
transactionViewService.getTransactionDetail(transactionId).then(function(transaction){
$scope.transaction=transaction;
$scope.loading=false;
},function(error){
$scope.error='Failed to load transaction details.';
$scope.loading=false;
});
}]);
})();