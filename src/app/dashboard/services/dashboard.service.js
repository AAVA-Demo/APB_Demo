(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('DashboardService',['$q','CreditCardDataFactory',function($q,CreditCardDataFactory){
var cachedKPIs=null;
var lastRefresh=null;
this.loadKPIs=function(userId){
var deferred=$q.defer();
CreditCardDataFactory.getAllCards(userId).then(function(cards){
var kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastRefreshed:new Date()
};
cards.forEach(function(card){
kpis.monthlySpend+=card.monthlySpend||0;
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.availableCredit+=card.availableCredit||0;
kpis.outstandingAmount+=card.outstandingBalance||0;
});
cachedKPIs=kpis;
lastRefresh=new Date();
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.refreshKPIs=function(){
var userId='user123';
return this.loadKPIs(userId);
};
this.getCachedKPIs=function(){
return cachedKPIs;
};
}]);
})();