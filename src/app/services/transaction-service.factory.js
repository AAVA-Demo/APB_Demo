(function(){
'use strict';
angular.module('creditCard.multiManagement').factory('TransactionServiceFactory',TransactionServiceFactory);
TransactionServiceFactory.$inject=['$http','$q'];
function TransactionServiceFactory($http,$q){
return{getCardTransactions:getCardTransactions};
function getCardTransactions(cardId){
const deferred=$q.defer();
const mockData=[{transactionId:'t1',cardId:cardId,amount:1500,date:new Date(),merchantName:'Store A'},{transactionId:'t2',cardId:cardId,amount:2300,date:new Date(),merchantName:'Store B'}];
setTimeout(()=>deferred.resolve(mockData),80);
return deferred.promise;
}
}
})();