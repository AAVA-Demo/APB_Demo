(function(){
'use strict';
angular.module('creditCard.dashboard').service('KpiAggregationService',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var cachedData=null;
this.getKpiData=function(){
return $http.get(API_ENDPOINTS.DASHBOARD_KPIS).then(function(response){
var data={monthlySpend:response.data.monthlySpend||0,totalCreditLimit:response.data.totalCreditLimit||0,availableCredit:response.data.availableCredit||0,outstandingAmount:response.data.outstandingAmount||0,lastUpdated:response.data.lastUpdated||new Date().toISOString()};
cachedData=data;
return data;
}).catch(function(error){
if(cachedData){console.warn('Using cached KPI data due to API error');
return cachedData;}
return $q.reject(error);
});
};
}]);
})();