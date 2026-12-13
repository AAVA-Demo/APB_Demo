(function(){
'use strict';
angular.module('creditCard.management').service('CardService',['CardAPIFactory','$q',function(CardAPIFactory,$q){
var self=this;
var cardCache=null;
var cacheTimestamp=null;
var CACHE_DURATION=300000;
self.getAllCards=getAllCards;
self.getCardById=getCardById;
function getAllCards(){
if(cardCache&&cacheTimestamp&&(Date.now()-cacheTimestamp<CACHE_DURATION)){
return $q.resolve(cardCache);
}
return CardAPIFactory.fetchUserCards().then(function(response){
cardCache=response.data.cards||response.data;
cacheTimestamp=Date.now();
return cardCache;
});
}
function getCardById(cardId){
return getAllCards().then(function(cards){
var card=cards.find(function(c){return c.cardId===cardId;});
if(!card){
return $q.reject('Card not found');
}
return CardAPIFactory.fetchCardDetail(cardId).then(function(response){
return angular.extend({},card,response.data);
});
});
}
}]);
})();