(function(){
'use strict';
angular.module('creditCardApp').controller('TransactionController',['$scope','$routeParams','TransactionManagementService','TransactionDataService','CardMappingService',function($scope,$routeParams,TransactionManagementService,TransactionDataService,CardMappingService){
var vm=this;
vm.transactions=[];
vm.filteredTransactions=[];
vm.selectedTransaction=null;
vm.filter={cardId:'',category:'',dateFrom:'',dateTo:'',searchTerm:''};
vm.sortBy='date';
vm.loading=true;
if($routeParams.transactionId){
TransactionDataService.getTransactionById($routeParams.transactionId).then(function(data){
vm.selectedTransaction=data;
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load transaction details';
});
}else{
TransactionDataService.getTransactions().then(function(data){
return CardMappingService.enrichWithCardNames(data);
}).then(function(enriched){
vm.transactions=TransactionManagementService.sortTransactions(enriched,'date');
vm.filteredTransactions=vm.transactions;
vm.loading=false;
},function(err){
vm.loading=false;
vm.error='Failed to load transactions';
});
}
vm.applyFilter=function(){
vm.filteredTransactions=TransactionManagementService.filterTransactions(vm.transactions,vm.filter);
};
vm.sortTransactions=function(sortBy){
vm.sortBy=sortBy;
vm.filteredTransactions=TransactionManagementService.sortTransactions(vm.filteredTransactions,sortBy);
};
vm.viewDetail=function(txn){
window.location.href='#/transactions/'+txn.transactionId;
};
}]);
})();