(function(){
'use strict';
angular.module('spendingAnalytics.module').controller('transactionListController',['$scope',function($scope){
var vm=this;
vm.transactions=[];
vm.sortBy='date';
vm.sortReverse=true;
$scope.$on('categorySelected',function(event,data){
if(data.category){
vm.transactions=$scope.$parent.vm.filteredTransactions;
}else{
vm.transactions=$scope.$parent.vm.transactions;
}
});
vm.sort=function(field){
if(vm.sortBy===field){
vm.sortReverse=!vm.sortReverse;
}else{
vm.sortBy=field;
vm.sortReverse=false;
}
};
}]);})();