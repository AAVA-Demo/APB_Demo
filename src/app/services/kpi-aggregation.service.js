(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',[function(){
this.aggregateKPIs=function(cards){
if(!cards||!Array.isArray(cards)||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date().toISOString()};
}
const aggregated=cards.reduce((acc,card)=>{
acc.monthlySpend+=(card.monthlySpend||0);
acc.totalCreditLimit+=(card.creditLimit||0);
acc.availableCredit+=(card.availableCredit||0);
acc.outstandingAmount+=(card.outstandingAmount||0);
return acc;
},{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0});
aggregated.lastUpdated=new Date().toISOString();
return aggregated;
};
}]);
})();