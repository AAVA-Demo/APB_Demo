(function(){
'use strict';
angular.module('creditCardApp').factory('DataRepositoryFactory',['$http','$q',function($http,$q){
const API_BASE='/api';
class DataRepository{
fetchCards(){
return $http.get(`${API_BASE}/cards`).then(response=>response.data).catch(error=>{
console.error('Error fetching cards:',error);
return $q.reject(error);});
}
fetchCardById(cardId){
return $http.get(`${API_BASE}/cards/${cardId}`).then(response=>response.data).catch(error=>{
console.error('Error fetching card:',error);
return $q.reject(error);});
}
fetchCardAnalysis(cardId){
return $http.get(`${API_BASE}/cards/${cardId}/analysis`).then(response=>response.data).catch(error=>{
console.error('Error fetching card analysis:',error);
return $q.reject(error);});
}
fetchTransactions(){
return $http.get(`${API_BASE}/transactions`).then(response=>response.data).catch(error=>{
console.error('Error fetching transactions:',error);
return $q.reject(error);});
}
}
return new DataRepository();
}]);
DataRepositoryFactory.$inject=['$http','$q'];
})();