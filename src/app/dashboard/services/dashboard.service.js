(function(){
'use strict';
angular.module('dashboardModule').service('DashboardService',['$http','$q','API_CONFIG','AuthFactory',function($http,$q,API_CONFIG,AuthFactory){
var cache={data:null,timestamp:null};
var CACHE_TTL=30000;
function isCacheValid(){
return cache.data&&cache.timestamp&&(Date.now()-cache.timestamp<CACHE_TTL);
}
this.getKPIs=function(){
if(isCacheValid()){return $q.resolve(cache.data);}
var cardSummaryPromise=$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.cardsSummary,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}});
var transactionSummaryPromise=$http.get(API_CONFIG.baseUrl+API_CONFIG.endpoints.monthlyTransactions,{headers:{Authorization:'Bearer '+AuthFactory.getAuthToken()}});
return $q.all([cardSummaryPromise,transactionSummaryPromise]).then(function(responses){
var cardData=responses[0].data;
var transactionData=responses[1].data;
var kpiData={monthlySpend:transactionData.monthlySpend||0,totalCreditLimit:cardData.totalCreditLimit||0,availableCredit:cardData.availableCredit||0,outstandingAmount:transactionData.outstandingAmount||0,lastUpdated:new Date().toISOString()};
cache.data=kpiData;
cache.timestamp=Date.now();
return kpiData;
}).catch(function(error){
if(cache.data){return cache.data;}
throw error;
});
};
}]);
})();