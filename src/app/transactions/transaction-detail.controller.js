(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionDetailController',['TransactionService','$scope','$routeParams','$location',function(TransactionService,$scope,$routeParams,$location){
const vm=this;
vm.transaction=null;
vm.loading=true;
vm.error=null;
vm.init=function(){
const transactionId=$routeParams.id;
TransactionService.getTransactionById(transactionId).then(transaction=>{
vm.transaction=transaction;
vm.loading=false;
$scope.$apply();
}).catch(err=>{
vm.error='Transaction not found';
vm.loading=false;
$scope.$apply();
});
};
vm.goBack=function(){
$location.path('/transactions');
};
vm.init();
}]);
})();