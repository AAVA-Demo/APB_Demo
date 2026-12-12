(function(){
'use strict';
angular.module('creditCardApp').factory('kpiAggregationService',['creditCardDataService','$q',function(creditCardDataService,$q){
function getKPIs(){
return creditCardDataService.getCardsSummary().then(function(data){
if(data.kpis){return data.kpis;}
var cards=data.cards||[];
var kpis={
monthlySpend:cards.reduce(function(sum,card){return sum+(card.monthlySpend||0);},0),
totalCreditLimit:cards.reduce(function(sum,card){return sum+(card.creditLimit||0);},0),
availableCredit:cards.reduce(function(sum,card){return sum+(card.availableCredit||0);},0),
outstandingAmount:cards.reduce(function(sum,card){return sum+(card.currentBalance||0);},0),
lastUpdated:new Date().toISOString()
};
return kpis;
});
}
return{
getKPIs:getKPIs
};
}]);
})();