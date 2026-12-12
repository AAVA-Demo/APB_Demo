(function(){
'use strict';
angular.module('creditCardApp')
.service('kpiAggregationService',[function(){
var self=this;
self.computeKPIs=function(cards){
var kpi={
monthlySpend:0,
totalCreditLimit:0,
totalAvailableCredit:0,
totalOutstanding:0,
lastRefresh:new Date()
};
if(!cards||!cards.length){
return kpi;
}
angular.forEach(cards,function(card){
kpi.monthlySpend+=card.balance||0;
kpi.totalCreditLimit+=card.creditLimit||0;
kpi.totalAvailableCredit+=card.availableCredit||0;
kpi.totalOutstanding+=card.outstandingAmount||0;
});
return kpi;
};
}]);
})();