(function(){
'use strict';
angular.module('creditCardApp').service('KpiCalculationService',[function(){
this.calculateKpis=function(cards,summary){
var totalLimit=0,availCredit=0,outstanding=0;
angular.forEach(cards,function(c){
totalLimit+=c.creditLimit||0;
availCredit+=c.availableCredit||0;
outstanding+=c.outstandingBalance||0;
});
var utilization=totalLimit>0?((outstanding/totalLimit)*100).toFixed(2):0;
return{
monthlySpend:summary.currentMonthSpend||0,
totalCreditLimit:totalLimit,
availableCredit:availCredit,
outstandingAmount:outstanding,
creditUtilization:parseFloat(utilization),
cardCount:cards.length,
lastUpdated:new Date().toISOString()
};
};
}]);
})();