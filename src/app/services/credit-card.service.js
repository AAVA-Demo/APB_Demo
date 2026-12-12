(function(){
'use strict';
angular.module('creditCardApp').service('CreditCardService',['CreditCardDataService','$q','$cacheFactory',function(CreditCardDataService,$q,$cacheFactory){
const cache=$cacheFactory('creditCardCache');
const CACHE_KEY='allCards';
const CACHE_TTL=300000;
this.getAllCards=function(userId){
const cached=cache.get(CACHE_KEY);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return CreditCardDataService.fetchCards(userId).then(function(cards){
cache.put(CACHE_KEY,{data:cards,timestamp:Date.now()});
return cards;
});
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();