(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CreditCardDataRepository','TransactionDataService','AnalyticsEngineService','$q',function(CreditCardDataRepository,TransactionDataService,AnalyticsEngineService,$q){
var self=this;
self.getAllCards=function(userId){
var deferred=$q.defer();
CreditCardDataRepository.getCards(userId).then(function(cards){
var promises=cards.map(function(card){
return TransactionDataService.getCardTransactions(card.cardId).then(function(transactions){
var performance=AnalyticsEngineService.analyzeCardPerformance(transactions);
card.monthlySpend=performance.monthlySpend;
card.utilizationRate=card.creditLimit>0?((card.currentBalance/card.creditLimit)*100).toFixed(2):0;
card.performance=performance;
return card;
});
});
$q.all(promises).then(function(enrichedCards){deferred.resolve(enrichedCards);},function(error){deferred.reject(error);});
},function(error){deferred.reject(error);});
return deferred.promise;
};
}]);
})();