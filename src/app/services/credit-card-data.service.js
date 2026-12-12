(function(){
'use strict';
angular.module('creditCardApp').factory('CreditCardDataService',['$http','$q',function($http,$q){
const API_BASE='/api/cards';
return{
getAllCards:function(){
return $http.get(`${API_BASE}/summary`).then(response=>response.data).catch(error=>{
console.error('Error fetching card data:',error);
return $q.reject(error);});
}
};
}]);
})();