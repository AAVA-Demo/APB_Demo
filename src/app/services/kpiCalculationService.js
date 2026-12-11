(function(){
'use strict';
angular.module('creditCardApp').service('kpiCalculationService',[function(){
this.calculateKPIs=function(cardData){
if(!cardData||!Array.isArray(cardData)||cardData.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0};
}
const totalMonthlySpend=cardData.reduce((sum,card)=>sum+(card.monthlySpend||0),0);
const totalCreditLimit=cardData.reduce((sum,card)=>sum+(card.creditLimit||0),0);
const totalAvailableCredit=cardData.reduce((sum,card)=>sum+(card.availableCredit||0),0);
const totalOutstandingAmount=cardData.reduce((sum,card)=>sum+(card.outstandingAmount||0),0);
return{totalMonthlySpend,totalCreditLimit,totalAvailableCredit,totalOutstandingAmount};
};
}]);
})();