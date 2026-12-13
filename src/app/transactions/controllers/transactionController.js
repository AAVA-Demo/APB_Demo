(function(){
'use strict';
angular.module('transactionModule').controller('transactionController',['$scope','$routeParams','transactionDataFactory','transactionFilterService','paginationService',function($scope,$routeParams,transactionDataFactory,transactionFilterService,paginationService){
const vm=this;
vm.transactions=[];
vm.displayedTransactions=[];
vm.selectedTransaction=null;
vm.filterCriteria={cardId:'',startDate:'',endDate:'',merchantName:'',category:'',minAmount:null,maxAmount:null};
vm.currentPage=1;
vm.pageSize=10;
vm.totalPages=0;
vm.loading=true;
vm.error=null;
vm.applyFilters=function(){
const filtered=transactionFilterService.applyFilters(vm.transactions,vm.filterCriteria);
vm.totalPages=paginationService.getTotalPages(filtered.length,vm.pageSize);
vm.currentPage=1;
vm.displayedTransactions=paginationService.paginate(filtered,vm.currentPage,vm.pageSize);
};
vm.changePage=function(page){
if(page<1||page>vm.totalPages)return;
vm.currentPage=page;
const filtered=transactionFilterService.applyFilters(vm.transactions,vm.filterCriteria);
vm.displayedTransactions=paginationService.paginate(filtered,vm.currentPage,vm.pageSize);
};
vm.selectTransaction=function(transactionId){
window.location.href='#!/transactions/'+transactionId;
};
function init(){
if($routeParams.id){
transactionDataFactory.fetchTransactions().then(function(transactions){
vm.selectedTransaction=transactions.find(function(t){return t.id===$routeParams.id;});
vm.loading=false;
if(!vm.selectedTransaction)vm.error='Transaction not found';
}).catch(function(error){
vm.error='Failed to load transaction details';
vm.loading=false;
});
}else{
transactionDataFactory.fetchTransactions().then(function(transactions){
vm.transactions=transactions;
vm.applyFilters();
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load transactions';
vm.loading=false;
});
}
}
init();
}]);
})();