(function(){
'use strict';
angular.module('transactions.module').controller('TransactionController',['$scope','TransactionService','CreditCardService','$uibModal',function($scope,TransactionService,CreditCardService,$uibModal){
var vm=this;
vm.transactions=[];
vm.cards=[];
vm.pagination={currentPage:1,pageSize:20,totalCount:0,totalPages:0};
vm.query={cardId:null,startDate:null,endDate:null,category:null,searchTerm:'',page:1,pageSize:20};
vm.loading=true;
vm.error=null;
vm.init=function(){
CreditCardService.getAllCards().then(function(cards){
vm.cards=cards;
return vm.loadTransactions();
}).catch(function(err){
vm.error='Failed to load transactions';
vm.loading=false;
$scope.$apply();
});
};
vm.loadTransactions=function(){
vm.loading=true;
vm.query.page=vm.pagination.currentPage;
return TransactionService.getTransactions(vm.query).then(function(response){
vm.transactions=response.transactions;
vm.pagination.totalCount=response.totalCount;
vm.pagination.totalPages=response.totalPages;
vm.loading=false;
$scope.$apply();
}).catch(function(err){
vm.error='Failed to load transactions';
vm.loading=false;
$scope.$apply();
});
};
vm.onSearchChange=function(){
vm.pagination.currentPage=1;
vm.loadTransactions();
};
vm.onFilterChange=function(){
vm.pagination.currentPage=1;
vm.loadTransactions();
};
vm.onPageChange=function(){
vm.loadTransactions();
};
vm.showTransactionDetail=function(transaction){
$uibModal.open({templateUrl:'src/app/transactions/views/transaction-detail-modal.html',controller:'TransactionDetailController',controllerAs:'modal',resolve:{transaction:function(){return transaction;}}});
};
vm.init();
}]);
angular.module('transactions.module').controller('TransactionDetailController',['transaction',function(transaction){
var modal=this;
modal.transaction=transaction;
}]);
})();