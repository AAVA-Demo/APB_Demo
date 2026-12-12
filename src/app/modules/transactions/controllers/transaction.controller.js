(function(){
'use strict';
angular.module('transactionManagement').controller('TransactionController',['$scope','TransactionService','CreditCardService','$uibModal',function($scope,TransactionService,CreditCardService,$uibModal){
var vm=this;
vm.loading=true;
vm.error=null;
vm.transactionData=null;
vm.cards=[];
vm.selectedCardId=null;
vm.currentPage=1;
vm.pageSize=50;
vm.init=function(){
CreditCardService.getCards().then(function(cards){
vm.cards=cards;
},function(error){
console.error('Failed to load cards:',error);
});
vm.loadPage(1);
};
vm.loadPage=function(page){
vm.loading=true;
vm.error=null;
vm.currentPage=page;
TransactionService.getTransactions(page,vm.pageSize,vm.selectedCardId).then(function(data){
vm.transactionData=data;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
console.error('Transaction error:',error);
});
};
vm.filterByCard=function(){
vm.loadPage(1);
};
vm.viewDetails=function(transaction){
var modalInstance=$uibModal.open({
template:'<div class="modal-header"><h3 class="modal-title">Transaction Details</h3></div><div class="modal-body"><table class="table table-bordered"><tr><th>Transaction ID</th><td>{{txn.transactionId}}</td></tr><tr><th>Date</th><td>{{txn.date|date:"medium"}}</td></tr><tr><th>Merchant</th><td>{{txn.merchant}}</td></tr><tr><th>Amount</th><td>${{txn.amount|number:2}}</td></tr><tr><th>Card</th><td>{{txn.cardName}}</td></tr><tr><th>Category</th><td>{{txn.category}}</td></tr><tr><th>Description</th><td>{{txn.description}}</td></tr><tr><th>Status</th><td>{{txn.status}}</td></tr></table></div><div class="modal-footer"><button class="btn btn-default" ng-click="close()">Close</button></div>',
controller:['$scope','$uibModalInstance',function($scope,$uibModalInstance){
$scope.txn=transaction;
$scope.close=function(){
$uibModalInstance.dismiss('cancel');
};
}],
size:'md'
});
};
vm.init();
}]);
})();