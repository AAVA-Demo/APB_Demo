(function(){
'use strict';
angular.module('transactionManagement').service('TransactionService',TransactionService);
TransactionService.$inject=['TransactionDataService','TransactionFilterFactory'];
function TransactionService(TransactionDataService,TransactionFilterFactory){
this.getTransactions=function(filters,pagination){
return TransactionDataService.fetchTransactions(filters,pagination).then(function(response){
let transactions=response.transactions;
if(filters){
transactions=TransactionFilterFactory.applyFilters(transactions,filters);
}
return{transactions:transactions,totalCount:response.totalCount};
});
};
this.getTransactionDetail=function(transactionId){
return TransactionDataService.fetchTransactionDetail(transactionId);
};
}
})();