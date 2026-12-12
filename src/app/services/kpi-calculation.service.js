(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',['$q','CreditCardDataFactory',function($q,CreditCardDataFactory){
this.calculateKPIs=function(){
var deferred=$q.defer();
CreditCardDataFactory.getAllCards().then(function(cards){
var kpi={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,lastUpdated:new Date()};
cards.forEach(function(card){
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.totalAvailableCredit+=card.availableCredit||0;
kpi.totalOutstandingAmount+=card.outstandingAmount||0;
var now=new Date();
var cycleStart=new Date(card.billingCycleStart);
var cycleEnd=new Date(card.billingCycleEnd);
if(now>=cycleStart&&now<=cycleEnd){
kpi.monthlySpend+=(card.creditLimit-card.availableCredit)||0;
}
});
deferred.resolve(kpi);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();