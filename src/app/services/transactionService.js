(function(){
'use strict';
angular.module('creditCardApp').service('transactionService',['transactionDataFactory','$q',function(transactionDataFactory,$q){
let cachedTransactions=null;
this.getAllTransactions=function(){
if(cachedTransactions){
return $q.resolve(cachedTransactions);
}
return transactionDataFactory.fetchTransactions().then(function(transactions){
cachedTransactions=transactions;
return transactions;
});
};
this.refreshCache=function(){
cachedTransactions=null;
};
}]);
})();