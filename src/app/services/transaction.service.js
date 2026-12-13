(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','$q',function($http,$q){
var self=this;
var mockSummaries=[{cardId:'card001',monthlySpend:850.25,utilizationPercent:36,transactionCount:15,lastTransactionDate:'2024-01-15T10:30:00Z'},{cardId:'card002',monthlySpend:980.50,utilizationPercent:19,transactionCount:12,lastTransactionDate:'2024-01-14T14:20:00Z'},{cardId:'card003',monthlySpend:620.00,utilizationPercent:22,transactionCount:11,lastTransactionDate:'2024-01-13T09:15:00Z'}];
self.getCardSpendSummaries=function(cardIds){
var filtered=mockSummaries.filter(function(s){return cardIds.indexOf(s.cardId)!==-1;});
return $q.resolve(filtered);
};
}]);
TransactionService.$inject=['$http','$q'];
})();