(function(){
'use strict';
angular.module('creditCardApp').service('CardRepositoryService',['ApiGatewayService','$cacheFactory',function(ApiGatewayService,$cacheFactory){
var cache=$cacheFactory('cardCache');
this.fetchUserCards=function(userId){
var cacheKey='cards_'+userId;
var cached=cache.get(cacheKey);
if(cached){
return Promise.resolve({data:cached});
}
return ApiGatewayService.getAllCards().then(function(response){
cache.put(cacheKey,response.data);
return response;
});
};
this.fetchCardById=function(cardId){
return ApiGatewayService.getCardById(cardId);
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();