(function(){
'use strict';
angular.module('creditCardApp').factory('KPICalculator',[function(){
function computeKPIs(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,creditUtilizationRate:0,cardCount:0};
}
var totalMonthlySpend=cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
var totalCreditLimit=cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
var totalAvailableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
var totalOutstandingAmount=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
var creditUtilizationRate=totalCreditLimit>0?(totalOutstandingAmount/totalCreditLimit)*100:0;
return{totalMonthlySpend:totalMonthlySpend,totalCreditLimit:totalCreditLimit,totalAvailableCredit:totalAvailableCredit,totalOutstandingAmount:totalOutstandingAmount,creditUtilizationRate:creditUtilizationRate.toFixed(2),cardCount:cards.length};
}
function calculateTotalCreditLimit(cards){
return cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0);
}
function calculateTotalOutstanding(cards){
return cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
}
function calculateKPIs(cards){
return computeKPIs(cards);
}
return{computeKPIs:computeKPIs,calculateTotalCreditLimit:calculateTotalCreditLimit,calculateTotalOutstanding:calculateTotalOutstanding,calculateKPIs:calculateKPIs};
}]);
})();