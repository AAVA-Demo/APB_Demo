(function(){
'use strict';
angular.module('cardManagementModule').factory('CardManagementService',['CreditCardDataService','$q','$cacheFactory',function(CreditCardDataService,$q,$cacheFactory){
var cache=$cacheFactory('cardCache');
var CACHE_KEY='allCards';
var CACHE_TTL=300000;
var selectedCardId=null;
return{
getAllCards:function(){
var cachedData=cache.get(CACHE_KEY);
if(cachedData&&(new Date().getTime()-cachedData.timestamp<CACHE_TTL)){
var deferred=$q.defer();
deferred.resolve(cachedData.cards);
return deferred.promise;
}
return CreditCardDataService.fetchCards().then(function(cards){
cache.put(CACHE_KEY,{cards:cards,timestamp:new Date().getTime()});
return cards;
});
},
setSelectedCard:function(cardId){
selectedCardId=cardId;
},
getSelectedCard:function(){
return selectedCardId;
},
clearCache:function(){
cache.remove(CACHE_KEY);
}
};
}]);
})();