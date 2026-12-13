(function(){
'use strict';
angular.module('creditCardApp').factory('KPICalculationFactory',[function(){
return{calculateKPIs:function(cards,transactions){
var kpi={monthlySpend:0,totalCreditLimit:0,totalAvailableCredit:0,totalOutstandingAmount:0,creditUtilization:0,cardCount:cards.length,lastUpdated:new Date()};
cards.forEach(function(card){
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.totalOutstandingAmount+=card.outstandingAmount||0;
kpi.totalAvailableCredit+=card.availableCredit||0;
});
transactions.forEach(function(txn){
kpi.monthlySpend+=txn.amount||0;
});
if(kpi.totalCreditLimit>0){
kpi.creditUtilization=((kpi.totalOutstandingAmount/kpi.totalCreditLimit)*100).toFixed(2);
}
return kpi;
}};
}]);
})();