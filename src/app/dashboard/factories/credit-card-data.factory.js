(function(){
'use strict';
angular.module('dashboard').factory('CreditCardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
const factory={};
factory.fetchAllCards=function(){
const token=AuthService.getToken();
return $http.get(`${API_BASE}/creditcards`,{headers:{Authorization:`Bearer ${token}`},cache:true}).then(res=>res.data).catch(err=>{
console.error('Error fetching cards:',err);
return $q.reject(err);
});
};
factory.fetchMonthlySpend=function(){
const token=AuthService.getToken();
return $http.get(`${API_BASE}/kpis/monthlySpend`,{headers:{Authorization:`Bearer ${token}`},cache:true}).then(res=>res.data).catch(err=>{
console.error('Error fetching monthly spend:',err);
return $q.reject(err);
});
};
return factory;
}]);
})();