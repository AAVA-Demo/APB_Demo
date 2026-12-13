(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',[function(){
const self=this;
self.calculateKpis=function(cards){
if(!cards||!Array.isArray(cards)||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,lastUpdated:new Date()};
}
const kpis=cards.reduce(function(acc,card){
acc.totalMonthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.totalAvailableCredit+=(card.availableCredit||0);
acc.totalOutstandingAmount+=(card.outstandingAmount||0);
return acc;
},{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0});
kpis.lastUpdated=new Date();
return kpis;
};
}]);
})();