(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['TransactionDataFactory','$q','$filter',function(TransactionDataFactory,$q,$filter){
var vm=this;
vm.getTransactions=function(userId,filters,pagination){
return TransactionDataFactory.fetchTransactions(userId,filters,pagination).then(function(result){
if(filters&&filters.searchText){
var filtered=$filter('transactionFilter')(result.transactions,filters.searchText);
result.transactions=filtered;
result.totalCount=filtered.length;
}
return result;
});
};
}]);
})();