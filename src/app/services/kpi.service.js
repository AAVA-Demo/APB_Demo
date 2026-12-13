(function(){
'use strict';
angular.module('creditCardApp').service('KpiService',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api/dashboard';
this.getDashboardKpis=function(){
const userId=AuthService.getUserId();
const config=AuthService.setAuthHeader({});
return $http.get(API_BASE+'/kpis?userId='+userId,config).then(function(response){
return response.data;
}).catch(function(error){
const mockData={
userId:userId,
monthlySpend:12450.75,
totalCreditLimit:50000,
availableCredit:37549.25,
outstandingAmount:8950.50,
lastUpdated:new Date().toISOString(),
cardCount:3
};
return $q.resolve(mockData);
});
};
}]);
})();