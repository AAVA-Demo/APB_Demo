(function(){
'use strict';
angular.module('creditCardApp').service('TransactionService',['$http','API_CONFIG','$q',function($http,API_CONFIG,$q){
this.getMonthlySpend=function(){
var deferred=$q.defer();
$http.get(API_CONFIG.baseUrl+'/transactions/monthly',{timeout:API_CONFIG.timeout}).then(function(response){
deferred.resolve(response.data);},function(error){
console.error('Error fetching monthly spend:',error);
deferred.resolve({monthlySpend:0});});
return deferred.promise;};
}]);
})();