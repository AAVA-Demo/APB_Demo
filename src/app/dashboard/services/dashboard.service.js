(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$q','CreditCardDataService','TransactionDataService',function($q,CreditCardDataService,TransactionDataService){
this.getKPIData=function(){
return $q.all({
cardSummary:CreditCardDataService.getCardSummary(),
monthlySpend:TransactionDataService.getMonthlySpend()
}).then(function(results){
const cardSummary=results.cardSummary;
const monthlySpend=results.monthlySpend;
const totalCreditLimit=cardSummary.cards.reduce(function(sum,c){return sum+c.creditLimit;},0);
const availableCredit=cardSummary.cards.reduce(function(sum,c){return sum+c.availableCredit;},0);
const outstandingAmount=cardSummary.cards.reduce(function(sum,c){return sum+c.outstandingAmount;},0);
return{monthlySpend:monthlySpend,totalCreditLimit:totalCreditLimit,availableCredit:availableCredit,outstandingAmount:outstandingAmount,lastUpdated:new Date().toISOString()};
});
};
}]);
})();