(function(){
'use strict';
angular.module('cardManagementModule').service('CardManagementService',['$http','$cacheFactory','AuthService','ApiGatewayService',function($http,$cacheFactory,AuthService,ApiGatewayService){
var cache=$cacheFactory('cardCache');
this.getAllCards=function(){
var cached=cache.get('allCards');
if(cached){
return Promise.resolve(cached);
}
return ApiGatewayService.get('/cards').then(function(cards){
cache.put('allCards',cards);
return cards;
});
};
this.getCardById=function(cardId){
return ApiGatewayService.get('/cards/'+cardId);
};
}]);
})();