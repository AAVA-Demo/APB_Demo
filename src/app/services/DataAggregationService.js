(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.getKPIs=function(){
var deferred=$q.defer();
CreditCardDataFactory.getAllCardsData().then(function(cardsData){
var kpi={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date(),
cardCount:cardsData.length
};
cardsData.forEach(function(card){
kpi.monthlySpend+=card.currentMonthSpend||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.availableCredit+=card.availableCredit||0;
kpi.outstandingAmount+=card.outstandingBalance||0;
});
deferred.resolve(kpi);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();