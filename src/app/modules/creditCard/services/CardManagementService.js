(function(){
'use strict';
angular.module('creditCardModule').service('CardManagementService',['ApiGatewayFactory','CardUtilizationService','$q','$interval',function(ApiGatewayFactory,CardUtilizationService,$q,$interval){
var self=this;
self.cachedCards=null;
self.cacheTimestamp=null;
var CACHE_DURATION=300000;
self.getAllCards=function(forceRefresh){
if(!forceRefresh&&self.cachedCards&&self.cacheTimestamp&&(Date.now()-self.cacheTimestamp<CACHE_DURATION)){
return $q.resolve(self.cachedCards);
}
return ApiGatewayFactory.getCards().then(function(cards){
var enrichedCards=cards.map(function(card){
var utilization=CardUtilizationService.calculateUtilization(card.outstandingAmount,card.creditLimit);
return angular.extend({},card,{
availableCredit:card.creditLimit-card.outstandingAmount,
utilizationRate:utilization
});
});
self.cachedCards=enrichedCards;
self.cacheTimestamp=Date.now();
return enrichedCards;
});
};
self.startAutoRefresh=function(){
$interval(function(){
self.getAllCards(true);
},300000);
};
}]);
})();