(function(){
'use strict';
angular.module('creditCardApp').service('DashboardKPIService',['$http','$q',function($http,$q){
const API_BASE='/api';
this.getMonthlySpendTotal=function(){
return $http.get(`${API_BASE}/kpi/monthly-spend`).then(response=>response.data.totalSpend).catch(error=>{
console.error('Error fetching monthly spend:',error);
return $q.reject(error);});
};
this.getAggregatedKPIs=function(){
return $http.get(`${API_BASE}/kpi/aggregated`).then(response=>response.data).catch(error=>{
console.error('Error fetching aggregated KPIs:',error);
return $q.reject(error);});
};
}]);
DashboardKPIService.$inject=['$http','$q'];
})();