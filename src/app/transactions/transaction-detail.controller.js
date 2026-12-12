(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionDetailController',['$scope','$routeParams','TransactionService','CategoryService',function($scope,$routeParams,TransactionService,CategoryService){
var vm=this;
vm.transactionDetail=null;
vm.loading=true;
vm.error=null;
function init(){
var transactionId=$routeParams.id;
TransactionService.getTransactionById(transactionId).then(function(transaction){
vm.transactionDetail=transaction;
vm.loading=false;
},function(error){
vm.error='Failed to load transaction details';
vm.loading=false;
});
}
init();
}]);
})();