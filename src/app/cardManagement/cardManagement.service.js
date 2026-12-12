(function(){
'use strict';
angular.module('cardManagement').service('CardManagementService',['CardRepositoryFactory','SpendAnalysisService','$q',function(CardRepositoryFactory,SpendAnalysisService,$q){
var cache={};
var cacheTTL=300000;
this.getUserCards=function(userId){
var now=Date.now();
if(cache[userId]&&(now-cache[userId].timestamp)<cacheTTL){
var deferred=$q.defer();
deferred.resolve(cache[userId].data);
return deferred.promise;
}
return CardRepositoryFactory.fetchCards(userId).then(function(cards){
var spendSummaries=SpendAnalysisService.calculateSpend(cards);
var enrichedCards=cards.map(function(card){
var summary=spendSummaries.find(function(s){return s.cardId===card.cardId;});
return angular.extend({},card,{spendSummary:summary});
});
cache[userId]={data:enrichedCards,timestamp:now};
return enrichedCards;
});
};
}]);
})();