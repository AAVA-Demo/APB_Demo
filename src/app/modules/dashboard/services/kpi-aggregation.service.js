(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('KPIAggregationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
const self=this;
self.fetchKPIs=function(){
const deferred=$q.defer();
CreditCardDataFactory.getAllCardsData().then(function(cards){
const kpis={
monthlySpend:cards.reduce((sum,c)=>sum+c.currentMonthSpend,0),
totalCreditLimit:cards.reduce((sum,c)=>sum+c.creditLimit,0),
availableCredit:cards.reduce((sum,c)=>sum+(c.creditLimit-c.balance),0),
outstandingAmount:cards.reduce((sum,c)=>sum+c.balance,0),
lastRefreshed:new Date()
};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();