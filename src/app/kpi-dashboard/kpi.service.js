(function(){
'use strict';
angular.module('kpiDashboardModule').service('KPIService',['CreditCardAPIFactory','$q',function(CreditCardAPIFactory,$q){
var vm=this;
vm.getKPIs=function(){
var deferred=$q.defer();
CreditCardAPIFactory.fetchCardsSummary().then(function(summaries){
var kpiData=summaries.reduce(function(acc,summary){
acc.monthlySpend+=summary.monthlySpend||0;
acc.totalCreditLimit+=summary.creditLimit||0;
acc.availableCredit+=summary.availableCredit||0;
acc.outstandingAmount+=summary.outstanding||0;
return acc;
},{
monthlySpend:0,
totalCreditLimit:0,
availableCredit:0,
outstandingAmount:0,
lastUpdated:new Date()
});
deferred.resolve(kpiData);
}).catch(function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();