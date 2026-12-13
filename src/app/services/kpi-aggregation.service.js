(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardDataFactory',function(CreditCardDataFactory){
const self=this;
self.getKPIs=function(){
return CreditCardDataFactory.fetchAllCards().then(function(cards){
const kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date()
};
cards.forEach(function(card){
kpis.totalCreditLimit+=card.creditLimit||0;
kpis.outstandingAmount+=card.balance||0;
kpis.availableCredit+=card.availableCredit||0;
kpis.monthlySpend+=card.monthlySpend||0;
});
return kpis;
}).catch(function(error){
console.error('Error aggregating KPIs:',error);
throw error;
});
};
}]);
})();