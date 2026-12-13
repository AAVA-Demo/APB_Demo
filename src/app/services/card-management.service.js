(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',['CardDataAPIService','SpendAnalysisFactory','$q',function(CardDataAPIService,SpendAnalysisFactory,$q){
var selectedCard=null;
this.getAllCards=function(){
var deferred=$q.defer();
CardDataAPIService.fetchCards().then(function(cards){
var promises=cards.map(function(card){
return SpendAnalysisFactory.calculateCardSpend(card.cardId).then(function(spend){
card.spendData=spend;
return card;
});
});
$q.all(promises).then(function(cardsWithSpend){
deferred.resolve(cardsWithSpend);
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getCardById=function(cardId){
var deferred=$q.defer();
CardDataAPIService.getCardById(cardId).then(function(card){
SpendAnalysisFactory.calculateCardSpend(cardId).then(function(spend){
card.spendData=spend;
deferred.resolve(card);
});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.setSelectedCard=function(card){
selectedCard=card;
};
this.getSelectedCard=function(){
return selectedCard;
};
}]);
})();