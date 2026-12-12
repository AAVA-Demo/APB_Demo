(function(){
'use strict';
angular.module('creditCardManagementModule').service('CardManagementService',['CardApiFactory','$q',function(CardApiFactory,$q){
var self=this;
var cache={cards:null,timestamp:null,ttl:300000,spending:{}};
self.getAllCards=function(userId){
var now=Date.now();
if(cache.cards&&cache.timestamp&&(now-cache.timestamp)<cache.ttl){
return $q.resolve(cache.cards);
}
return CardApiFactory.fetchUserCards(userId).then(function(cards){
cache.cards=cards;
cache.timestamp=Date.now();
return cards;
});
};
self.getCardById=function(cardId){
if(cache.cards){
var card=cache.cards.find(function(c){return c.cardId===cardId;});
if(card)return $q.resolve(card);
}
return CardApiFactory.fetchCardById(cardId);
};
self.getCardSpending=function(cardId){
if(cache.spending[cardId]){
return $q.resolve(cache.spending[cardId]);
}
return CardApiFactory.fetchCardSpending(cardId).then(function(spending){
cache.spending[cardId]=spending;
return spending;
});
};
self.clearCache=function(){
cache.cards=null;
cache.timestamp=null;
cache.spending={};
};
}]);
})();