(function(){
'use strict';
angular.module('cardManagement').factory('CardDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
const API_BASE='/api';
const factory={};
factory.fetchCards=function(){
const token=AuthService.getToken();
return $http.get(`${API_BASE}/creditcards`,{headers:{Authorization:`Bearer ${token}`},timeout:500,cache:true}).then(res=>res.data).catch(err=>{
console.error('Error fetching cards:',err);
return $q.reject(err);
});
};
factory.fetchCardById=function(cardId){
const token=AuthService.getToken();
return $http.get(`${API_BASE}/creditcards/${cardId}`,{headers:{Authorization:`Bearer ${token}`},timeout:500}).then(res=>res.data).catch(err=>{
console.error('Error fetching card details:',err);
return $q.reject(err);
});
};
factory.fetchCardSpend=function(cardId){
const token=AuthService.getToken();
return $http.get(`${API_BASE}/creditcards/${cardId}/spend`,{headers:{Authorization:`Bearer ${token}`},timeout:500}).then(res=>res.data).catch(err=>{
console.error('Error fetching card spend:',err);
return $q.reject(err);
});
};
return factory;
}]);
})();