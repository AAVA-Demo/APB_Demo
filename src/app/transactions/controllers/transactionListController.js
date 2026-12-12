(function(){
'use strict';
angular.module('transactionsModule')
.controller('transactionListController',['$scope','transactionViewService',function($scope,transactionViewService){
$scope.transactions=[];
$scope.loading=true;
$scope.error=null;
$scope.filters={cardId:null,startDate:null,endDate:null};
$scope.loadTransactions=function(){
$scope.loading=true;
$scope.error=null;
transactionViewService.getTransactions($scope.filters).then(function(response){
$scope.transactions=response.transactions;
$scope.loading=false;
},function(error){
$scope.error='Failed to load transactions. Please try again.';
$scope.loading=false;
});
};
$scope.applyFilter=function(){
$scope.loadTransactions();
};
$scope.loadTransactions();
}]);
})();