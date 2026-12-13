(function(){
'use strict';
angular.module('creditCard.transactions').controller('TransactionController',['$scope','TransactionService','NgTableParams','$uibModal',function($scope,TransactionService,NgTableParams,$uibModal){
var vm=this;
vm.transactions=[];
vm.loading=true;
vm.error=null;
vm.filter={cardId:'',category:'',startDate:null,endDate:null,minAmount:null,maxAmount:null,searchText:''};
vm.tableParams=null;
vm.showDetail=function(transaction){
$uibModal.open({templateUrl:'src/app/transactions/transaction-detail-modal.html',controller:'TransactionDetailController',controllerAs:'modal',resolve:{transaction:function(){return transaction;}}});
};
function loadTransactions(){
vm.loading=true;
vm.error=null;
vm.tableParams=new NgTableParams({page:1,count:20},{getData:function(params){
var page=params.page();
var pageSize=params.count();
return TransactionService.getTransactions(vm.filter,page,pageSize).then(function(data){
params.total(data.totalCount);
vm.transactions=data.transactions;
vm.loading=false;
return data.transactions;
},function(error){
vm.error='Failed to load transactions. Please try again.';
vm.loading=false;
return[];
});
}});
}
vm.applyFilter=function(){
loadTransactions();
};
vm.resetFilter=function(){
vm.filter={cardId:'',category:'',startDate:null,endDate:null,minAmount:null,maxAmount:null,searchText:''};
loadTransactions();
};
loadTransactions();
}]).controller('TransactionDetailController',['transaction',function(transaction){
var modal=this;
modal.transaction=transaction;
}]);
})();