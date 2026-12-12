(function(){
'use strict';
angular.module('analyticsModule').controller('TransactionListController',['$scope','TransactionService',function($scope,TransactionService){
var vm=this;
vm.transactions=[];
vm.currentPage=1;
vm.pageSize=50;
vm.pagedTransactions=[];
function updatePaging(){
var start=(vm.currentPage-1)*vm.pageSize;
var end=start+vm.pageSize;
vm.pagedTransactions=vm.transactions.slice(start,end);
}
vm.nextPage=function(){
if(vm.currentPage*vm.pageSize<vm.transactions.length){
vm.currentPage++;
updatePaging();
}
};
vm.prevPage=function(){
if(vm.currentPage>1){
vm.currentPage--;
updatePaging();
}
};
$scope.$watch('vm.transactions',function(newVal){
if(newVal){
updatePaging();
}
});
}]);
})();