(function(){
'use strict';
angular.module('multiCardModule').service('CardDataService',['CardManagementApiService','CardCacheFactory','$q',function(CardManagementApiService,CardCacheFactory,$q){
var self=this;
self.loadAllCards=function(){
var cacheKey='userCards';
var cached=CardCacheFactory.get(cacheKey);
if(cached){return $q.resolve(cached);}
return CardManagementApiService.fetchUserCards().then(function(cards){
CardCacheFactory.put(cacheKey,cards);
return cards;
});
};
}]);
})();