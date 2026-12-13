(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['CardAggregationFactory','$q',function(CardAggregationFactory,$q){
var vm=this;
var selectedCard=null;
var cardsCache=null;
var cacheTime=null;
var TTL=120000;
vm.getAllCards=function(){
var deferred=$q.defer();
if(cardsCache&&cacheTime&&(Date.now()-cacheTime<TTL)){
deferred.resolve(cardsCache);
return deferred.promise;
}
CardAggregationFactory.fetchAllCards().then(function(cards){
cardsCache=cards;
cacheTime=Date.now();
deferred.resolve(cards);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardById=function(cardId){
var deferred=$q.defer();
CardAggregationFactory.fetchCardById(cardId).then(function(card){
selectedCard=card;
deferred.resolve(card);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.getCardSpendAnalysis=function(cardId){
var deferred=$q.defer();
CardAggregationFactory.fetchCardSpendAnalysis(cardId).then(function(analysis){
deferred.resolve(analysis);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.selectCard=function(cardId){
selectedCard=cardId;
};
vm.getSelectedCard=function(){
return selectedCard;
};
}]);
})();