(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',[function(){
this.calculateKpis=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,utilizationPercentage:0};
}
const totalMonthlySpend=cards.reduce((sum,card)=>sum+card.monthlySpend,0);
const totalCreditLimit=cards.reduce((sum,card)=>sum+card.creditLimit,0);
const totalAvailableCredit=cards.reduce((sum,card)=>sum+card.availableCredit,0);
const totalOutstandingAmount=cards.reduce((sum,card)=>sum+card.outstandingAmount,0);
const utilizationPercentage=totalCreditLimit>0?(totalOutstandingAmount/totalCreditLimit*100).toFixed(2):0;
return{totalMonthlySpend,totalCreditLimit,totalAvailableCredit,totalOutstandingAmount,utilizationPercentage};
};
}]);
})();