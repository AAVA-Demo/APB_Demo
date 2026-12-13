(function(){
'use strict';
angular.module('creditCardDashboard').factory('KPICalculatorFactory',KPICalculatorFactory);
function KPICalculatorFactory(){
return{
calculateKPIs:function(cards){
if(!cards||cards.length===0){
return{totalMonthlySpend:0,aggregateCreditLimit:0,aggregateAvailableCredit:0,totalOutstanding:0,cardCount:0,lastRefreshed:new Date()};
}
var totalMonthlySpend=cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0);
var aggregateCreditLimit=cards.reduce(function(sum,card){return sum+(card.totalCreditLimit||0);},0);
var aggregateAvailableCredit=cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0);
var totalOutstanding=cards.reduce(function(sum,card){return sum+(card.outstandingAmount||0);},0);
return{totalMonthlySpend:totalMonthlySpend,aggregateCreditLimit:aggregateCreditLimit,aggregateAvailableCredit:aggregateAvailableCredit,totalOutstanding:totalOutstanding,cardCount:cards.length,lastRefreshed:new Date()};
}
};
}
})();