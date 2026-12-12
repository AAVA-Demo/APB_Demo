(function(){
'use strict';
angular.module('cardManagement').service('CardTransactionService',['$http','$q',function($http,$q){
var service=this;
service.getCardSpending=function(cardId){
var apiEndpoint='/api/cards/'+cardId+'/transactions';
return $http.get(apiEndpoint).then(function(response){
var transactions=response.data;
var monthlySpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var lastTransaction=transactions.length>0?new Date(Math.max.apply(null,transactions.map(function(t){return new Date(t.date);}))):null;
return{
monthlySpend:monthlySpend,
transactionCount:transactions.length,
lastTransactionDate:lastTransaction
};
}).catch(function(err){
return $q.reject(err);
});
};
}]);
})();