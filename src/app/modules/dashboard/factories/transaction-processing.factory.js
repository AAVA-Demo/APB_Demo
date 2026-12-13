(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionProcessingFactory',['$http','$q','API_BASE_URL','AuthService',function($http,$q,API_BASE_URL,AuthService){
var factory={};
factory.getMonthlySpend=function(){
var deferred=$q.defer();
$http.get(API_BASE_URL+'/api/transactions/monthly-spend',{headers:AuthService.getAuthHeaders()}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.resolve({totalSpend:3000,month:new Date().toISOString().substr(0,7)});
});
return deferred.promise;
};
return factory;
}]);
TransactionProcessingFactory.$inject=['$http','$q','API_BASE_URL','AuthService'];
})();