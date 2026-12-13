(function(){
'use strict';
angular.module('app.dashboard')
.service('KPIAggregationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
var self=this;
self.getKPIs=function(userId){
return CreditCardDataFactory.getCardsSummary(userId).then(function(cards){
var kpi={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0,lastUpdated:new Date()};
angular.forEach(cards,function(card){
kpi.monthlySpend+=card.currentMonthSpend||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.availableCredit+=card.availableCredit||0;
kpi.outstandingAmount+=card.outstandingAmount||0;
});
return kpi;
});
};
}]);
})();