(function(){
'use strict';
angular.module('transactionModule').controller('TransactionListController',['$scope','TransactionDataService','SearchFilterService',function($scope,TransactionDataService,SearchFilterService){
var vm=this;
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.pagination={currentPage:1,pageSize:20,totalRecords:0};
vm.filters={cardId:'',startDate:'',endDate:'',merchantName:'',category:'',minAmount:null,maxAmount:null};
vm.categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function loadTransactions(){
vm.loading=true;
TransactionDataService.fetchTransactions(vm.pagination.currentPage,vm.pagination.pageSize).then(function(transactions){
vm.transactions=transactions;
$scope.transactions=transactions;
vm.pagination.totalRecords=transactions.length;
vm.loading=false;
},function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}
vm.applySearch=function(){
vm.loading=true;
SearchFilterService.executeSearch(vm.filters).then(function(results){
vm.transactions=results;
vm.pagination.totalRecords=results.length;
vm.loading=false;
},function(error){
vm.error='Search failed';
vm.loading=false;
});
};
vm.clearFilters=function(){
vm.filters={cardId:'',startDate:'',endDate:'',merchantName:'',category:'',minAmount:null,maxAmount:null};
loadTransactions();
};
vm.nextPage=function(){
if(vm.pagination.currentPage*vm.pagination.pageSize<vm.pagination.totalRecords){
vm.pagination.currentPage++;
loadTransactions();
}
};
vm.prevPage=function(){
if(vm.pagination.currentPage>1){
vm.pagination.currentPage--;
loadTransactions();
}
};
loadTransactions();
}]);
})();