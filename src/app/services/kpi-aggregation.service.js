(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataFactory','$q','$timeout',function(CreditCardDataFactory,$q,$timeout){
var vm=this;
vm.cachedKPIs=null;
vm.cacheTimestamp=null;
var CACHE_DURATION=30000;
vm.getKPIs=function(userId){
var deferred=$q.defer();
var now=Date.now();
if(vm.cachedKPIs&&vm.cacheTimestamp&&(now-vm.cacheTimestamp<CACHE_DURATION)){
deferred.resolve(vm.cachedKPIs);
return deferred.promise;
}
CreditCardDataFactory.fetchAllCards(userId).then(function(cards){
var kpis=vm.aggregateKPIs(cards,userId);
vm.cachedKPIs=kpis;
vm.cacheTimestamp=Date.now();
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
vm.aggregateKPIs=function(cards,userId){
var totalCreditLimit=0;
var totalCurrentBalance=0;
var totalAvailableCredit=0;
var monthlySpend=0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
totalCurrentBalance+=card.currentBalance||0;
totalAvailableCredit+=card.availableCredit||0;
monthlySpend+=card.monthlySpend||0;
});
return{userId:userId,monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:totalAvailableCredit,outstandingAmount:totalCurrentBalance,lastUpdated:new Date(),cardCount:cards.length};
};
vm.clearCache=function(){
vm.cachedKPIs=null;
vm.cacheTimestamp=null;
};
}]);
})();