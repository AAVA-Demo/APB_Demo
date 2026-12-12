(function(){
'use strict';
angular.module('creditCardApp').factory('KPICalculator',[function(){
return{
computeKPIs:function(cards){
var kpis={
monthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
lastUpdated:new Date()
};
cards.forEach(function(card){
kpis.monthlySpend+=card.currentMonthSpend||0;
kpis.totalCreditLimit+=card.totalLimit||0;
kpis.totalAvailableCredit+=card.availableCredit||0;
kpis.totalOutstanding+=card.outstandingAmount||0;
});
kpis.monthlySpend=parseFloat(kpis.monthlySpend.toFixed(2));
kpis.totalCreditLimit=parseFloat(kpis.totalCreditLimit.toFixed(2));
kpis.totalAvailableCredit=parseFloat(kpis.totalAvailableCredit.toFixed(2));
kpis.totalOutstanding=parseFloat(kpis.totalOutstanding.toFixed(2));
return kpis;
}
};
}]);
})();