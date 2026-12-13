(function(){
'use strict';
angular.module('creditCardApp').service('CardService',['$http','$q','AuthFactory','MockDataService',function($http,$q,AuthFactory,MockDataService){
var self=this;
var cards=[];
var selectedCardId=null;
self.getUserCards=function(){
var deferred=$q.defer();
setTimeout(function(){
cards=MockDataService.getUserCards();
deferred.resolve(cards);
},500);
return deferred.promise;
};
self.selectCard=function(cardId){
selectedCardId=cardId;
};
self.getSelectedCard=function(){
if(!selectedCardId)return null;
return cards.find(function(card){return card.cardId===selectedCardId;});
};
self.getCardById=function(cardId){
return cards.find(function(card){return card.cardId===cardId;});
};
}]);
})();