(function(){
'use strict';
angular.module('dashboardModule')
.service('DashboardService',['CreditCardDataFactory','$q','$cacheFactory',function(CreditCardDataFactory,$q,$cacheFactory){
var cache=$cacheFactory('dashboardCache');
var self=this;
this.loadDashboardData=function(userId){
var cached=cache.get('dashboardData');
if(cached){
return $q.resolve(cached);
}
return CreditCardDataFactory.fetchAllCards(userId).then(function(cards){
var kpi={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
cardCount:cards.length,
lastRefreshed:new Date()
};
angular.forEach(cards,function(card){
kpi.monthlySpend+=card.currentMonthSpend||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.availableCredit+=card.availableCredit||0;
kpi.outstandingAmount+=card.outstandingBalance||0;
});
var result={dashboardKPI:kpi,cards:cards};
cache.put('dashboardData',result);
return result;
});
};
this.clearCache=function(){
cache.removeAll();
};
}]);
})();