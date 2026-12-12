(function(){
'use strict';
angular.module('creditCardDashboard').factory('KpiCalculatorFactory',KpiCalculatorFactory);
function KpiCalculatorFactory(){
return{
calculateDashboardKpis:function(cards){
if(!cards||cards.length===0){
return{totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0,totalMonthlySpend:0,cardCount:0};
}
const totalCreditLimit=cards.reduce(function(sum,card){return sum+card.creditLimit;},0);
const totalAvailableCredit=cards.reduce(function(sum,card){return sum+card.availableCredit;},0);
const totalOutstanding=cards.reduce(function(sum,card){return sum+card.outstandingAmount;},0);
const totalMonthlySpend=cards.reduce(function(sum,card){return sum+card.monthlySpend;},0);
return{totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstanding:totalOutstanding,totalMonthlySpend:totalMonthlySpend,cardCount:cards.length};
}
};
}
})();