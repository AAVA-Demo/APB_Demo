(function(){
'use strict';
angular.module('transactionModule').controller('TransactionDetailController',['TransactionService','$scope','$routeParams','$location',function(TransactionService,$scope,$routeParams,$location){
var vm=this;
vm.transaction=null;
vm.loading=true;
vm.error=null;
var transactionId=$routeParams.transactionId;
if(!transactionId){
$location.path('/transactions');
return;
}
TransactionService.getTransactionById(transactionId).then(function(transaction){
vm.transaction=transaction;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Transaction not found';
vm.loading=false;
$scope.$apply();
});
vm.goBack=function(){
$location.path('/transactions');
};
}]);
})();