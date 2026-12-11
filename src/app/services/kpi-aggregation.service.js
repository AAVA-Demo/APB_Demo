(function(){
'use strict';
angular.module('creditCardApp').factory('KPIAggregationService',[function(){
var service={calculateKPIs:calculateKPIs};
return service;
function calculateKPIs(cards){
var kpiData={monthlySpend:0,totalCreditLimit:0,availableCredit:0,outstandingAmount:0};
if(!cards||cards.length===0)return kpiData;
angular.forEach(cards,function(card){
kpiData.monthlySpend+=card.currentMonthSpend||0;
kpiData.totalCreditLimit+=card.creditLimit||0;
kpiData.availableCredit+=card.availableCredit||0;
kpiData.outstandingAmount+=card.outstandingAmount||0;
});
return kpiData;
}
}]);
})();