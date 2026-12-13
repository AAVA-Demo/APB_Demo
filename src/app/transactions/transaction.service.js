(function(){
'use strict';
angular.module('transactionManagement').service('TransactionService',TransactionService);
TransactionService.$inject=['TransactionDataFactory','$q'];
function TransactionService(TransactionDataFactory,$q){
var self=this;
self.getTransactions=function(page,limit){
return TransactionDataFactory.fetchTransactions(page,limit);
};
self.filterByCard=function(transactions,cardId){
if(!cardId || cardId==='all'){
return transactions;
}
return transactions.filter(function(txn){
return txn.cardId===cardId;
});
};
}
})();