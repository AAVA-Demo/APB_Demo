(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',[function(){
this.aggregateKPIs=function(cards){
if(!cards||cards.length===0){
return{monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,lastUpdated:new Date()};
}
const totalCreditLimit=cards.reduce((sum,card)=>sum+card.creditLimit,0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+card.availableCredit,0);
const totalOutstandingAmount=cards.reduce((sum,card)=>sum+card.outstandingAmount,0);
const monthlySpend=cards.reduce((sum,card)=>sum+card.currentBalance,0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstandingAmount:totalOutstandingAmount,lastUpdated:new Date()};
};
}]);
})();