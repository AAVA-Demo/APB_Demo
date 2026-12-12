(function(){
'use strict';
angular.module('creditCardApp').controller('transactionController',['transactionService','$scope','$routeParams','$location',function(transactionService,$scope,$routeParams,$location){
const vm=this;
vm.transactions=[];
vm.selectedTransaction=null;
vm.filters={cardId:'',startDate:'',endDate:'',status:'',searchTerm:''};
vm.loading=true;
vm.error=null;
vm.loadTransactions=function(){
vm.loading=true;
transactionService.getTransactions(vm.filters).then(function(transactions){
vm.transactions=transactions;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transactions.';
vm.loading=false;
});
};
vm.selectTransaction=function(id){
$location.path('/transactions/'+id);
};
vm.applyFilter=function(){
vm.loadTransactions();
};
function init(){
if($routeParams.id){
transactionService.getTransactionById($routeParams.id).then(function(transaction){
vm.selectedTransaction=transaction;
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transaction detail.';
vm.loading=false;
});
}else{
vm.loadTransactions();
}
}
init();
}]);
})();