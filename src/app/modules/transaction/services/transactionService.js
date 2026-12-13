(function(){
'use strict';
angular.module('transaction').service('transactionService',['transactionDataFactory','kpiIntegrationService','authFactory','$q',TransactionService]);
function TransactionService(transactionDataFactory,kpiIntegrationService,authFactory,$q){
var self=this;
self.getTransactions=function(filters,pageNumber,pageSize){
var deferred=$q.defer();
var token=authFactory.getToken();
if(!token){
deferred.reject({message:'Authentication required'});
return deferred.promise;
}
transactionDataFactory.fetchTransactions(filters,pageNumber,pageSize,token).then(function(response){
kpiIntegrationService.notifyTransactionUpdate();
deferred.resolve(response);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.getTransactionById=function(transactionId){
var deferred=$q.defer();
var token=authFactory.getToken();
if(!token){
deferred.reject({message:'Authentication required'});
return deferred.promise;
}
transactionDataFactory.fetchTransactionById(transactionId,token).then(function(transaction){
deferred.resolve(transaction);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}
})();