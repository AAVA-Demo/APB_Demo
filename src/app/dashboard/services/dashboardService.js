(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$q','CreditCardDataFactory','TransactionFactory','KpiModel',function($q,CreditCardDataFactory,TransactionFactory,KpiModel){
var self=this;
var cache={data:null,timestamp:null};
var CACHE_DURATION=300000;
self.getKPIs=function(userId){
if(cache.data&&cache.timestamp&&(Date.now()-cache.timestamp)<CACHE_DURATION){
return $q.resolve(cache.data);
}
var deferred=$q.defer();
$q.all([CreditCardDataFactory.getAllCards(userId),TransactionFactory.getMonthlySpend(userId)]).then(function(results){
var cards=results[0];
var transactions=results[1];
var totalCreditLimit=0;
var availableCredit=0;
var outstandingAmount=0;
var monthlySpend=transactions.monthlySpend||0;
angular.forEach(cards,function(card){
totalCreditLimit+=card.creditLimit||0;
availableCredit+=card.availableCredit||0;
outstandingAmount+=card.currentBalance||0;
});
var kpis=[
KpiModel.create('Monthly Spend',monthlySpend,'USD','fa-calendar',null),
KpiModel.create('Total Credit Limit',totalCreditLimit,'USD','fa-credit-card',null),
KpiModel.create('Available Credit',availableCredit,'USD','fa-check-circle',null),
KpiModel.create('Outstanding Amount',outstandingAmount,'USD','fa-exclamation-triangle',null)
];
cache.data=kpis;
cache.timestamp=Date.now();
deferred.resolve(kpis);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();