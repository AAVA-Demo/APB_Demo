(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionController',['$scope','$filter','transactionProcessingService','creditCardService','toastr',function($scope,$filter,transactionProcessingService,creditCardService,toastr){
var vm=this;
vm.transactions=[];
vm.pagination={currentPage:1,pageSize:20,totalRecords:0,totalPages:0};
vm.searchTerm='';
vm.filters={startDate:null,endDate:null,cardId:null,category:null};
vm.cards=[];
vm.loading=true;
vm.groupByCard=false;
vm.groupedTransactions={};
function loadTransactions(){
vm.loading=true;
var userId='user123';
transactionProcessingService.getTransactions(userId,vm.pagination.currentPage,vm.pagination.pageSize,vm.searchTerm,vm.filters).then(function(result){
vm.transactions=result.transactions;
vm.pagination=result.pagination;
if(vm.groupByCard){
groupTransactionsByCard();
}
vm.loading=false;
}).catch(function(error){
vm.loading=false;
toastr.error('Failed to load transactions','Error');
console.error('Transaction load error:',error);
});
}
function groupTransactionsByCard(){
vm.groupedTransactions={};
vm.transactions.forEach(function(txn){
if(!vm.groupedTransactions[txn.cardId]){
vm.groupedTransactions[txn.cardId]=[];
}
vm.groupedTransactions[txn.cardId].push(txn);
});
}
vm.applyFilter=function(){
vm.pagination.currentPage=1;
loadTransactions();
};
vm.clearFilter=function(){
vm.searchTerm='';
vm.filters={startDate:null,endDate:null,cardId:null,category:null};
vm.pagination.currentPage=1;
loadTransactions();
};
vm.changePage=function(page){
if(page>=1&&page<=vm.pagination.totalPages){
vm.pagination.currentPage=page;
loadTransactions();
}
};
vm.toggleGroupByCard=function(){
vm.groupByCard=!vm.groupByCard;
if(vm.groupByCard){
groupTransactionsByCard();
}
};
creditCardService.getCards('user123').then(function(cards){
vm.cards=cards;
}).catch(function(error){
console.error('Failed to load cards:',error);
});
loadTransactions();
}]);
})();