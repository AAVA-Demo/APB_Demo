(function(){
'use strict';
angular.module('dashboardModule').service('KPIManagementService',['DataAggregationFactory','$q',function(DataAggregationFactory,$q){
var self=this;
self.loadKPIs=function(){
return DataAggregationFactory.aggregateCardData().then(function(data){
var totalSpend=0,totalLimit=0,totalAvailable=0,totalOutstanding=0;
data.forEach(function(card){
totalSpend+=card.monthlySpend||0;
totalLimit+=card.creditLimit||0;
totalAvailable+=card.availableCredit||0;
totalOutstanding+=card.outstandingAmount||0;
});
var utilization=totalLimit>0?(totalOutstanding/totalLimit)*100:0;
return{monthlySpend:totalSpend,totalCreditLimit:totalLimit,availableCredit:totalAvailable,outstandingAmount:totalOutstanding,creditUtilization:utilization,lastUpdated:new Date()};
});
};
}]);
})();