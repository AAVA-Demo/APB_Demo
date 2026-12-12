(function(){
'use strict';
angular.module('creditCardApp').service('CardDetailsService',['CardAPIService','UserProfileService','$q','$cacheFactory',function(CardAPIService,UserProfileService,$q,$cacheFactory){
const self=this;
const cache=$cacheFactory('cardDetailsCache');
self.getUserCards=function(){
const cached=cache.get('userCards');
if(cached){return $q.resolve(cached);}
const deferred=$q.defer();
UserProfileService.getUserProfile().then(function(profile){
return CardAPIService.fetchCardDetails(profile.cardIds);
}).then(function(response){
cache.put('userCards',response.data);
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.getCardSpendSummary=function(cardId){
const cacheKey='cardSpend_'+cardId;
const cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
const deferred=$q.defer();
CardAPIService.fetchCardSpend(cardId).then(function(response){
cache.put(cacheKey,response.data);
deferred.resolve(response.data);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();