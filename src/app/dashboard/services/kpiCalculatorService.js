(function(){
'use strict';
angular.module('dashboardModule').factory('kpiCalculatorService',[function(){
function calculateKPIs(cards){
var now=new Date();
var currentMonth=now.getMonth();
var currentYear=now.getFullYear();
var monthlySpend=0;
var totalCreditLimit=0;
var outstandingAmount=0;
var availableCredit=0;
if(!cards||cards.length===0){return{monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:now};}
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit||0;
outstandingAmount+=card.currentBalance||0;
availableCredit+=(card.availableCredit||0);});
monthlySpend=outstandingAmount;
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:now};}
return{calculateKPIs:calculateKPIs};
}]);
})();