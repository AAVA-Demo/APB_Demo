(function(){
'use strict';
angular.module('creditCardApp').service('KPICalculationService',[function(){
this.calculateKPIs=function(cardSummary){
let monthlySpend=0,totalCreditLimit=0,availableCredit=0,outstandingAmount=0;
if(cardSummary&&cardSummary.cards){
cardSummary.cards.forEach(function(card){
monthlySpend+=card.monthlyTransactionTotal||0;
totalCreditLimit+=card.creditLimit||0;
outstandingAmount+=card.currentBalance||0;
});
availableCredit=totalCreditLimit-outstandingAmount;
}
return{
monthlySpend:monthlySpend,
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastRefreshed:new Date()
};
};
}]);
})();