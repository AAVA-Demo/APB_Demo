(function(){
'use strict';
angular.module('creditCardApp').service('KPIService',[function(){
this.calculateKPIs=function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0};
}
const kpis=cards.reduce(function(acc,card){
return{
totalMonthlySpend:acc.totalMonthlySpend+(card.monthlySpend||0),
totalCreditLimit:acc.totalCreditLimit+(card.creditLimit||0),
totalAvailableCredit:acc.totalAvailableCredit+(card.availableCredit||0),
totalOutstanding:acc.totalOutstanding+(card.outstandingAmount||0)
};
},{totalMonthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstanding:0});
return kpis;
};
}]);
})();