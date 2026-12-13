(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$http','$q','KpiCalculatorFactory',function($http,$q,KpiCalculatorFactory){
var self=this;
self.fetchKpis=function(){
var deferred=$q.defer();
$http.get('/api/cards/summary').then(function(response){
var cardsData=response.data;
var aggregatedKpis=KpiCalculatorFactory.computeAggregates(cardsData);
deferred.resolve(aggregatedKpis);
},function(error){
var mockCards=[
{cardId:'C001',cardNumber:'****1234',monthlySpend:1200,totalCreditLimit:10000,outstandingAmount:2500,availableCredit:7500},
{cardId:'C002',cardNumber:'****5678',monthlySpend:1500,totalCreditLimit:15000,outstandingAmount:3000,availableCredit:12000},
{cardId:'C003',cardNumber:'****9012',monthlySpend:545.67,totalCreditLimit:5000,outstandingAmount:2000,availableCredit:3000}
];
var aggregatedKpis=KpiCalculatorFactory.computeAggregates(mockCards);
deferred.resolve(aggregatedKpis);
});
return deferred.promise;
};
}]);
})();