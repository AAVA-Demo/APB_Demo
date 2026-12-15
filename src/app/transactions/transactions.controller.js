(function(){
'use strict';
angular.module('app.transactions').controller('TransactionController',['TransactionService','CreditCardService','$scope','$routeParams','$location',function(TransactionService,CreditCardService,$scope,$routeParams,$location){
var vm=this;
vm.transactions=[];
vm.transactionDetail=null;
vm.loading=true;
vm.error=null;
vm.currentPage=1;
vm.pageSize=20;
vm.totalCount=0;
vm.hasMore=false;
vm.filters={};
if($routeParams.id){
loadTransactionDetail($routeParams.id);
}else{
loadTransactions();
}
function loadTransactions(){
vm.loading=true;
vm.error=null;
TransactionService.getTransactions(vm.currentPage,vm.pageSize,vm.filters).then(function(result){
return CreditCardService.enrichWithCardDetails(result.transactions).then(function(enriched){
vm.transactions=enriched;
vm.totalCount=result.totalCount;
vm.hasMore=result.hasMore;
vm.loading=false;
return enriched;
});
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
});
}
function loadTransactionDetail(id){
vm.loading=true;
vm.error=null;
TransactionService.getTransactionById(id).then(function(transaction){
vm.transactionDetail=transaction;
vm.loading=false;
},function(error){
vm.error='Failed to load transaction details. Please try again.';
vm.loading=false;
});
}
vm.viewDetails=function(transactionId){
$location.path('/transactions/'+transactionId);
};
vm.goBack=function(){
$location.path('/transactions');
};
vm.nextPage=function(){
if(vm.hasMore){
vm.currentPage++;
loadTransactions();
}
};
vm.prevPage=function(){
if(vm.currentPage>1){
vm.currentPage--;
loadTransactions();
}
};
vm.applyFilters=function(){
vm.currentPage=1;
loadTransactions();
};
}]);
})();