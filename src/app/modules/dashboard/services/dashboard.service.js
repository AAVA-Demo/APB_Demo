(function(){
'use strict';
angular.module('creditCardApp.dashboard')
.service('DashboardService',['$q','CreditCardDataFactory',function($q,CreditCardDataFactory){
this.loadDashboardKPIs=function(){
return CreditCardDataFactory.getAllCardSummaries().then(function(cardSummaries){
var kpis={
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date()
};
if(cardSummaries&&cardSummaries.length>0){
kpis=cardSummaries.reduce(function(acc,card){
acc.monthlySpend+=card.monthlySpend||0;
acc.totalCreditLimit+=card.creditLimit||0;
acc.availableCredit+=card.availableCredit||0;
acc.outstandingAmount+=card.currentBalance||0;
return acc;
},kpis);
}
return kpis;
});
};
}]);
})();