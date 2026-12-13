(function(){
'use strict';
angular.module('dashboardKpiModule').service('KpiCalculationService',[function(){
this.computeKPIs=function(cards,transactions){
const monthlySpend=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
const totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.totalLimit||0);},0);
const outstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
const availableCredit=totalCreditLimit-outstandingAmount;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount};
};
}]);
})();