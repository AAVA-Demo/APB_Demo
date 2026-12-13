(function(){
'use strict';
angular.module('creditCardApp.dashboard').service('KPICalculationService',['CreditCardDataFactory','$q',function(CreditCardDataFactory,$q){
this.refreshKPIs=function(){
const deferred=$q.defer();
CreditCardDataFactory.fetchAllCardData().then(function(data){
const kpis={
monthlySpend:data.monthlySpend||0,
totalCreditLimit:data.totalCreditLimit||0,
availableCredit:data.availableCredit||0,
outstandingAmount:data.outstandingAmount||0,
creditUtilization:data.totalCreditLimit>0?((data.outstandingAmount/data.totalCreditLimit)*100).toFixed(2):0,
lastUpdated:new Date()
};
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();