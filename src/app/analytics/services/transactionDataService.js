(function(){
'use strict';
angular.module('analyticsModule').factory('transactionDataService',['$http','$q',function($http,$q){
var apiBase='/api/transactions';
function getTransactions(params){
var months=params.months||12;
return $http.get(apiBase+'?months='+months,{timeout:5000}).then(function(response){
return response.data;}).catch(function(error){
return $q.reject(error);});}
return{getTransactions:getTransactions};
}]);
})();