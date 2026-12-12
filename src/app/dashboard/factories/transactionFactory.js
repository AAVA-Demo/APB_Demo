(function(){
'use strict';
angular.module('dashboardModule').factory('TransactionFactory',['$http','$q','API_CONFIG',function($http,$q,API_CONFIG){
var factory={};
factory.getMonthlySpend=function(userId){
var deferred=$q.defer();
$http.get(API_CONFIG.BASE_URL+API_CONFIG.ENDPOINTS.TRANSACTIONS+'/monthly?userId='+userId,{timeout:API_CONFIG.TIMEOUT}).then(function(response){
deferred.resolve(response.data);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return factory;
}]);
})();