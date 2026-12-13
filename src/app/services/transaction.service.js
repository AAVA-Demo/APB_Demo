(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['TransactionApiFactory','$q',function(TransactionApiFactory,$q){
let cachedTransactions=null;
this.getTransactions=function(page,pageSize){
return TransactionApiFactory.fetchTransactions(page,pageSize);
};
this.getTransactionById=function(id){
return TransactionApiFactory.fetchTransactionDetail(id);
};
this.getAllTransactions=function(){
if(cachedTransactions){return $q.resolve(cachedTransactions);}
return TransactionApiFactory.fetchCategorizedTransactions().then(transactions=>{
cachedTransactions=transactions;
return cachedTransactions;
});
};
}]);
})();