(function(){
'use strict';
angular.module('creditCard.cardManagement').service('CardRepositoryService',['$cacheFactory',function($cacheFactory){
var cache=$cacheFactory('cardCache');
var self=this;
self.cacheCards=function(cards){
cards.forEach(function(card){
cache.put(card.cardId,card);
});
};
self.getCachedCards=function(cardIds){
var result=[];
cardIds.forEach(function(id){
var card=cache.get(id);
if(card){result.push(card);}
});
return result;
};
}]);
})();