(function(){
'use strict';
angular.module('analyticsModule').factory('TransactionDataFactory',['$http','$q','AuthService',function($http,$q,AuthService){
var apiBase='https://mocki.io/v1';
var factory={};
factory.getTransactions=function(params){
var deferred=$q.defer();
var url=apiBase+'/a1b2c3d4-5e6f-7a8b-9c0d-1e2f3a4b5c6d';
$http.get(url,{headers:{'Authorization':'Bearer '+AuthService.getSessionToken()}}).then(function(response){
var transactions=response.data.transactions||[];
deferred.resolve(transactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();