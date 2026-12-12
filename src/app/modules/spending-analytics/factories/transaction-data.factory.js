(function(){
'use strict';
angular.module('spendingAnalytics').factory('TransactionDataFactory',TransactionDataFactory);
TransactionDataFactory.$inject=['$http','$q','MockDataService'];
function TransactionDataFactory($http,$q,MockDataService){
var cache={};
return{getTransactions:getTransactions};
function getTransactions(cardId){
if(cache[cardId]){
return $q.resolve(cache[cardId]);
}
return MockDataService.getTransactions(cardId).then(function(transactions){
cache[cardId]=transactions;
return transactions;
});
}
}
})();