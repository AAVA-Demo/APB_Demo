(function(){
'use strict';
angular.module('creditCardDashboard').service('DashboardService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
this.getKPIs=function(){
return CreditCardDataFactory.fetchCardData().then(function(cards){
var monthlySpend=cards.reduce(function(sum,c){return sum+(c.balance*0.3);},0);
var totalCreditLimit=cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
var outstandingAmount=cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
var availableCredit=totalCreditLimit-outstandingAmount;
return{
monthlySpend:monthlySpend.toFixed(2),
totalCreditLimit:totalCreditLimit,
availableCredit:availableCredit,
outstandingAmount:outstandingAmount,
lastUpdated:new Date()
};
});
};
}]);
})();