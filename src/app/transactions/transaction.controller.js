(function(){
'use strict';
angular.module('transactionManagement').controller('TransactionController',TransactionController);
TransactionController.$inject=['TransactionService','CardManagementFactory','$scope'];
function TransactionController(TransactionService,CardManagementFactory,$scope){
var vm=this;
vm.transactions=[];
vm.allTransactions=[];
vm.cards=[];
vm.selectedCard='all';
vm.loading=true;
vm.error=null;
vm.currentPage=1;
vm.pageSize=10;
vm.totalItems=0;
vm.init=function(){
CardManagementFactory.fetchCardDetails().then(function(cards){
vm.cards=cards;
},function(error){
vm.error='Failed to load card details';
});
vm.loadTransactions();
};
vm.loadTransactions=function(){
vm.loading=true;
TransactionService.getTransactions(vm.currentPage,vm.pageSize).then(function(response){
vm.allTransactions=response.data;
vm.totalItems=response.total;
vm.applyFilter();
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
};
vm.applyFilter=function(){
vm.transactions=TransactionService.filterByCard(vm.allTransactions,vm.selectedCard);
};
vm.onCardFilterChange=function(){
vm.applyFilter();
};
vm.nextPage=function(){
if(vm.currentPage*vm.pageSize<vm.totalItems){
vm.currentPage++;
vm.loadTransactions();
}
};
vm.prevPage=function(){
if(vm.currentPage>1){
vm.currentPage--;
vm.loadTransactions();
}
};
vm.init();
}
})();