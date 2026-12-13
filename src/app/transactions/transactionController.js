(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionController',['$scope','$routeParams','transactionService','filterService','creditCardService',function($scope,$routeParams,transactionService,filterService,creditCardService){
const vm=this;
vm.transactions=[];
vm.allTransactions=[];
vm.filteredTransactions=[];
vm.selectedTransaction=null;
vm.cards=[];
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
vm.filterCriteria={searchText:'',cardId:'',category:'',dateFrom:null,dateTo:null,minAmount:null,maxAmount:null};
vm.pagination={currentPage:1,pageSize:10,totalItems:0};
vm.loading=true;
vm.error=null;
vm.init=function(){
if($routeParams.transactionId){
vm.loadTransactionDetail($routeParams.transactionId);
}else{
vm.loadTransactions();
}
creditCardService.getAllCards().then(function(cards){
vm.cards=cards;
$scope.$apply();
});
};
vm.loadTransactions=function(){
vm.loading=true;
transactionService.getAllTransactions().then(function(transactions){
vm.allTransactions=transactions;
vm.applyFilters();
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
$scope.$apply();
});
};
vm.loadTransactionDetail=function(transactionId){
vm.loading=true;
transactionService.getTransactionById(transactionId).then(function(transaction){
vm.selectedTransaction=transaction;
vm.loading=false;
$scope.$apply();
}).catch(function(error){
vm.error='Failed to load transaction details.';
vm.loading=false;
$scope.$apply();
});
};
vm.applyFilters=function(){
vm.filteredTransactions=filterService.applyFilters(vm.allTransactions,vm.filterCriteria);
vm.pagination.totalItems=vm.filteredTransactions.length;
vm.updatePage();
};
vm.updatePage=function(){
const start=(vm.pagination.currentPage-1)*vm.pagination.pageSize;
const end=start+vm.pagination.pageSize;
vm.transactions=vm.filteredTransactions.slice(start,end);
};
vm.clearFilters=function(){
vm.filterCriteria={searchText:'',cardId:'',category:'',dateFrom:null,dateTo:null,minAmount:null,maxAmount:null};
vm.applyFilters();
};
vm.nextPage=function(){
if(vm.pagination.currentPage*vm.pagination.pageSize<vm.pagination.totalItems){
vm.pagination.currentPage++;
vm.updatePage();
}
};
vm.prevPage=function(){
if(vm.pagination.currentPage>1){
vm.pagination.currentPage--;
vm.updatePage();
}
};
vm.goToPage=function(page){
vm.pagination.currentPage=page;
vm.updatePage();
};
vm.getTotalPages=function(){
return Math.ceil(vm.pagination.totalItems/vm.pagination.pageSize);
};
vm.init();
}]);
})();