(function(){
'use strict';
angular.module('creditCardApp').service('MultiCardService',['$http','$q','MockDataService',function($http,$q,MockDataService){
var self=this;
var cards=[];
var selectedCardId=null;
self.getAllCards=function(){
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
}]);
})();