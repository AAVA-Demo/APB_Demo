(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',[function(){
var self=this;
self.calculateKPIs=function(creditCardData){
var kpis={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
if(!creditCardData||!creditCardData.length){return kpis}
creditCardData.forEach(function(card){
kpis.monthlySpend+=(card.monthlySpend||0);
kpis.totalCreditLimit+=(card.creditLimit||0);
kpis.availableCredit+=(card.availableCredit||0);
kpis.outstandingAmount+=(card.outstandingAmount||0);
});
return kpis;
};
}]);
})();