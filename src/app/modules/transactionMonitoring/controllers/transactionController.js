(function(){
'use strict';
angular.module('transactionMonitoring').controller('TransactionController',['$scope','$filter','TransactionHistoryService','TrendAnalysisService',function($scope,$filter,TransactionHistoryService,TrendAnalysisService){
const vm=this;
vm.transactions=[];
vm.trends=[];
vm.loading=true;
vm.error=null;
vm.sortKey='transactionDate';
vm.reverse=true;
vm.searchText='';
vm.init=function(){
TransactionHistoryService.getTransactions([]).then(function(transactions){
vm.transactions=transactions;
vm.trends=TrendAnalysisService.calculateMonthlyTrends(transactions);
vm.loading=false;
},function(error){
vm.error='Failed to load transaction data. Please try again.';
vm.loading=false;
});
};
vm.retry=function(){
vm.loading=true;
vm.error=null;
TransactionHistoryService.clearCache();
vm.init();
};
vm.sortBy=function(key){
if(vm.sortKey===key){vm.reverse=!vm.reverse;}else{vm.sortKey=key;vm.reverse=false;}
};
vm.filteredTransactions=function(){
let filtered=vm.transactions;
if(vm.searchText){filtered=$filter('filter')(filtered,vm.searchText);}
return $filter('orderBy')(filtered,vm.sortKey,vm.reverse);
};
vm.init();
}]);
})();