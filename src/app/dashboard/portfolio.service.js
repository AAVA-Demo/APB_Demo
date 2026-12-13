(function(){
'use strict';
angular.module('dashboardModule').service('PortfolioService',['CardAggregationFactory','$q',function(CardAggregationFactory,$q){
var vm=this;
var cache=null;
var cacheTime=null;
var TTL=60000;
vm.getPortfolioKPIs=function(){
var deferred=$q.defer();
if(cache&&cacheTime&&(Date.now()-cacheTime<TTL)){
deferred.resolve(cache);
return deferred.promise;
}
CardAggregationFactory.fetchAllCards().then(function(cards){
var kpis={
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
totalMonthlySpend:0,
cardCount:cards.length
};
kpis=cards.reduce(function(acc,card){
acc.totalCreditLimit+=card.creditLimit||0;
acc.totalAvailableCredit+=card.availableCredit||0;
acc.totalOutstanding+=card.outstandingAmount||0;
acc.totalMonthlySpend+=card.monthlySpend||0;
return acc;
},kpis);
cache={kpis:kpis,cards:cards};
cacheTime=Date.now();
deferred.resolve(cache);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();