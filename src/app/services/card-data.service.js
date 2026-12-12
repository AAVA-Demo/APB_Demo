(function(){
'use strict';
angular.module('creditCardApp').service('CardDataService',['$q','$cacheFactory','APIFactory',function($q,$cacheFactory,APIFactory){
const self=this;
const cache=$cacheFactory('cardCache');
const CACHE_TTL=180000;
self.getAllCards=function(){
const cached=cache.get('allCards');
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return APIFactory.get('/cards/all').then(function(response){
const cards=response.cards||[];
cache.put('allCards',{data:cards,timestamp:Date.now()});
return cards;
}).catch(function(error){
const fallback=cache.get('allCards');
if(fallback)return fallback.data;
return $q.reject(error);
});
};
self.getCardDetails=function(cardId){
const cacheKey='card_'+cardId;
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
return APIFactory.get('/cards/'+cardId).then(function(response){
cache.put(cacheKey,{data:response,timestamp:Date.now()});
return response;
}).catch(function(error){
const fallback=cache.get(cacheKey);
if(fallback)return fallback.data;
return $q.reject(error);
});
};
}]);
})();