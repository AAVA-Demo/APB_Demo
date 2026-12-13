(function(){
'use strict';
angular.module('portfolioModule').factory('KPIAggregationFactory',[function(){
return{calculateKPIs:function(cards){
var totalLimit=0,totalAvailable=0,totalOutstanding=0,totalMonthlySpend=0;
cards.forEach(function(card){
totalLimit+=card.creditLimit||0;
totalAvailable+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
totalMonthlySpend+=card.monthlySpend||0;
});
var utilization=totalLimit>0?(totalOutstanding/totalLimit)*100:0;
return{monthlySpend:totalMonthlySpend,totalCreditLimit:totalLimit,availableCredit:totalAvailable,outstandingAmount:totalOutstanding,creditUtilization:utilization,cardCount:cards.length,lastUpdated:new Date()};
}};
}]);
})();