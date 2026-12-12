(function(){
'use strict';
angular.module('creditCardApp').service('KPIAggregationService',['CreditCardAPIService','$q',function(CreditCardAPIService,$q){
const self=this;
self.getKPIData=function(){
const deferred=$q.defer();
CreditCardAPIService.fetchAllCards().then(function(response){
const cards=response.data;
const kpiData={
monthlySpend:cards.reduce((sum,c)=>sum+c.currentMonthSpend,0),
totalCreditLimit:cards.reduce((sum,c)=>sum+c.cardLimit,0),
availableCredit:cards.reduce((sum,c)=>sum+c.availableCredit,0),
outstandingAmount:cards.reduce((sum,c)=>sum+c.outstandingBalance,0),
lastUpdated:new Date()
};
deferred.resolve(kpiData);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();