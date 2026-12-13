(function(){
'use strict';
angular.module('dashboardModule').factory('KPICalculatorFactory',['CreditCardDataService','$q',function(CreditCardDataService,$q){
return{
calculateKPIs:function(){
var deferred=$q.defer();
$q.all({
kpis:CreditCardDataService.getKPIData(),
summaries:CreditCardDataService.getCardSummaries()
}).then(function(results){
var kpiData=results.kpis;
var summaries=results.summaries;
var computed={
monthlySpend:kpiData.monthlySpend||0,
totalCreditLimit:kpiData.totalCreditLimit||0,
availableCredit:kpiData.availableCredit||0,
outstandingAmount:kpiData.outstandingAmount||0,
cardCount:summaries.length||0,
lastUpdated:new Date()
};
deferred.resolve(computed);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
}
};
}]);
})();