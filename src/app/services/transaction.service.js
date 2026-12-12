(function(){
'use strict';
angular.module('creditCardApp').factory('TransactionService',['$http','$q',function($http,$q){
const API_BASE='/api/transactions';
return{
getMonthlyTransactions:function(){
return $http.get(`${API_BASE}/monthly`).then(response=>response.data).catch(error=>{
console.error('Error fetching monthly transactions:',error);
return $q.reject(error);});
}
};
}]);
})();