(function(){
'use strict';
angular.module('creditCardDashboard').factory('TransactionProcessingFactory',['$http','$q','API_ENDPOINTS',function($http,$q,API_ENDPOINTS){
var factory={};
factory.getTransactions=function(){
var deferred=$q.defer();
$http.get(API_ENDPOINTS.TRANSACTIONS).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();