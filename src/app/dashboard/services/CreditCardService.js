(function(){
'use strict';
angular.module('creditCardDashboard').service('CreditCardService',['ApiService','CacheService','$q',function(ApiService,CacheService,$q){
var vm=this;
vm.getAllCards=function(){
var cacheKey='allCards';
if(CacheService.isValid(cacheKey)){
return $q.resolve(CacheService.get(cacheKey).data);
}
return ApiService.get('/cards').then(function(cards){
CacheService.put(cacheKey,cards,30000);
return cards;
});
};
vm.getTotalCreditLimit=function(cards){
return cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
};
vm.getTotalAvailableCredit=function(cards){
return cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
};
vm.getTotalOutstanding=function(cards){
return cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
};
}]);
})();