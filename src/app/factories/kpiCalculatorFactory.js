(function(){
'use strict';
angular.module('creditCardApp').factory('kpiCalculatorFactory',[function(){
return{
calculateKPIs:function(cards,summary){
var totalCreditLimit=0;
var totalCurrentBalance=0;
var availableCredit=0;
cards.forEach(function(card){
totalCreditLimit+=card.creditLimit;
totalCurrentBalance+=card.currentBalance;
availableCredit+=card.availableCredit;
});
return new KPIModel(summary.monthlySpend||0,totalCreditLimit,availableCredit,totalCurrentBalance);
}
};
}]);
})();